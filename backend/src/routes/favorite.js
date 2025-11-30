const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const controller = require("../controllers/favoriteController");

router.post("/add", auth, controller.addFavorite);
router.get("/", auth, controller.getFavorites);
router.delete("/:id", auth, controller.deleteFavorite);

module.exports = router;
