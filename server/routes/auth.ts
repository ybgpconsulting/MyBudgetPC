import { Router, Request, Response, NextFunction } from 'express';
import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import { pool } from '../db';
import { loginSchema } from '../schemas';
import { validate } from '../middleware/validate';
import { createAuditLog } from '../middleware/audit';
import { authenticate, getUser } from '../middleware/authenticate';
import { createLoginRateLimiter } from '../loginRateLimiter';
import { getCredentialVersion } from '../utils/credentialVersion';

const router = Router();
const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret || Buffer.byteLength(jwtSecret, 'utf8') < 32) {
  throw new Error('JWT_SECRET must be configured with at least 32 bytes.');
}

const loginAttempts = createLoginRateLimiter();

function loginAttemptKey(req: Request): string {
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function rateLimitLogin(req: Request, res: Response, next: NextFunction): void {
  const result = loginAttempts.consume(loginAttemptKey(req));
  if (!result.allowed) {
    const retryAfter = result.retryAfterSeconds ?? 1;
    res.set('Retry-After', String(retryAfter));
    res.status(429).json({ error: `Too many attempts. Try again in ${retryAfter} seconds.` });
    return;
  }
  next();
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const digest = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt$${salt}$${digest}`;
}

function verifyPassword(password: string, stored: string): boolean {
  const [algorithm, salt, digest] = stored.split('$');
  if (algorithm !== 'scrypt' || !salt || !digest) return false;
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(derived, 'hex'), Buffer.from(digest, 'hex'));
}

router.post('/login', rateLimitLogin, validate(loginSchema), async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const { rows } = await pool.query(
      'SELECT id, email, role, name, password_hash, disabled_at FROM users WHERE email = $1',
      [email]
    );
    const user = rows[0];
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }
    if (user.disabled_at) {
      return res.status(403).json({ error: 'Account is disabled.' });
    }
    if (!verifyPassword(password, user.password_hash)) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }
    loginAttempts.reset(loginAttemptKey(req));
    const token = jwt.sign(
      {
        sub: user.id,
        email: user.email,
        role: user.role,
        name: user.name,
        credentialVersion: getCredentialVersion(user.password_hash, jwtSecret),
      },
      jwtSecret,
      { expiresIn: '8h' }
    );
    await createAuditLog(req, 'USER_LOGIN', 'user', user.id, { email: user.email });
    res.json({
      token,
      user: { id: user.id, email: user.email, role: user.role, name: user.name },
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

router.get('/me', authenticate, async (req: Request, res: Response) => {
  try {
    const { rows } = await pool.query(
      'SELECT id, email, role, name, disabled_at FROM users WHERE id = $1',
      [getUser(req)!.id]
    );
    const user = rows[0];
    if (!user || user.disabled_at) {
      return res.status(401).json({ error: 'User not found or disabled.' });
    }
    res.json({ id: user.id, email: user.email, role: user.role, name: user.name });
  } catch {
    res.status(500).json({ error: 'Internal server error.' });
  }
});

router.post('/create-user', authenticate, async (req: Request, res: Response) => {
  try {
    if (getUser(req)!.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required.' });
    }
    const { email, password, role, name } = req.body;
    if (!email || !password || !role) {
      return res.status(400).json({ error: 'Email, password, and role are required.' });
    }
    if (password.length < 12) {
      return res.status(400).json({ error: 'Password must be at least 12 characters.' });
    }
    if (role !== 'sales' && role !== 'admin') {
      return res.status(400).json({ error: 'Role must be sales or admin.' });
    }
    const passwordHash = hashPassword(password);
    const { rows } = await pool.query(
      'INSERT INTO users (email, password_hash, role, name) VALUES ($1, $2, $3, $4) RETURNING id, email, role, name',
      [email, passwordHash, role, name || '']
    );
    await createAuditLog(req, 'USER_CREATED', 'user', rows[0].id, { email, role });
    res.status(201).json(rows[0]);
  } catch (err: any) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'Email already exists.' });
    }
    console.error('Create user error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

export default router;
