const express = require("express");
const router = express.Router();
const { getMapUrl } = require("../controllers/miscController");

router.get("/map", getMapUrl);
module.exports = router;
