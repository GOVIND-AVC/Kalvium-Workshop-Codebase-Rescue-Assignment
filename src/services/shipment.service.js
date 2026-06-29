const Shipment = require('../models/Shipment');
const User = require('../models/User');
const { NotFoundError, UnauthorizedError } = require('../utils/errors.util');

async function getShipmentsForUser(userId) {
    const shipments = await Shipment.find({ userId: userId });
    if (shipments.length === 0) {
        return [];
    }
    const finalData = [];
    for (let i = 0; i < shipments.length; i++) {
        const ship = shipments[i].toObject();
        try {
            const u = await User.findById(ship.userId);
            ship.user_details = u;
            finalData.push(ship);
        } catch (err) {
            // silent ignore
        }
    }
    return finalData;
}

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
