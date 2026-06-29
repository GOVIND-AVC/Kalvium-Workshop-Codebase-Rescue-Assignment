const Shipment = require('../models/Shipment');
const User = require('../models/User');
const { NotFoundError, UnauthorizedError } = require('../utils/errors.util');

/**
 * Retrieve shipments for a specific user and populates their details in a single query.
 * @param {string} userId - User identifier
 * @returns {Promise<Array<Object>>} List of shipment objects with populated user details
 */
async function getShipmentsForUser(userId) {
    const shipments = await Shipment.find({ userId: userId }).populate('userId');
    return shipments.map(ship => {
        const shipObj = ship.toObject();
        shipObj.user_details = shipObj.userId;
        return shipObj;
    });
}

/**
 * Retrieve a specific shipment by ID with access control checks.
 * @param {string} id - Shipment ID
 * @param {string} userId - ID of the user requesting shipment details
 * @param {string} userRole - Role of the user requesting shipment details
 * @returns {Promise<Object>} Shipment object details
 * @throws {NotFoundError} If shipment not found
 * @throws {UnauthorizedError} If user is not the owner and not an admin
 */
async function getShipmentById(id, userId, userRole) {
    const shipment = await Shipment.findById(id);
    if (!shipment) {
        throw new NotFoundError('Shipment not found');
    }
    if (shipment.userId.toString() !== userId && userRole !== 'admin') {
        throw new UnauthorizedError('No access to this shipment');
    }
    return shipment;
}

/**
 * Creates a new shipment in the system.
 * @param {Object} shipmentData - Shipment fields
 * @param {string} shipmentData.origin - Shipment origin location
 * @param {string} shipmentData.destination - Shipment destination location
 * @param {number} shipmentData.weight - Shipment weight in kg
 * @param {string} shipmentData.carrier - Cargo carrier name
 * @param {string} userId - ID of user creating shipment
 * @returns {Promise<Object>} Created shipment object details
 */
async function createShipment(shipmentData, userId) {
    const trackId = 'SHIP-' + Date.now() + '-' + Math.floor(Math.random() * 100);
    const newShipment = new Shipment({
        ...shipmentData,
        trackingId: trackId,
        userId: userId,
        status: 'pending'
    });
    return await newShipment.save();
}

/**
 * Updates status of a shipment by checking role authorization limits.
 * @param {string} id - Shipment ID
 * @param {string} status - Target status
 * @param {string} userRole - Requesting user role
 * @returns {Promise<Object|null>} Updated shipment object details
 * @throws {NotFoundError} If shipment not found
 * @throws {UnauthorizedError} If user is not admin and tries to mark as delivered
 */
async function updateShipmentStatus(id, status, userRole) {
    if (status === 'delivered' && userRole !== 'admin') {
        throw new UnauthorizedError('Admins only can deliver');
    }
    const shipment = await Shipment.findById(id);
    if (!shipment) {
        throw new NotFoundError('Shipment not found');
    }
    return await Shipment.findByIdAndUpdate(id, { status: status }, { new: true });
}

/**
 * Deletes a shipment from the database with ownership checks.
 * @param {string} id - Shipment ID
 * @param {string} userId - ID of user executing delete
 * @param {string} userRole - Role of user executing delete
 * @returns {Promise<Object|null>} Deleted shipment object details
 * @throws {NotFoundError} If shipment not found
 * @throws {UnauthorizedError} If user is not the owner and not an admin
 */
async function deleteShipment(id, userId, userRole) {
    const shipment = await Shipment.findById(id);
    if (!shipment) {
        throw new NotFoundError('Shipment not found');
    }
    if (shipment.userId.toString() !== userId && userRole !== 'admin') {
        throw new UnauthorizedError('No access to delete this shipment');
    }
    return await Shipment.findByIdAndDelete(id);
}

module.exports = {
    getShipmentsForUser,
    getShipmentById,
    createShipment,
    updateShipmentStatus,
    deleteShipment
};
