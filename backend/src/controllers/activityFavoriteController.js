const ActivityFavorite = require("../models/ActivityFavorite");

exports.addActivityFavorite = async (req, res) => {
  try {
    const { itineraryId, dayIndex, activity } = req.body;

    const fav = await ActivityFavorite.create({
      user: req.user.id,
      itineraryId,
      dayIndex,
      activity,
    });

    res.json({ success: true, favorite: fav });
  } catch (err) {
    console.error("ACTIVITY FAVORITE ADD ERROR:", err);
    res.status(500).json({ message: "Failed to save activity" });
  }
};

exports.listActivityFavorites = async (req, res) => {
  try {
    const list = await ActivityFavorite.find({ user: req.user.id }).sort({
      createdAt: -1,
    });

    res.json({ success: true, favorites: list });
  } catch (err) {
    console.error("ACTIVITY FAVORITE LIST ERROR:", err);
    res.status(500).json({ message: "Failed to load favorites" });
  }
};

exports.deleteActivityFavorite = async (req, res) => {
  try {
    await ActivityFavorite.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    res.json({ success: true });
  } catch (err) {
    console.error("ACTIVITY FAVORITE DELETE ERROR:", err);
    res.status(500).json({ message: "Failed to remove" });
  }
};
