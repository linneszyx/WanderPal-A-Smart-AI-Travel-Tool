const express = require("express");
const router = express.Router();
const controller = require("../controllers/shareController");
const auth = require("../middleware/authMiddleware");

router.post("/create", auth, controller.createShare);

router.get("/:shareId", controller.viewShare);

router.get("/:shareId/pdf", controller.downloadSharePdf);

module.exports = router;
