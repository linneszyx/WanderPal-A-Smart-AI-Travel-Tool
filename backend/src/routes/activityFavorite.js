const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const controller = require("../controllers/activityFavoriteController");

router.post("/add", auth, controller.addActivityFavorite);
router.get("/", auth, controller.listActivityFavorites);
router.delete("/:id", auth, controller.deleteActivityFavorite);

module.exports = router;
