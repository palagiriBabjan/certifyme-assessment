const router = require("express").Router();
const Opportunity = require("../models/Opportunity");

// CREATE
router.post("/", async (req, res) => {
  const data = await Opportunity.create(req.body);
  res.json(data);
});

// GET ALL
router.get("/:userId", async (req, res) => {
  const data = await Opportunity.find({ userId: req.params.userId });
  res.json(data);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Opportunity.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

module.exports = router;