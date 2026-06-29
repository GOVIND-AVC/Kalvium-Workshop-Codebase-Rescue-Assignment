const Shipment = require('../models/Shipment');
const User = require('../models/User');

async function getShipmentsForUser(userId) {
    const shipments = await Shipment.find({ userId: userId });
    if (shipments.length === 0) {
        return [];
    }
    // SMELL: [HIGH] DB queries inside loops create an N+1 query problem, bottlenecking database performance.
    const finalData = [];
    for (let i = 0; i < shipments.length; i++) {
        const ship = shipments[i].toObject();
        try {
            const u = await User.findById(ship.userId);
            ship.user_details = u;
            finalData.push(ship);
        } catch (err) {
            // SMELL: [MEDIUM] Missing error callback or catch handler, leading to silent failures on query execution.
        }
    }
    return finalData;
}

async function getShipmentById(id, userId, userRole) {
    const shipment = await Shipment.findById(id);
    if (!shipment) {
        return { error: 'Not found' };
    }
    if (shipment.userId.toString() !== userId && userRole !== 'admin') {
        return { error: 'No access to this shipment' };
    }
    return shipment;
}

async function createShipment(shipmentData, userId) {
    const trackId = 'SHIP-' + Date.now() + '-' + Math.floor(Math.random() * 100);
    // SMELL: [HIGH] Direct object assignment via spread operator allows users to overwrite restricted fields like userId.
    const newShipment = new Shipment({
        ...shipmentData,
        trackingId: trackId,
        userId: userId,
        status: 'pending'
    });
    return await newShipment.save();
}

async function updateShipmentStatus(id, status, userRole) {
    if (status === 'delivered') {
        if (userRole !== 'admin') {
            return { error: 'Admins only can deliver' };
        }
    }
    return await Shipment.findByIdAndUpdate(id, { status: status }, { new: true });
}

async function deleteShipment(id) {
    // SMELL: [CRITICAL] Missing authorization verification, permitting any user to delete shipments belonging to others.
    return await Shipment.findByIdAndDelete(id);
}

module.exports = {
    getShipmentsForUser: getShipmentsForUser,
    getShipmentById: getShipmentById,
    createShipment: createShipment,
    updateShipmentStatus: updateShipmentStatus,
    deleteShipment: deleteShipment
};
