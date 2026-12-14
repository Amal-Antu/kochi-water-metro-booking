const Boat = require('./boat.model');

// Get boat by ID
exports.getBoatById = async (id) => {
    const boat = await Boat.findById(id);
    console.log(boat);
    return boat;
};

// Get all boats
exports.getAllBoats = async () => {

    const boats = await Boat.find().populate('userId').populate('routeId');
    return boats;


};

exports.getEmployeesBoat = async (employeeId) => {
    return Boat.findOne({ userId: employeeId }).populate("routeId")
}

// Update boat by ID
exports.updateBoatById = async (id, updateData) => {
    const { name, capacity, routeId, userId, status } = updateData
    const updatedBoat = await Boat.findByIdAndUpdate(id, { name, capacity, routeId, userId, status }, { new: true });
    console.log(updatedBoat);
    return updatedBoat;
};

// Delete boat by ID
exports.deleteBoatById = async (id) => {
    const deletedBoat = await Boat.findByIdAndDelete(id);
    console.log(deletedBoat);
    return deletedBoat;
};

// Create a new boat
exports.createBoat = async (boatData) => {
    const { name, capacity, routeId, userId } = boatData
    const newBoat = await Boat.create({ name, capacity, routeId, userId });
    console.log(newBoat);
    return newBoat;
};

exports.updateBoatById = async (id, updateData) => {
    const { name, capacity, routeId, userId, status } = updateData
    const updatedBoat = await Boat.findByIdAndUpdate(id, { name, capacity, routeId, userId, status }, { new: true });
    console.log(updatedBoat);
    return updatedBoat;
};


