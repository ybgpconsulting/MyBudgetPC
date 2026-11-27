-- MyBudgetPC Complete Catalogue Import (44 Products, Images, Units)
-- Source: product catalog workbook
-- Safe seed: uses INSERT OR IGNORE to prevent duplicate errors or overwriting existing inventory

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0001', 'Business Laptops', 'Lenovo', 'ThinkPad T460', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 1, 'MBPC-0001', '14.0"', '8 GB', 'Intel Core i7 6th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i7 6th Gen High-Efficiency Architecture","8 GB System Memory & 256 GB SSD","14.0\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0001-img-1', 'mbpc-mbpc-0001', '/product-images/thinkpad.svg', 'Lenovo ThinkPad T460 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0001-unit-1', 'mbpc-mbpc-0001', 'MBPC-0001-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0002', 'Convertible & Touchscreen', 'Dell', 'Latitude 7400', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 1, 'MBPC-0002', '14.0"', '8 GB', 'Intel Core i7 8th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i7 8th Gen High-Efficiency Architecture","8 GB System Memory & 256 GB SSD","14.0\" Anti-Glare Display","Responsive Multi-Touch Display","MIL-STD Tested Enterprise Durable Chassis"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0002-img-1', 'mbpc-mbpc-0002', '/product-images/dell-latitude.svg', 'Dell Latitude 7400 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0002-unit-1', 'mbpc-mbpc-0002', 'MBPC-0002-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0003', 'Convertible & Touchscreen', 'Dell', 'Latitude 5320', '512 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 1, 'MBPC-0003', '13.3"', '16 GB', 'Intel Core i7 11th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i7 11th Gen High-Efficiency Architecture","16 GB System Memory & 512 GB SSD","13.3\" Anti-Glare Display","Responsive Multi-Touch Display","MIL-STD Tested Enterprise Durable Chassis"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0003-img-1', 'mbpc-mbpc-0003', '/product-images/dell-latitude.svg', 'Dell Latitude 5320 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0003-unit-1', 'mbpc-mbpc-0003', 'MBPC-0003-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0004', 'Premium Business Laptops', 'Dell', 'Latitude 7470', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 1, 'MBPC-0004', '14.0"', '8 GB', 'Intel Core i7 6th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i7 6th Gen High-Efficiency Architecture","8 GB System Memory & 256 GB SSD","14.0\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0004-img-1', 'mbpc-mbpc-0004', '/product-images/dell-latitude.svg', 'Dell Latitude 7470 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0004-unit-1', 'mbpc-mbpc-0004', 'MBPC-0004-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0005', 'Business Laptops', 'Dell', 'Latitude 5470', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 1, 'MBPC-0005', '14.0"', '8 GB', 'Intel Core i3 6th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i3 6th Gen High-Efficiency Architecture","8 GB System Memory & 256 GB SSD","14.0\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0005-img-1', 'mbpc-mbpc-0005', '/product-images/dell-latitude.svg', 'Dell Latitude 5470 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0005-unit-1', 'mbpc-mbpc-0005', 'MBPC-0005-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0006', 'Convertible & Touchscreen', 'Lenovo', 'ThinkPad L380', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 1, 'MBPC-0006', '13.3"', '8 GB', 'Intel Core i5 8th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i5 8th Gen High-Efficiency Architecture","8 GB System Memory & 256 GB SSD","13.3\" Anti-Glare Display","Responsive Multi-Touch Display","MIL-STD Tested Enterprise Durable Chassis"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0006-img-1', 'mbpc-mbpc-0006', '/product-images/thinkpad.svg', 'Lenovo ThinkPad L380 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0006-unit-1', 'mbpc-mbpc-0006', 'MBPC-0006-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0007', 'Premium Business Laptops', 'HP', 'EliteBook 640 G10', '512 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0007', '14.0"', '16 GB', 'Intel Core i5 13th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i5 13th Gen High-Efficiency Architecture","16 GB System Memory & 512 GB SSD","14.0\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0007-img-1', 'mbpc-mbpc-0007', '/product-images/hp-elitebook.svg', 'HP EliteBook 640 G10 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0007-unit-1', 'mbpc-mbpc-0007', 'MBPC-0007-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0008', 'Premium Business Laptops', 'Dell', 'Latitude 7470', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0008', '14.0"', '8 GB', 'Intel Core i5 6th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i5 6th Gen High-Efficiency Architecture","8 GB System Memory & 256 GB SSD","14.0\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0008-img-1', 'mbpc-mbpc-0008', '/product-images/dell-latitude.svg', 'Dell Latitude 7470 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0008-unit-1', 'mbpc-mbpc-0008', 'MBPC-0008-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0009', 'Business Laptops', 'Dell', 'Latitude 5420', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0009', '14.0"', '8 GB', 'Intel Core i5 11th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i5 11th Gen High-Efficiency Architecture","8 GB System Memory & 256 GB SSD","14.0\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0009-img-1', 'mbpc-mbpc-0009', '/product-images/dell-latitude.svg', 'Dell Latitude 5420 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0009-unit-1', 'mbpc-mbpc-0009', 'MBPC-0009-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0010', 'Convertible & Touchscreen', 'Dell', 'Latitude 5310', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0010', '13.3"', '8 GB', 'Intel Core i5 10th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i5 10th Gen High-Efficiency Architecture","8 GB System Memory & 256 GB SSD","13.3\" Anti-Glare Display","Responsive Multi-Touch Display","MIL-STD Tested Enterprise Durable Chassis"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0010-img-1', 'mbpc-mbpc-0010', '/product-images/dell-latitude.svg', 'Dell Latitude 5310 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0010-unit-1', 'mbpc-mbpc-0010', 'MBPC-0010-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0011', 'Workstations', 'Dell', 'Precision 5560', '512 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0011', '15.6"', '16 GB', 'Intel Core i7 11th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i7 11th Gen High-Efficiency Architecture","16 GB System Memory & 512 GB SSD","15.6\" Anti-Glare Display","Dedicated Discrete GPU 4 GB","MIL-STD Tested Enterprise Durable Chassis"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0011-img-1', 'mbpc-mbpc-0011', '/product-images/dell-precision.svg', 'Dell Precision 5560 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0011-unit-1', 'mbpc-mbpc-0011', 'MBPC-0011-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0012', 'Convertible & Touchscreen', 'Microsoft', 'Surface Book 2', '1 TB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0012', '14.0"', '8/16 GB', 'Intel Core i7 8th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i7 8th Gen High-Efficiency Architecture","8/16 GB System Memory & 1 TB SSD","14.0\" Anti-Glare Display","Responsive Multi-Touch Display","Dedicated Dedicated Discrete GPU 6 GB (verify unit)"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0012-img-1', 'mbpc-mbpc-0012', '/product-images/surface-book.svg', 'Microsoft Surface Book 2 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0012-unit-1', 'mbpc-mbpc-0012', 'MBPC-0012-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0013', 'Business Laptops', 'Lenovo', 'ThinkPad T470s', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0013', '14.0"', '8 GB', 'Intel Core i5 7th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i5 7th Gen High-Efficiency Architecture","8 GB System Memory & 256 GB SSD","14.0\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0013-img-1', 'mbpc-mbpc-0013', '/product-images/thinkpad.svg', 'Lenovo ThinkPad T470s - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0013-unit-1', 'mbpc-mbpc-0013', 'MBPC-0013-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0014', 'Business Laptops', 'Lenovo', 'ThinkPad T470s', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0014', '14.0"', '8 GB', 'Intel Core i7 7th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i7 7th Gen High-Efficiency Architecture","8 GB System Memory & 256 GB SSD","14.0\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0014-img-1', 'mbpc-mbpc-0014', '/product-images/thinkpad.svg', 'Lenovo ThinkPad T470s - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0014-unit-1', 'mbpc-mbpc-0014', 'MBPC-0014-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0015', 'Business Laptops', 'Lenovo', 'ThinkPad T480s', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0015', '14.0"', '16 GB', 'Intel Core i7 8th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i7 8th Gen High-Efficiency Architecture","16 GB System Memory & 256 GB SSD","14.0\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0015-img-1', 'mbpc-mbpc-0015', '/product-images/thinkpad.svg', 'Lenovo ThinkPad T480s - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0015-unit-1', 'mbpc-mbpc-0015', 'MBPC-0015-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0016', 'Business Laptops', 'Lenovo', 'ThinkPad T480s', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0016', '14.0"', '8 GB', 'Intel Core i7 8th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i7 8th Gen High-Efficiency Architecture","8 GB System Memory & 256 GB SSD","14.0\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0016-img-1', 'mbpc-mbpc-0016', '/product-images/thinkpad.svg', 'Lenovo ThinkPad T480s - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0016-unit-1', 'mbpc-mbpc-0016', 'MBPC-0016-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0017', 'Convertible & Touchscreen', 'Lenovo', 'ThinkPad L390', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0017', '13.3"', '8 GB', 'Intel Core i5 8th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i5 8th Gen High-Efficiency Architecture","8 GB System Memory & 256 GB SSD","13.3\" Anti-Glare Display","Responsive Multi-Touch Display","MIL-STD Tested Enterprise Durable Chassis"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0017-img-1', 'mbpc-mbpc-0017', '/product-images/thinkpad.svg', 'Lenovo ThinkPad L390 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0017-unit-1', 'mbpc-mbpc-0017', 'MBPC-0017-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0018', 'Business Laptops', 'Lenovo', 'ThinkPad L460', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0018', '14.0"', '8 GB', 'Intel Core i5 6th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i5 6th Gen High-Efficiency Architecture","8 GB System Memory & 256 GB SSD","14.0\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0018-img-1', 'mbpc-mbpc-0018', '/product-images/thinkpad.svg', 'Lenovo ThinkPad L460 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0018-unit-1', 'mbpc-mbpc-0018', 'MBPC-0018-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0019', 'Premium Business Laptops', 'Lenovo', 'ThinkPad X1 Carbon', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0019', '14.0"', '16 GB', 'Intel Core i5 8th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i5 8th Gen High-Efficiency Architecture","16 GB System Memory & 256 GB SSD","14.0\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0019-img-1', 'mbpc-mbpc-0019', '/product-images/thinkpad.svg', 'Lenovo ThinkPad X1 Carbon - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0019-unit-1', 'mbpc-mbpc-0019', 'MBPC-0019-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0020', 'Premium Business Laptops', 'Lenovo', 'ThinkPad X1 Carbon', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0020', '14.0"', '16 GB', 'Intel Core i7 8th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i7 8th Gen High-Efficiency Architecture","16 GB System Memory & 256 GB SSD","14.0\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0020-img-1', 'mbpc-mbpc-0020', '/product-images/thinkpad.svg', 'Lenovo ThinkPad X1 Carbon - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0020-unit-1', 'mbpc-mbpc-0020', 'MBPC-0020-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0021', 'Convertible & Touchscreen', 'Lenovo', 'ThinkPad X1 Yoga', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0021', '14.0"', '16 GB', 'Intel Core i5 8th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i5 8th Gen High-Efficiency Architecture","16 GB System Memory & 256 GB SSD","14.0\" Anti-Glare Display","Responsive Multi-Touch Display","MIL-STD Tested Enterprise Durable Chassis"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0021-img-1', 'mbpc-mbpc-0021', '/product-images/thinkpad.svg', 'Lenovo ThinkPad X1 Yoga - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0021-unit-1', 'mbpc-mbpc-0021', 'MBPC-0021-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0022', 'Business Laptops', 'HP', 'EliteBook 840 G10', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0022', '14"', '8 GB DDR5', 'Intel Core i7 13th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i7 13th Gen High-Efficiency Architecture","8 GB DDR5 System Memory & 256 GB SSD","14\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0022-img-1', 'mbpc-mbpc-0022', '/product-images/hp-elitebook.svg', 'HP EliteBook 840 G10 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0022-unit-1', 'mbpc-mbpc-0022', 'MBPC-0022-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0023', 'Business Laptops', 'HP', 'EliteBook 840 G10', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0023', '14"', '8 GB DDR5', 'Intel Core i5 13th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i5 13th Gen High-Efficiency Architecture","8 GB DDR5 System Memory & 256 GB SSD","14\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0023-img-1', 'mbpc-mbpc-0023', '/product-images/hp-elitebook.svg', 'HP EliteBook 840 G10 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0023-unit-1', 'mbpc-mbpc-0023', 'MBPC-0023-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0024', 'Business Laptops', 'HP', 'EliteBook 840 G9', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0024', '14"', '8 GB DDR5', 'Intel Core i7 12th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i7 12th Gen High-Efficiency Architecture","8 GB DDR5 System Memory & 256 GB SSD","14\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0024-img-1', 'mbpc-mbpc-0024', '/product-images/hp-elitebook.svg', 'HP EliteBook 840 G9 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0024-unit-1', 'mbpc-mbpc-0024', 'MBPC-0024-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0025', 'Business Laptops', 'HP', 'EliteBook 640 G9', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0025', '14"', '8 GB', 'Intel Core i5 12th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i5 12th Gen High-Efficiency Architecture","8 GB System Memory & 256 GB SSD","14\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0025-img-1', 'mbpc-mbpc-0025', '/product-images/hp-elitebook.svg', 'HP EliteBook 640 G9 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0025-unit-1', 'mbpc-mbpc-0025', 'MBPC-0025-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0026', 'Convertible & Touchscreen', 'HP', 'EliteBook x360 830 G9', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0026', '13.3"', '16 GB', 'Intel Core i5 12th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i5 12th Gen High-Efficiency Architecture","16 GB System Memory & 256 GB SSD","13.3\" Anti-Glare Display","Responsive Multi-Touch Display","MIL-STD Tested Enterprise Durable Chassis"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0026-img-1', 'mbpc-mbpc-0026', '/product-images/hp-elitebook.svg', 'HP EliteBook x360 830 G9 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0026-unit-1', 'mbpc-mbpc-0026', 'MBPC-0026-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0027', 'Premium Business Laptops', 'Dell', 'Latitude 7430', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0027', '14"', '16 GB', 'Intel Core i7 12th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i7 12th Gen High-Efficiency Architecture","16 GB System Memory & 256 GB SSD","14\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0027-img-1', 'mbpc-mbpc-0027', '/product-images/dell-latitude.svg', 'Dell Latitude 7430 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0027-unit-1', 'mbpc-mbpc-0027', 'MBPC-0027-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0028', 'Premium Business Laptops', 'Dell', 'Latitude 7430', '256 GB SSD', 'Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0028', '14"', '16 GB', 'Intel Core i7 12th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i7 12th Gen High-Efficiency Architecture","16 GB System Memory & 256 GB SSD","14\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0028-img-1', 'mbpc-mbpc-0028', '/product-images/dell-latitude.svg', 'Dell Latitude 7430 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0028-unit-1', 'mbpc-mbpc-0028', 'MBPC-0028-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0029', 'Premium Business Laptops', 'Dell', 'Latitude 7330', '256 GB SSD', 'Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0029', '13.3"', '16 GB', 'Intel Core i7 12th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i7 12th Gen High-Efficiency Architecture","16 GB System Memory & 256 GB SSD","13.3\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0029-img-1', 'mbpc-mbpc-0029', '/product-images/dell-latitude.svg', 'Dell Latitude 7330 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0029-unit-1', 'mbpc-mbpc-0029', 'MBPC-0029-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0030', 'Premium Business Laptops', 'Dell', 'Latitude 7420', '256 GB SSD', 'Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0030', '14"', '32 GB', 'Intel Core i7 11th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i7 11th Gen High-Efficiency Architecture","32 GB System Memory & 256 GB SSD","14\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0030-img-1', 'mbpc-mbpc-0030', '/product-images/dell-latitude.svg', 'Dell Latitude 7420 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0030-unit-1', 'mbpc-mbpc-0030', 'MBPC-0030-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0031', 'Business Laptops', 'HP', 'ProBook 650 G5', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0031', '15.6"', '8 GB', 'Intel Core i7 8th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i7 8th Gen High-Efficiency Architecture","8 GB System Memory & 256 GB SSD","15.6\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0031-img-1', 'mbpc-mbpc-0031', '/product-images/hp-elitebook.svg', 'HP ProBook 650 G5 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0031-unit-1', 'mbpc-mbpc-0031', 'MBPC-0031-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0032', 'MacBooks', 'Apple', 'MacBook Pro A2442', '512 GB SSD', 'Space Grey', '#4e4e50',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0032', '14"', '16 GB', 'Apple M1',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Apple M1 High-Efficiency Architecture","16 GB System Memory & 512 GB SSD","14\" Anti-Glare Display","Apple Silicon Unified Memory Architecture","MIL-STD Tested Enterprise Durable Chassis"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0032-img-1', 'mbpc-mbpc-0032', '/product-images/macbook-pro.svg', 'Apple MacBook Pro A2442 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0032-unit-1', 'mbpc-mbpc-0032', 'MBPC-0032-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0033', 'MacBooks', 'Apple', 'MacBook Pro A2485', '512 GB SSD', 'Space Grey', '#4e4e50',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0033', '16"', '16 GB', 'Apple M1',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Apple M1 High-Efficiency Architecture","16 GB System Memory & 512 GB SSD","16\" Anti-Glare Display","Apple Silicon Unified Memory Architecture","MIL-STD Tested Enterprise Durable Chassis"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0033-img-1', 'mbpc-mbpc-0033', '/product-images/macbook-pro.svg', 'Apple MacBook Pro A2485 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0033-unit-1', 'mbpc-mbpc-0033', 'MBPC-0033-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0034', 'MacBooks', 'Apple', 'MacBook Pro A3434', '512 GB SSD', 'Space Grey', '#4e4e50',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0034', '14"', '16 GB', 'Apple M5',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":true,"warranty_applicable":true}', '["Apple M5 High-Efficiency Architecture","16 GB System Memory & 512 GB SSD","14\" Anti-Glare Display","Apple Silicon Unified Memory Architecture","MIL-STD Tested Enterprise Durable Chassis"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0034-img-1', 'mbpc-mbpc-0034', '/product-images/macbook-pro.svg', 'Apple MacBook Pro A3434 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0034-unit-1', 'mbpc-mbpc-0034', 'MBPC-0034-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"6-Month Brand Warranty"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0035', 'MacBooks', 'Apple', 'MacBook Air A3241', '256 GB SSD', 'Space Grey', '#4e4e50',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0035', '15"', '16 GB', 'Apple M4',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":true,"warranty_applicable":true}', '["Apple M4 High-Efficiency Architecture","16 GB System Memory & 256 GB SSD","15\" Anti-Glare Display","Apple Silicon Unified Memory Architecture","MIL-STD Tested Enterprise Durable Chassis"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0035-img-1', 'mbpc-mbpc-0035', '/product-images/macbook-air.svg', 'Apple MacBook Air A3241 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0035-unit-1', 'mbpc-mbpc-0035', 'MBPC-0035-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"8-Month Brand Warranty"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0036', 'MacBooks', 'Apple', 'MacBook Pro A2251', '512 GB SSD', 'Space Grey', '#4e4e50',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0036', '13"', '16 GB', 'Intel Core i5 10th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i5 10th Gen High-Efficiency Architecture","16 GB System Memory & 512 GB SSD","13\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0036-img-1', 'mbpc-mbpc-0036', '/product-images/macbook-pro.svg', 'Apple MacBook Pro A2251 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0036-unit-1', 'mbpc-mbpc-0036', 'MBPC-0036-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0037', 'MacBooks', 'Apple', 'MacBook Pro A2251', '512 GB SSD', 'Space Grey', '#4e4e50',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0037', '13"', '16 GB', 'Intel Core i7 10th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i7 10th Gen High-Efficiency Architecture","16 GB System Memory & 512 GB SSD","13\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0037-img-1', 'mbpc-mbpc-0037', '/product-images/macbook-pro.svg', 'Apple MacBook Pro A2251 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0037-unit-1', 'mbpc-mbpc-0037', 'MBPC-0037-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0038', 'MacBooks', 'Apple', 'MacBook Pro A2251', '512 GB SSD', 'Space Grey', '#4e4e50',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0038', '13"', '32 GB', 'Intel Core i7 10th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i7 10th Gen High-Efficiency Architecture","32 GB System Memory & 512 GB SSD","13\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0038-img-1', 'mbpc-mbpc-0038', '/product-images/macbook-pro.svg', 'Apple MacBook Pro A2251 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0038-unit-1', 'mbpc-mbpc-0038', 'MBPC-0038-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0039', 'MacBooks', 'Apple', 'MacBook Pro A2141', '1 TB SSD', 'Space Grey', '#4e4e50',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0039', '16"', '16 GB', 'Intel Core i9 9th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i9 9th Gen High-Efficiency Architecture","16 GB System Memory & 1 TB SSD","16\" Anti-Glare Display","Dedicated Discrete GPU 4 GB","MIL-STD Tested Enterprise Durable Chassis"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0039-img-1', 'mbpc-mbpc-0039', '/product-images/macbook-pro.svg', 'Apple MacBook Pro A2141 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0039-unit-1', 'mbpc-mbpc-0039', 'MBPC-0039-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0040', 'MacBooks', 'Apple', 'MacBook Pro A2159', '256 GB SSD', 'Space Grey', '#4e4e50',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0040', '13"', '8 GB', 'Intel Core i5 8th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i5 8th Gen High-Efficiency Architecture","8 GB System Memory & 256 GB SSD","13\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0040-img-1', 'mbpc-mbpc-0040', '/product-images/macbook-pro.svg', 'Apple MacBook Pro A2159 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0040-unit-1', 'mbpc-mbpc-0040', 'MBPC-0040-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0041', 'Tablets', 'Apple', 'iPad A2429', '128 GB', 'Space Grey', '#4e4e50',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0041', '10"', '8 GB', 'Apple A-series 8th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Apple A-series 8th Gen High-Efficiency Architecture","null System Memory & 128 GB","10\" Anti-Glare Display","MIL-STD Tested Enterprise Durable Chassis","Multi-Point Hardware & Battery Certified"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0041-img-1', 'mbpc-mbpc-0041', '/product-images/ipad.svg', 'Apple iPad A2429 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0041-unit-1', 'mbpc-mbpc-0041', 'MBPC-0041-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0042', 'Workstations', 'HP', 'ZBook Studio G9', '512 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0042', '16"', '16 GB DDR5', 'Intel Core i7 12th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i7 12th Gen High-Efficiency Architecture","16 GB DDR5 System Memory & 512 GB SSD","16\" Anti-Glare Display","Dedicated NVIDIA RTX A2000 8 GB","MIL-STD Tested Enterprise Durable Chassis"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0042-img-1', 'mbpc-mbpc-0042', '/product-images/hp-zbook.svg', 'HP ZBook Studio G9 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0042-unit-1', 'mbpc-mbpc-0042', 'MBPC-0042-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0043', 'Workstations', 'Dell', 'Precision 5550', '512 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0043', '15.6"', '16 GB', 'Intel Core i7 10th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i7 10th Gen High-Efficiency Architecture","16 GB System Memory & 512 GB SSD","15.6\" Anti-Glare Display","Dedicated NVIDIA Quadro T2000 Max-Q 4 GB","MIL-STD Tested Enterprise Durable Chassis"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0043-img-1', 'mbpc-mbpc-0043', '/product-images/dell-precision.svg', 'Dell Precision 5550 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0043-unit-1', 'mbpc-mbpc-0043', 'MBPC-0043-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);

INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, color_hex,
  condition_grade, condition_description, battery_health,
  price_inr, original_msp, bill_available, bill_amount,
  price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0044', 'Workstations', 'HP', 'ZBook 15 G5', '256 GB SSD', 'Silver/Black', '#1a1a1a',
  'A+', 'Grade A+ refurbished enterprise hardware. Comprehensive multi-point inspection verified. Supplier listed as A+++; cosmetic evaluation confirmed before dispatch.', NULL,
  0, NULL, 1, NULL,
  0, 0, 'MBPC-0044', '15.6"', '8 GB', 'Intel Core i7 8th Gen',
  '{"charger_included":true,"cable_included":true,"tax_invoice_provided":true,"original_box":false,"warranty_applicable":true}', '["Intel Core i7 8th Gen High-Efficiency Architecture","8 GB System Memory & 256 GB SSD","15.6\" Anti-Glare Display","Dedicated NVIDIA Quadro P2000 4 GB","MIL-STD Tested Enterprise Durable Chassis"]', '2026-10-31', datetime('now'), datetime('now')
);
INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  'mbpc-mbpc-0044-img-1', 'mbpc-mbpc-0044', '/product-images/hp-zbook.svg', 'HP ZBook 15 G5 - MyBudgetPC', 0, 1, datetime('now')
);
INSERT OR IGNORE INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json, created_at, updated_at
) VALUES (
  'mbpc-mbpc-0044-unit-1', 'mbpc-mbpc-0044', 'MBPC-0044-U1', NULL, 'available', 0, '{"multi_point_verified":true,"warranty":"Store Warranty & Verification"}', datetime('now'), datetime('now')
);
