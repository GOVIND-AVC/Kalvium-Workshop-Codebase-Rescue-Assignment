const express = require('express');
const router = express.Router();
const os = require('os');

const authRoutes = require('./auth.routes');
const shipmentRoutes = require('./shipment.routes');

// Mount sub-routes
router.use('/', authRoutes);
router.use('/shipments', shipmentRoutes);

// Server status route
router.get('/status', (req, res) => {
    const info = {
        os: os.type(),
        release: os.release(),
        uptime: process.uptime(),
        memory: process.memoryUsage().rss
    };
    res.json(info);
});

// Ping route
router.get('/ping', (req, res) => {
    res.json({ pong: 'active' });
});

module.exports = router;
