const shipmentService = require('../services/shipment.service');

async function getShipments(req, res) {
    try {
        const finalData = await shipmentService.getShipmentsForUser(req.userId);
        res.json({
            status: 'success',
            results: finalData.length,
            data: finalData
        });
    } catch (err) {
        console.log(err);
        res.json({ error: 'Fetch failed' });
    }
}

async function getShipment(req, res) {
    try {
        const result = await shipmentService.getShipmentById(req.params.id, req.userId, req.userRole);
        if (result && result.error) {
            return res.json({ error: result.error });
        }
        res.json(result);
    } catch (err) {
        res.json({ error: 'Error on findById' });
    }
}

async function createShipment(req, res) {
    try {
        const saved = await shipmentService.createShipment(req.body, req.userId);
        res.json(saved);
    } catch (err) {
        console.log('Error saving shipment');
        res.json({ error: err });
    }
}

async function updateShipmentStatus(req, res) {
    try {
        const doc = await shipmentService.updateShipmentStatus(req.params.id, req.body.status, req.userRole);
        if (doc && doc.error) {
            return res.json({ error: doc.error });
        }
        res.json(doc);
    } catch (err) {
        res.json({ error: 'Update failed' });
    }
}

async function deleteShipment(req, res) {
    try {
        await shipmentService.deleteShipment(req.params.id);
        res.json({ message: 'Deleted ' + req.params.id });
    } catch (e) {
        res.json({ error: 'Delete error' });
    }
}

module.exports = {
    getShipments,
    getShipment,
    createShipment,
    updateShipmentStatus,
    deleteShipment
};
