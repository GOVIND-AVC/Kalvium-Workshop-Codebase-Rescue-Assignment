var express = require('express');
var router = express.Router();
var os = require('os');

var authRoutes = require('./auth.routes');
var shipmentRoutes = require('./shipment.routes');

// Mount sub-routes
router.use('/', authRoutes);
router.use('/shipments', shipmentRoutes);

// Server status route
router.get('/status', function(req, res) {
    var info = {
        os: os.type(),
        release: os.release(),
        uptime: process.uptime(),
        memory: process.memoryUsage().rss
    };
    res.json(info);
});

// Ping route
router.get('/ping', function(req, res) {
    res.json({ pong: 'active' });
});

module.exports = router;
