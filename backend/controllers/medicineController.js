const Medicine = require("../models/Medicine");

// ADD
exports.addMedicine = async (req, res) => {
  try {
    const { name, stock, price } = req.body;

    const medicine = await Medicine.create({
      name,
      stock,
      price,
      user: req.user,
    });

    res.status(201).json(medicine);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET
exports.getMedicines = async (req, res) => {
  try {
    const medicines = await Medicine.find({ user: req.user });
    res.json(medicines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE
exports.updateMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id);

    if (!medicine)
      return res.status(404).json({ message: "Not found" });

    if (medicine.user.toString() !== req.user)
      return res.status(401).json({ message: "Not authorized" });

    const updated = await Medicine.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE
exports.deleteMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id);

    if (!medicine)
      return res.status(404).json({ message: "Not found" });

    if (medicine.user.toString() !== req.user)
      return res.status(401).json({ message: "Not authorized" });

    await medicine.deleteOne();

    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};