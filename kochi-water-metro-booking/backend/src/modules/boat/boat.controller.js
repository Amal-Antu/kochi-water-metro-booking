const express = require("express");
const { getAllBoats, getBoatById, updateBoatById, deleteBoatById, createBoat, getEmployeesBoat } = require("./boat.service");
const router = express.Router();
const { authenticate, adminOrEmployee } = require('../../middlewares/authMiddleware');

// GET ALL BOATS
router.get("/", async (req, res) => {
    const boats = await getAllBoats();
    res.json({ boats });
});

// get my boat
router.get("/mine", authenticate, async (req, res) => {
    const userId = req.user.userId
    const boat = await getEmployeesBoat(userId)
    res.json({ boat })
})
// GET ONE BOAT
router.get("/:id", async (req, res) => {
    const boatid = req.params.id
    const boat = await getBoatById(boatid);
    console.log(boat)
    res.json(boat);

});
// ADD A BOAT
router.post("/", authenticate, adminOrEmployee, async (req, res) => {
    try {
      const newBoat = await createBoat(req.body);
      console.log(newBoat);
      res.status(201).json({ newBoat });
    } catch (error) {
      console.error('Create boat error', error);
      if (error.name === 'ValidationError') {
        return res.status(400).json({ message: error.message, details: error.errors });
      }
      res.status(500).json({ message: 'Failed to create boat', error: error.message });
    }
});

// UPDATE A BOAT
router.patch("/:id", async (req, res) => {
    try {
      const boatId = req.params.id;
      console.log("🚀 ~ router.patch ~ boatId:", boatId);
      console.log("🚀 ~ router.patch ~ req.body:", req.body);
      const updatedBoat = await updateBoatById(boatId, req.body);
      console.log(updatedBoat);
      res.json({ updatedBoat });
    } catch (error) {
      console.error("Update boat error", error);
      if (error.name === 'ValidationError') {
        return res.status(400).json({ message: error.message, details: error.errors });
      }
      res.status(500).json({ message: 'Failed to update boat', error: error.message });
    }
});

// DELETE A BOAT
router.delete("/:id", async (req, res) => {
    const deleteBoat = req.params.id
    const deletedBoat = await deleteBoatById(deleteBoat);
    console.log(deleteBoat)

    res.json({ deletedBoat });

});

module.exports = router;