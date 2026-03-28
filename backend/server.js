import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import path from 'path';
import { statements, db } from './database.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from frontend build in production
const distPath = path.join(__dirname, '..', 'dist');
app.use(express.static(distPath));

// Generate unique order number
function generateOrderNumber() {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `SD-${timestamp}-${random}`;
}

// API Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Create new order
app.post('/api/orders', (req, res) => {
  try {
    const {
      customer,
      items,
      delivery,
      payment,
      totals
    } = req.body;

    // Validate required fields
    if (!customer || !customer.email || !customer.firstName || !customer.lastName) {
      return res.status(400).json({ error: 'Customer information is required' });
    }

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Order must contain at least one item' });
    }

    // Find or create customer
    let customerId = null;
    let existingCustomer = statements.findCustomerByEmail.get(customer.email);
    
    if (existingCustomer) {
      customerId = existingCustomer.id;
    } else {
      const result = statements.insertCustomer.run(
        customer.email,
        customer.firstName,
        customer.lastName,
        customer.phone || null
      );
      customerId = result.lastInsertRowid;
    }

    // Generate order number
    const orderNumber = generateOrderNumber();

    // Create order
    const orderResult = statements.insertOrder.run(
      customerId,
      orderNumber,
      totals.subtotal,
      totals.deliveryFee || 0,
      totals.tax,
      totals.total,
      delivery.method,
      delivery.address || null,
      delivery.city || null,
      delivery.postalCode || null,
      delivery.date || null,
      delivery.timeSlot || null,
      delivery.specialInstructions || null,
      payment.method
    );

    const orderId = orderResult.lastInsertRowid;

    // Insert order items
    for (const item of items) {
      statements.insertOrderItem.run(
        orderId,
        item.id || null,
        item.name,
        item.quantity,
        item.price,
        item.price * item.quantity,
        item.customizations ? JSON.stringify(item.customizations) : null
      );
    }

    // Return success response
    res.status(201).json({
      success: true,
      order: {
        id: orderId,
        orderNumber,
        total: totals.total,
        status: 'pending'
      }
    });

  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// Get order by ID
app.get('/api/orders/:id', (req, res) => {
  try {
    const order = statements.getOrderById.get(req.params.id);
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const items = statements.getOrderItems.all(req.params.id);
    
    res.json({
      ...order,
      items: items.map(item => ({
        ...item,
        customizations: item.customizations ? JSON.parse(item.customizations) : null
      }))
    });

  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

// Get all orders (for admin)
app.get('/api/orders', (req, res) => {
  try {
    const { status, limit = 50 } = req.query;
    
    let orders;
    if (status) {
      orders = statements.getOrdersByStatus.all(status);
    } else {
      orders = statements.getAllOrders.all();
    }

    // Get items for each order
    const ordersWithItems = orders.slice(0, parseInt(limit)).map(order => {
      const items = statements.getOrderItems.all(order.id);
      return {
        ...order,
        items: items.map(item => ({
          ...item,
          customizations: item.customizations ? JSON.parse(item.customizations) : null
        }))
      };
    });

    res.json(ordersWithItems);

  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Update order status
app.patch('/api/orders/:id/status', (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'preparing', 'ready', 'delivering', 'completed', 'cancelled'];
    
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const result = statements.updateOrderStatus.run(status, req.params.id);
    
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ success: true, status });

  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ error: 'Failed to update order status' });
  }
});

// Get dashboard stats
app.get('/api/stats', (req, res) => {
  try {
    const stats = statements.getOrderStats.get();
    const recentOrders = statements.getRecentOrders.get(5);
    
    // Get orders by status
    const statusCounts = db.prepare(`
      SELECT status, COUNT(*) as count, SUM(total) as revenue
      FROM orders
      WHERE created_at >= date('now', '-30 days')
      GROUP BY status
    `).all();

    res.json({
      ...stats,
      recentOrders,
      statusCounts
    });

  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// Search orders
app.get('/api/orders/search/:query', (req, res) => {
  try {
    const searchTerm = `%${req.params.query}%`;
    
    const orders = db.prepare(`
      SELECT o.*, c.first_name, c.last_name, c.email
      FROM orders o
      LEFT JOIN customers c ON o.customer_id = c.id
      WHERE o.order_number LIKE ? 
         OR c.email LIKE ?
         OR c.first_name LIKE ?
         OR c.last_name LIKE ?
      ORDER BY o.created_at DESC
      LIMIT 20
    `).all(searchTerm, searchTerm, searchTerm, searchTerm);

    const ordersWithItems = orders.map(order => {
      const items = statements.getOrderItems.all(order.id);
      return {
        ...order,
        items: items.map(item => ({
          ...item,
          customizations: item.customizations ? JSON.parse(item.customizations) : null
        }))
      };
    });

    res.json(ordersWithItems);

  } catch (error) {
    console.error('Error searching orders:', error);
    res.status(500).json({ error: 'Failed to search orders' });
  }
});

// Catch-all route - serve frontend
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(distPath, 'index.html'));
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`🍰 Sweet Dreams Bakery API running on port ${PORT}`);
  console.log(`📊 Dashboard: http://localhost:${PORT}/admin`);
});

export default app;
