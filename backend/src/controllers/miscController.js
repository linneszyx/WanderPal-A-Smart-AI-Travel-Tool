exports.getMapUrl = (req, res) => {
  const { locations } = req.query;
  if (!locations)
    return res.status(400).json({ message: "locations query required" });
  const parts = locations
    .split("|")
    .map((l) => encodeURIComponent(l))
    .join("/");
  const base = `https://www.google.com/maps/dir/${parts}`;
  res.json({ url: base });
};
