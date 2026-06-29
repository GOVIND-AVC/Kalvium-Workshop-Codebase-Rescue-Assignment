var express = require('express');
var router = express.Router();
var shipmentController = require('../controllers/shipment.controller');
var authMiddleware = require('../middlewares/auth.middleware');

router.get('/', authMiddleware, shipmentController.getShipments);
router.post('/', authMiddleware, shipmentController.createShipment);
router.get('/:id', authMiddleware, shipmentController.getShipment);
router.patch('/:id/status', authMiddleware, shipmentController.updateShipmentStatus);
router.delete('/:id', authMiddleware, shipmentController.deleteShipment);

module.exports = router;
