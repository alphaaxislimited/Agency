import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, 'bakery.db');

const db = new Database(dbPath);

// Initialize database tables
db.exec(`
  CREATE TABLE IF NOT EXISTS customers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    phone TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_id INTEGER,
    order_number TEXT UNIQUE NOT NULL,
    status TEXT DEFAULT 'pending',
    subtotal REAL NOT NULL,
    delivery_fee REAL DEFAULT 0,
    tax REAL NOT NULL,
    total REAL NOT NULL,
    delivery_method TEXT NOT NULL,
    delivery_address TEXT,
    delivery_city TEXT,
    delivery_postal TEXT,
    delivery_date TEXT,
    delivery_time TEXT,
    special_instructions TEXT,
    payment_method TEXT NOT NULL,
    payment_status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id)
  );

  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    product_id TEXT,
    product_name TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    unit_price REAL NOT NULL,
    total_price REAL NOT NULL,
    customizations TEXT,
    FOREIGN KEY (order_id) REFERENCES orders(id)
  );

  CREATE INDEX IF NOT EXISTS idx_orders_customer ON orders(customer_id);
  CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
  CREATE INDEX IF NOT EXISTS idx_orders_date ON orders(created_at);
`);

// Prepared statements for better performance
const statements = {
  insertCustomer: db.prepare(`
    INSERT INTO customers (email, first_name, last_name, phone)
    VALUES (?, ?, ?, ?)
  `),
  
  findCustomerByEmail: db.prepare(`
    SELECT * FROM customers WHERE email = ?
  `),
  
  insertOrder: db.prepare(`
    INSERT INTO orders (
      customer_id, order_number, subtotal, delivery_fee, tax, total,
      delivery_method, delivery_address, delivery_city, delivery_postal,
      delivery_date, delivery_time, special_instructions, payment_method
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `),
  
  insertOrderItem: db.prepare(`
    INSERT INTO order_items (order_id, product_id, product_name, quantity, unit_price, total_price, customizations)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `),
  
  getOrderById: db.prepare(`
    SELECT o.*, c.first_name, c.last_name, c.email, c.phone
    FROM orders o
    LEFT JOIN customers c ON o.customer_id = c.id
    WHERE o.id = ?
  `),
  
  getOrderItems: db.prepare(`
    SELECT * FROM order_items WHERE order_id = ?
  `),
  
  getAllOrders: db.prepare(`
    SELECT o.*, c.first_name, c.last_name, c.email, c.phone
    FROM orders o
    LEFT JOIN customers c ON o.customer_id = c.id
    ORDER BY o.created_at DESC
  `),
  
  updateOrderStatus: db.prepare(`
    UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?
  `),
  
  getOrdersByStatus: db.prepare(`
    SELECT o.*, c.first_name, c.last_name, c.email, c.phone
    FROM orders o
    LEFT JOIN customers c ON o.customer_id = c.id
    WHERE o.status = ?
    ORDER BY o.created_at DESC
  `),
  
  getRecentOrders: db.prepare(`
    SELECT o.*, c.first_name, c.last_name, c.email
    FROM orders o
    LEFT JOIN customers c ON o.customer_id = c.id
    ORDER BY o.created_at DESC
    LIMIT ?
  `),
  
  getOrderStats: db.prepare(`
    SELECT 
      COUNT(*) as total_orders,
      SUM(CASE WHEN status = 'completed' THEN total ELSE 0 END) as completed_revenue,
      SUM(CASE WHEN status = 'pending' THEN total ELSE 0 END) as pending_revenue,
      AVG(total) as average_order_value
    FROM orders
    WHERE created_at >= date('now', '-30 days')
  `)
};

export {
  db,
  statements
};

export default db;
