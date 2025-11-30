const express = require("express");
const router = express.Router();
const controller = require("../controllers/itineraryController");
const auth = require("../middleware/authMiddleware");

router.get("/:id/pdf", auth, controller.downloadPdf);

router.post("/generate", auth, controller.generate);
router.get("/", auth, controller.listItineraries);
router.get("/:id", auth, controller.getItinerary);

module.exports = router;
