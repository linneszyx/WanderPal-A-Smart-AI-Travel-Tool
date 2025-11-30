const express = require("express");
const router = express.Router();
const packingController = require("../controllers/packingController");
const auth = require("../middleware/authMiddleware");

router.post("/generate", auth, packingController.generate);

module.exports = router;
