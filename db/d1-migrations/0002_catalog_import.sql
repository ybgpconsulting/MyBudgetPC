-- MyBudgetPC Catalogue Draft Import (44 Products and Illustrative Images)
-- Source: product catalog workbook
-- Catalogue data remains unpublished and creates no physical inventory units.

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0001', 'Business Laptops', 'Lenovo', 'ThinkPad T460', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0001', '14.0"', '8 GB', 'Intel Core i7 6th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0001-img-1', 'mbpc-mbpc-0001', '/product-images/thinkpad.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0002', 'Convertible & Touchscreen', 'Dell', 'Latitude 7400', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0002', '14.0"', '8 GB', 'Intel Core i7 8th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0002-img-1', 'mbpc-mbpc-0002', '/product-images/dell-latitude.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0003', 'Convertible & Touchscreen', 'Dell', 'Latitude 5320', '512 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0003', '13.3"', '16 GB', 'Intel Core i7 11th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0003-img-1', 'mbpc-mbpc-0003', '/product-images/dell-latitude.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0004', 'Premium Business Laptops', 'Dell', 'Latitude 7470', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0004', '14.0"', '8 GB', 'Intel Core i7 6th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0004-img-1', 'mbpc-mbpc-0004', '/product-images/dell-latitude.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0005', 'Business Laptops', 'Dell', 'Latitude 5470', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0005', '14.0"', '8 GB', 'Intel Core i3 6th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0005-img-1', 'mbpc-mbpc-0005', '/product-images/dell-latitude.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0006', 'Convertible & Touchscreen', 'Lenovo', 'ThinkPad L380', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0006', '13.3"', '8 GB', 'Intel Core i5 8th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0006-img-1', 'mbpc-mbpc-0006', '/product-images/thinkpad.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0007', 'Premium Business Laptops', 'HP', 'EliteBook 640 G10', '512 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0007', '14.0"', '16 GB', 'Intel Core i5 13th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0007-img-1', 'mbpc-mbpc-0007', '/product-images/hp-elitebook.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0008', 'Premium Business Laptops', 'Dell', 'Latitude 7470', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0008', '14.0"', '8 GB', 'Intel Core i5 6th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0008-img-1', 'mbpc-mbpc-0008', '/product-images/dell-latitude.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0009', 'Business Laptops', 'Dell', 'Latitude 5420', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0009', '14.0"', '8 GB', 'Intel Core i5 11th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0009-img-1', 'mbpc-mbpc-0009', '/product-images/dell-latitude.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0010', 'Convertible & Touchscreen', 'Dell', 'Latitude 5310', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0010', '13.3"', '8 GB', 'Intel Core i5 10th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0010-img-1', 'mbpc-mbpc-0010', '/product-images/dell-latitude.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0011', 'Workstations', 'Dell', 'Precision 5560', '512 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0011', '15.6"', '16 GB', 'Intel Core i7 11th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0011-img-1', 'mbpc-mbpc-0011', '/product-images/dell-precision.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0012', 'Convertible & Touchscreen', 'Microsoft', 'Surface Book 2', '1 TB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0012', '14.0"', '8/16 GB', 'Intel Core i7 8th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0012-img-1', 'mbpc-mbpc-0012', '/product-images/surface-book.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0013', 'Business Laptops', 'Lenovo', 'ThinkPad T470s', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0013', '14.0"', '8 GB', 'Intel Core i5 7th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0013-img-1', 'mbpc-mbpc-0013', '/product-images/thinkpad.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0014', 'Business Laptops', 'Lenovo', 'ThinkPad T470s', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0014', '14.0"', '8 GB', 'Intel Core i7 7th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0014-img-1', 'mbpc-mbpc-0014', '/product-images/thinkpad.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0015', 'Business Laptops', 'Lenovo', 'ThinkPad T480s', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0015', '14.0"', '16 GB', 'Intel Core i7 8th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0015-img-1', 'mbpc-mbpc-0015', '/product-images/thinkpad.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0016', 'Business Laptops', 'Lenovo', 'ThinkPad T480s', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0016', '14.0"', '8 GB', 'Intel Core i7 8th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0016-img-1', 'mbpc-mbpc-0016', '/product-images/thinkpad.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0017', 'Convertible & Touchscreen', 'Lenovo', 'ThinkPad L390', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0017', '13.3"', '8 GB', 'Intel Core i5 8th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0017-img-1', 'mbpc-mbpc-0017', '/product-images/thinkpad.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0018', 'Business Laptops', 'Lenovo', 'ThinkPad L460', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0018', '14.0"', '8 GB', 'Intel Core i5 6th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0018-img-1', 'mbpc-mbpc-0018', '/product-images/thinkpad.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0019', 'Premium Business Laptops', 'Lenovo', 'ThinkPad X1 Carbon', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0019', '14.0"', '16 GB', 'Intel Core i5 8th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0019-img-1', 'mbpc-mbpc-0019', '/product-images/thinkpad.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0020', 'Premium Business Laptops', 'Lenovo', 'ThinkPad X1 Carbon', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0020', '14.0"', '16 GB', 'Intel Core i7 8th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0020-img-1', 'mbpc-mbpc-0020', '/product-images/thinkpad.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0021', 'Convertible & Touchscreen', 'Lenovo', 'ThinkPad X1 Yoga', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0021', '14.0"', '16 GB', 'Intel Core i5 8th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0021-img-1', 'mbpc-mbpc-0021', '/product-images/thinkpad.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0022', 'Business Laptops', 'HP', 'EliteBook 840 G10', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0022', '14"', '8 GB DDR5', 'Intel Core i7 13th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0022-img-1', 'mbpc-mbpc-0022', '/product-images/hp-elitebook.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0023', 'Business Laptops', 'HP', 'EliteBook 840 G10', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0023', '14"', '8 GB DDR5', 'Intel Core i5 13th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0023-img-1', 'mbpc-mbpc-0023', '/product-images/hp-elitebook.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0024', 'Business Laptops', 'HP', 'EliteBook 840 G9', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0024', '14"', '8 GB DDR5', 'Intel Core i7 12th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0024-img-1', 'mbpc-mbpc-0024', '/product-images/hp-elitebook.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0025', 'Business Laptops', 'HP', 'EliteBook 640 G9', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0025', '14"', '8 GB', 'Intel Core i5 12th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0025-img-1', 'mbpc-mbpc-0025', '/product-images/hp-elitebook.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0026', 'Convertible & Touchscreen', 'HP', 'EliteBook x360 830 G9', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0026', '13.3"', '16 GB', 'Intel Core i5 12th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0026-img-1', 'mbpc-mbpc-0026', '/product-images/hp-elitebook.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0027', 'Premium Business Laptops', 'Dell', 'Latitude 7430', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0027', '14"', '16 GB', 'Intel Core i7 12th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0027-img-1', 'mbpc-mbpc-0027', '/product-images/dell-latitude.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0028', 'Premium Business Laptops', 'Dell', 'Latitude 7430', '256 GB SSD', 'Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0028', '14"', '16 GB', 'Intel Core i7 12th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0028-img-1', 'mbpc-mbpc-0028', '/product-images/dell-latitude.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0029', 'Premium Business Laptops', 'Dell', 'Latitude 7330', '256 GB SSD', 'Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0029', '13.3"', '16 GB', 'Intel Core i7 12th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0029-img-1', 'mbpc-mbpc-0029', '/product-images/dell-latitude.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0030', 'Premium Business Laptops', 'Dell', 'Latitude 7420', '256 GB SSD', 'Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0030', '14"', '32 GB', 'Intel Core i7 11th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0030-img-1', 'mbpc-mbpc-0030', '/product-images/dell-latitude.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0031', 'Business Laptops', 'HP', 'ProBook 650 G5', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0031', '15.6"', '8 GB', 'Intel Core i7 8th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0031-img-1', 'mbpc-mbpc-0031', '/product-images/hp-elitebook.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0032', 'MacBooks', 'Apple', 'MacBook Pro A2442', '512 GB SSD', 'Space Grey', '#4e4e50',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0032', '14"', '16 GB', 'Apple M1',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0032-img-1', 'mbpc-mbpc-0032', '/product-images/macbook-pro.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0033', 'MacBooks', 'Apple', 'MacBook Pro A2485', '512 GB SSD', 'Space Grey', '#4e4e50',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0033', '16"', '16 GB', 'Apple M1',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0033-img-1', 'mbpc-mbpc-0033', '/product-images/macbook-pro.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0034', 'MacBooks', 'Apple', 'MacBook Pro A3434', '512 GB SSD', 'Space Grey', '#4e4e50',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0034', '14"', '16 GB', 'Apple M5',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0034-img-1', 'mbpc-mbpc-0034', '/product-images/macbook-pro.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0035', 'MacBooks', 'Apple', 'MacBook Air A3241', '256 GB SSD', 'Space Grey', '#4e4e50',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0035', '15"', '16 GB', 'Apple M4',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0035-img-1', 'mbpc-mbpc-0035', '/product-images/macbook-air.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0036', 'MacBooks', 'Apple', 'MacBook Pro A2251', '512 GB SSD', 'Space Grey', '#4e4e50',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0036', '13"', '16 GB', 'Intel Core i5 10th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0036-img-1', 'mbpc-mbpc-0036', '/product-images/macbook-pro.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0037', 'MacBooks', 'Apple', 'MacBook Pro A2251', '512 GB SSD', 'Space Grey', '#4e4e50',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0037', '13"', '16 GB', 'Intel Core i7 10th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0037-img-1', 'mbpc-mbpc-0037', '/product-images/macbook-pro.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0038', 'MacBooks', 'Apple', 'MacBook Pro A2251', '512 GB SSD', 'Space Grey', '#4e4e50',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0038', '13"', '32 GB', 'Intel Core i7 10th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0038-img-1', 'mbpc-mbpc-0038', '/product-images/macbook-pro.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0039', 'MacBooks', 'Apple', 'MacBook Pro A2141', '1 TB SSD', 'Space Grey', '#4e4e50',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0039', '16"', '16 GB', 'Intel Core i9 9th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0039-img-1', 'mbpc-mbpc-0039', '/product-images/macbook-pro.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0040', 'MacBooks', 'Apple', 'MacBook Pro A2159', '256 GB SSD', 'Space Grey', '#4e4e50',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0040', '13"', '8 GB', 'Intel Core i5 8th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0040-img-1', 'mbpc-mbpc-0040', '/product-images/macbook-pro.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0041', 'Tablets', 'Apple', 'iPad A2429', '128 GB', 'Space Grey', '#4e4e50',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0041', '10"', '8 GB', 'Apple A-series 8th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0041-img-1', 'mbpc-mbpc-0041', '/product-images/ipad.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0042', 'Workstations', 'HP', 'ZBook Studio G9', '512 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0042', '16"', '16 GB DDR5', 'Intel Core i7 12th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0042-img-1', 'mbpc-mbpc-0042', '/product-images/hp-zbook.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0043', 'Workstations', 'Dell', 'Precision 5550', '512 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0043', '15.6"', '16 GB', 'Intel Core i7 10th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0043-img-1', 'mbpc-mbpc-0043', '/product-images/dell-precision.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0044', 'Workstations', 'HP', 'ZBook 15 G5', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'Unverified', '', NULL,
  0, NULL, 0, NULL,
  0, 0, 'MBPC-0044', '15.6"', '8 GB', 'Intel Core i7 8th Gen',
  '{}', '[]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0044-img-1', 'mbpc-mbpc-0044', '/product-images/hp-zbook.svg', 'Illustrative product-family image; not a photo of a specific unit.', 0, 1, datetime('now')
);
