-- ==========================================
-- USERS
-- ==========================================

CREATE TABLE users (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    full_name TEXT NOT NULL,

    email TEXT UNIQUE NOT NULL,

    phone TEXT,

    role TEXT DEFAULT 'admin',

    created_at TIMESTAMP DEFAULT NOW()

);



-- ==========================================
-- CUSTOMERS
-- ==========================================

CREATE TABLE customers (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    full_name TEXT NOT NULL,

    email TEXT,

    phone TEXT,

    address TEXT,

    city TEXT,

    state TEXT,

    pincode TEXT,

    created_at TIMESTAMP DEFAULT NOW()

);



-- ==========================================
-- PRODUCTS
-- ==========================================

CREATE TABLE products (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    product_name TEXT NOT NULL,

    category TEXT,

    price NUMERIC(10,2),

    stock INTEGER,

    image_url TEXT,

    description TEXT,

    status TEXT DEFAULT 'Active',

    created_at TIMESTAMP DEFAULT NOW()

);



-- ==========================================
-- ORDERS
-- ==========================================

CREATE TABLE orders (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    order_number TEXT UNIQUE,

    customer_id UUID REFERENCES customers(id),

    total_amount NUMERIC(10,2),

    payment_method TEXT,

    payment_status TEXT,

    order_status TEXT,

    created_at TIMESTAMP DEFAULT NOW()

);



-- ==========================================
-- ORDER ITEMS
-- ==========================================

CREATE TABLE order_items (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,

    product_id UUID REFERENCES products(id),

    quantity INTEGER,

    price NUMERIC(10,2)

);



-- ==========================================
-- SHIPMENTS
-- ==========================================

CREATE TABLE shipments (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    order_id UUID REFERENCES orders(id),

    courier_name TEXT,

    tracking_id TEXT,

    shipment_status TEXT,

    shipped_at TIMESTAMP,

    delivered_at TIMESTAMP

);



-- ==========================================
-- SALES
-- ==========================================

CREATE TABLE sales (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    order_id UUID REFERENCES orders(id),

    revenue NUMERIC(10,2),

    profit NUMERIC(10,2),

    created_at TIMESTAMP DEFAULT NOW()

);
INSERT INTO products
(product_name, category, price, stock)

VALUES

('Organic Millet Mix','Millets',799,120),

('Foxtail Millet','Millets',560,150),

('Ragi Flour','Flour',320,95),

('Millet Cookies','Snacks',340,180),

('Little Millet','Millets',420,90),

('Barnyard Millet','Millets',480,60);
INSERT INTO customers
(full_name,email,phone)

VALUES

('Rahul Sharma','rahul@gmail.com','9876543210'),

('Priya Reddy','priya@gmail.com','9876543211'),

('Arjun Kumar','arjun@gmail.com','9876543212');
INSERT INTO orders
(order_number,
customer_id,
total_amount,
payment_method,
payment_status,
order_status)

SELECT

'MM1001',

id,

799,

'UPI',

'Paid',

'Processing'

FROM customers

LIMIT 1;