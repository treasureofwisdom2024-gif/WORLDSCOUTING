const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Database Path
const DB_PATH = path.join(__dirname, '../api/db.json');

// Helper: Read Database
function readDB() {
    const fs = require('fs');
    try {
        const data = fs.readFileSync(DB_PATH, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading database:', error);
        return { products: [], academy: [], orders: [] };
    }
}

// Helper: Write Database
function writeDB(data) {
    const fs = require('fs');
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

// ==================== PRODUCTS API ====================

// GET /api/products - Fetch all products with stock validation
app.get('/api/products', (req, res) => {
    const db = readDB();
    const { category, search } = req.query;

    let products = db.products.map(p => ({
        ...p,
        inStock: p.stock > 0,
        outOfStock: p.stock === 0
    }));

    // Filter by category
    if (category && category !== 'all') {
        products = products.filter(p => p.category === category);
    }

    // Search functionality
    if (search) {
        const query = search.toLowerCase();
        products = products.filter(p =>
            p.name.ar.toLowerCase().includes(query) ||
            p.name.en.toLowerCase().includes(query) ||
            p.description.ar.toLowerCase().includes(query) ||
            p.description.en.toLowerCase().includes(query)
        );
    }

    res.json({
        success: true,
        count: products.length,
        data: products
    });
});

// GET /api/products/:id - Get single product
app.get('/api/products/:id', (req, res) => {
    const db = readDB();
    const product = db.products.find(p => p.id === parseInt(req.params.id));

    if (!product) {
        return res.status(404).json({ success: false, error: 'Product not found' });
    }

    res.json({
        success: true,
        data: {
            ...product,
            inStock: product.stock > 0,
            outOfStock: product.stock === 0
        }
    });
});

// POST /api/products - Add new product (Admin)
app.post('/api/products', (req, res) => {
    const db = readDB();
    const newProduct = {
        id: db.products.length + 1,
        ...req.body,
        rating: 0,
        reviews: 0,
        inStock: req.body.stock > 0
    };

    db.products.push(newProduct);
    writeDB(db);

    res.status(201).json({
        success: true,
        message: 'Product added successfully',
        data: newProduct
    });
});

// PUT /api/products/:id - Update product stock
app.put('/api/products/:id', (req, res) => {
    const db = readDB();
    const index = db.products.findIndex(p => p.id === parseInt(req.params.id));

    if (index === -1) {
        return res.status(404).json({ success: false, error: 'Product not found' });
    }

    db.products[index] = { ...db.products[index], ...req.body };
    writeDB(db);

    res.json({
        success: true,
        message: 'Product updated successfully',
        data: db.products[index]
    });
});

// ==================== ACADEMY API ====================

// GET /api/academy - Fetch video lessons
app.get('/api/academy', (req, res) => {
    const db = readDB();
    const { category, level } = req.query;

    let lessons = db.academy;

    // Filter by category (free/premium)
    if (category && category !== 'all') {
        lessons = lessons.filter(l => l.category === category);
    }

    // Filter by level
    if (level && level !== 'all') {
        lessons = lessons.filter(l => l.level === level);
    }

    res.json({
        success: true,
        count: lessons.length,
        data: lessons
    });
});

// GET /api/academy/:id - Get single lesson
app.get('/api/academy/:id', (req, res) => {
    const db = readDB();
    const lesson = db.academy.find(l => l.id === parseInt(req.params.id));

    if (!lesson) {
        return res.status(404).json({ success: false, error: 'Lesson not found' });
    }

    res.json({ success: true, data: lesson });
});

// POST /api/academy - Add new lesson (Admin)
app.post('/api/academy', (req, res) => {
    const db = readDB();
    const newLesson = {
        id: db.academy.length + 1,
        ...req.body,
        views: 0
    };

    db.academy.push(newLesson);
    writeDB(db);

    res.status(201).json({
        success: true,
        message: 'Lesson added successfully',
        data: newLesson
    });
});

// ==================== ORDERS API ====================

// GET /api/orders - Fetch all orders (Admin)
app.get('/api/orders', (req, res) => {
    const db = readDB();

    res.json({
        success: true,
        count: db.orders.length,
        data: db.orders
    });
});

// GET /api/orders/:id - Get order status
app.get('/api/orders/:id', (req, res) => {
    const db = readDB();
    const order = db.orders.find(o => o.id === req.params.id);

    if (!order) {
        return res.status(404).json({ success: false, error: 'Order not found' });
    }

    res.json({ success: true, data: order });
});

// POST /api/orders - Create new order with Webhook trigger
app.post('/api/orders', async (req, res) => {
    const db = readDB();
    const { items, customer, payment, total } = req.body;

    // Generate Order ID
    const orderId = `WO${Date.now().toString(36).toUpperCase()}`;

    // Calculate order date
    const orderDate = new Date().toISOString();

    // Create order object
    const newOrder = {
        id: orderId,
        customer: {
            name: customer.name || '',
            email: customer.email || '',
            phone: customer.phone || ''
        },
        items: items || [],
        payment: {
            method: payment?.method || 'card',
            last4: payment?.last4 ? `****${payment.last4}` : null,
            status: 'completed'
        },
        total: total || 0,
        currency: 'SAR',
        status: 'confirmed',
        tracking: [
            { stage: 'confirmed', label: { ar: 'تم تأكيد الطلب', en: 'Order Confirmed' }, date: orderDate, completed: true },
            { stage: 'processing', label: { ar: 'قيد التجهيز', en: 'Processing' }, date: null, completed: false },
            { stage: 'shipped', label: { ar: 'تم الشحن', en: 'Shipped' }, date: null, completed: false },
            { stage: 'delivered', label: { ar: 'تم التسليم', en: 'Delivered' }, date: null, completed: false }
        ],
        createdAt: orderDate,
        updatedAt: orderDate
    };

    // Update inventory (reduce stock)
    if (items && Array.isArray(items)) {
        items.forEach(item => {
            const productIndex = db.products.findIndex(p => p.id === item.id);
            if (productIndex !== -1 && db.products[productIndex].stock >= item.quantity) {
                db.products[productIndex].stock -= item.quantity;
                if (db.products[productIndex].stock < 0) {
                    db.products[productIndex].stock = 0;
                }
            }
        });
    }

    // Save order to database
    db.orders.push(newOrder);
    writeDB(db);

    // Trigger Webhook for Integromat/Make
    await triggerWebhook(newOrder);

    console.log(`📦 New Order Created: ${orderId}`);
    console.log(`💰 Total: ${total} ${newOrder.currency}`);
    console.log(`📧 Customer: ${customer.email}`);

    res.status(201).json({
        success: true,
        message: 'Order created successfully',
        data: newOrder,
        webhookTriggered: true
    });
});

// PUT /api/orders/:id/tracking - Update tracking status
app.put('/api/orders/:id/tracking', (req, res) => {
    const db = readDB();
    const orderIndex = db.orders.findIndex(o => o.id === req.params.id);

    if (orderIndex === -1) {
        return res.status(404).json({ success: false, error: 'Order not found' });
    }

    const { stage } = req.body;
    const order = db.orders[orderIndex];

    // Find and update tracking stage
    const trackingStage = order.tracking.find(t => t.stage === stage);
    if (trackingStage) {
        trackingStage.completed = true;
        trackingStage.date = new Date().toISOString();

        // Update overall order status based on stage
        const stages = ['confirmed', 'processing', 'shipped', 'delivered'];
        const currentStageIndex = stages.indexOf(stage);

        if (stage === 'delivered') {
            order.status = 'delivered';
        } else if (currentStageIndex > 0) {
            order.status = stages[currentStageIndex];
        }

        order.updatedAt = new Date().toISOString();
    }

    writeDB(db);

    res.json({
        success: true,
        message: 'Tracking updated',
        data: order
    });
});

// ==================== WEBHOOK FUNCTION ====================

async function triggerWebhook(order) {
    const WEBHOOK_URL = process.env.WEBHOOK_URL || 'https://hook.integromat.com/scout-orders';

    const payload = {
        event: 'order.created',
        timestamp: new Date().toISOString(),
        data: {
            orderId: order.id,
            customerEmail: order.customer.email,
            customerName: order.customer.name,
            totalAmount: order.total,
            currency: order.currency,
            items: order.items,
            paymentStatus: order.payment.status,
            downloadLinks: order.items
                .filter(item => item.isPremium)
                .map(item => ({
                    productId: item.id,
                    productName: item.name,
                    downloadUrl: `${process.env.BASE_URL || 'http://localhost:3001'}/api/download/${order.id}/${item.id}`,
                    expiryDays: 30
                }))
        }
    };

    try {
        const response = await fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        console.log(`🔗 Webhook Response: ${response.status}`);
        return response.ok;
    } catch (error) {
        console.error('❌ Webhook Error:', error.message);
        return false;
    }
}

// ==================== HEALTH CHECK ====================

app.get('/api/health', (req, res) => {
    const db = readDB();
    res.json({
        status: 'healthy',
        server: 'WOSM Scout Library API v2.0',
        environment: process.env.NODE_ENV || 'development',
        stats: {
            products: db.products.length,
            academy: db.academy.length,
            orders: db.orders.length,
            lowStock: db.products.filter(p => p.stock < 10).length,
            outOfStock: db.products.filter(p => p.stock === 0).length
        },
        uptime: process.uptime()
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`
╔══════════════════════════════════════════════════════════╗
║                                                          ║
║   🌍 WORLD SCOUTING LIBRARY - API SERVER                 ║
║   📚 مكتبة عالم الكشافة                                 ║
║                                                          ║
║   Server running on: http://localhost:${PORT}              ║
║   API Health:     http://localhost:${PORT}/api/health       ║
║                                                          ║
║   Endpoints:                                              ║
║   • GET  /api/products                                  ║
║   • GET  /api/academy                                   ║
║   • POST /api/orders                                    ║
║   • GET  /api/orders/:id                                ║
║                                                          ║
╚══════════════════════════════════════════════════════════╝
  `);
});
