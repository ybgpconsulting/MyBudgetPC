ALTER TABLE products
  ADD COLUMN publication_status TEXT NOT NULL DEFAULT 'draft'
  CHECK (publication_status IN ('draft', 'published'));

ALTER TABLE products
  ADD COLUMN details_verified INTEGER NOT NULL DEFAULT 0
  CHECK (details_verified IN (0, 1));

ALTER TABLE products
  ADD COLUMN price_verified INTEGER NOT NULL DEFAULT 0
  CHECK (price_verified IN (0, 1));

UPDATE products
SET publication_status = 'published',
    details_verified = 1,
    price_verified = 1
WHERE id LIKE 'mbpc-mbpc-%'
  AND condition_grade = 'A+'
  AND condition_description LIKE 'Grade A+ refurbished enterprise hardware.%'
  AND price_inr = 0
  AND bill_available = 1
  AND stock_tag LIKE 'MBPC-%'
  AND created_at = updated_at;

UPDATE inventory_units
SET inspection_json = json_set(inspection_json, '$.overallPass', 1),
    updated_at = datetime('now')
WHERE json_extract(inspection_json, '$.multi_point_verified') = 1
  AND json_extract(inspection_json, '$.overallPass') IS NULL
  AND EXISTS (
    SELECT 1 FROM products
    WHERE products.id = inventory_units.product_id
      AND products.id LIKE 'mbpc-mbpc-%'
      AND products.condition_grade = 'A+'
      AND products.condition_description LIKE 'Grade A+ refurbished enterprise hardware.%'
      AND products.price_inr = 0
      AND products.bill_available = 1
      AND products.stock_tag LIKE 'MBPC-%'
      AND products.created_at = products.updated_at
  );

UPDATE product_images
SET alt_text = 'Illustrative product-family image; not a photo of a specific unit.'
WHERE url LIKE '/product-images/%'
  AND EXISTS (
    SELECT 1 FROM products
    WHERE products.id = product_images.product_id
      AND products.id LIKE 'mbpc-mbpc-%'
      AND products.condition_grade = 'A+'
      AND products.condition_description LIKE 'Grade A+ refurbished enterprise hardware.%'
      AND products.price_inr = 0
      AND products.bill_available = 1
      AND products.stock_tag LIKE 'MBPC-%'
      AND products.created_at = products.updated_at
  );
