const shipmentService = require('../services/shipment.service');

/**
 * Retrieves list of shipments belonging to or associated with the user.
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} next - Express next middleware function
 * @returns {Promise<void>}
 */
async function getShipments(req, res, next) {
    try {
        const finalData = await shipmentService.getShipmentsForUser(req.userId);
        res.json({
            status: 'success',
            results: finalData.length,
            data: finalData
        });
    } catch (err) {
        next(err);
    }
}

/**
 * Retrieves details for a specific shipment matching the ID parameter.
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} next - Express next middleware function
 * @returns {Promise<void>}
 */
async function getShipment(req, res, next) {
    try {
        const result = await shipmentService.getShipmentById(req.params.id, req.userId, req.userRole);
        res.json(result);
    } catch (err) {
        next(err);
    }
}

/**
 * Creates a new shipment in the system.
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} next - Express next middleware function
 * @returns {Promise<void>}
 */
async function createShipment(req, res, next) {
    try {
        const saved = await shipmentService.createShipment(req.body, req.userId);
        res.status(201).json(saved);
    } catch (err) {
        next(err);
    }
}

/**
 * Updates status details of a specific shipment.
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} next - Express next middleware function
 * @returns {Promise<void>}
 */
async function updateShipmentStatus(req, res, next) {
    try {
        const doc = await shipmentService.updateShipmentStatus(req.params.id, req.body.status, req.userRole);
        res.json(doc);
    } catch (err) {
        next(err);
    }
}

/**
 * Deletes a shipment from the database.
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} next - Express next middleware function
 * @returns {Promise<void>}
 */
async function deleteShipment(req, res, next) {
    try {
        await shipmentService.deleteShipment(req.params.id, req.userId, req.userRole);
        res.json({ message: 'Deleted ' + req.params.id });
    } catch (err) {
        next(err);
    }
}

module.exports = {
    getShipments,
    getShipment,
    createShipment,
    updateShipmentStatus,
    deleteShipment
};
