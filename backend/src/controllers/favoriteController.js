const Favorite = require("../models/Favorite");

exports.addFavorite = async (req, res) => {
  try {
    const { itineraryId } = req.body;

    const fav = await Favorite.create({
      user: req.user.id,
      itineraryId,
    });

    return res.json({ success: true, favorite: fav });
  } catch (err) {
    console.error("FAV ADD ERROR:", err);
    return res.status(500).json({ message: "Failed to add favorite" });
  }
};

exports.getFavorites = async (req, res) => {
  try {
    const favs = await Favorite.find({ user: req.user.id }).populate(
      "itineraryId"
    );

    return res.json({ success: true, favorites: favs });
  } catch (err) {
    console.error("FAV LIST ERROR:", err);
    res.status(500).json({ message: "Failed to load favorites" });
  }
};
exports.deleteFavorite = async (req, res) => {
  try {
    await Favorite.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    res.json({ success: true });
  } catch (err) {
    console.error("FAV DELETE ERROR:", err);
    res.status(500).json({ message: "Failed to delete favorite" });
  }
};
