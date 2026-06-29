var shipmentService = require('../services/shipment.service');

function getShipments(req, res) {
    shipmentService.getShipmentsForUser(req.userId)
        .then(function(finalData) {
            res.json({
                status: 'success',
                results: finalData.length,
                data: finalData
            });
        })
        .catch(function(err) {
            console.log(err);
            res.json({ error: 'Fetch failed' });
        });
}

function getShipment(req, res) {
    shipmentService.getShipmentById(req.params.id, req.userId, req.userRole)
        .then(function(result) {
            if (result && result.error) {
                return res.json({ error: result.error });
            }
            res.json(result);
        })
        .catch(function(err) {
            res.json({ error: 'Error on findById' });
        });
}

function createShipment(req, res) {
    shipmentService.createShipment(req.body, req.userId)
        .then(function(saved) {
            res.json(saved);
        })
        .catch(function(err) {
            console.log('Error saving shipment');
            res.json({ error: err });
        });
}

function updateShipmentStatus(req, res) {
    shipmentService.updateShipmentStatus(req.params.id, req.body.status, req.userRole)
        .then(function(doc) {
            if (doc && doc.error) {
                return res.json({ error: doc.error });
            }
            res.json(doc);
        })
        .catch(function(err) {
            res.json({ error: 'Update failed' });
        });
}

function deleteShipment(req, res) {
    shipmentService.deleteShipment(req.params.id)
        .then(function() {
            res.json({ message: 'Deleted ' + req.params.id });
        })
        .catch(function(e) {
            res.json({ error: 'Delete error' });
        });
}

module.exports = {
    getShipments: getShipments,
    getShipment: getShipment,
    createShipment: createShipment,
    updateShipmentStatus: updateShipmentStatus,
    deleteShipment: deleteShipment
};
