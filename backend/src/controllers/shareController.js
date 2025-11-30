const Share = require("../models/Share");
const Itinerary = require("../models/Itinerary");
const PDFDocument = require("pdfkit");

exports.createShare = async (req, res) => {
  try {
    const { itineraryId } = req.body;

    const share = await Share.create({
      user: req.user.id,
      itinerary: itineraryId,
      shareId: Math.random().toString(36).substring(2, 12),
    });

    res.json({
      success: true,
      shareUrl: `${process.env.FRONTEND_URL}/share/${share.shareId}`,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Share creation failed" });
  }
};

exports.viewShare = async (req, res) => {
  try {
    const share = await Share.findOne({ shareId: req.params.shareId }).populate(
      "itinerary"
    );

    if (!share) {
      return res.status(404).json({ message: "Invalid share link" });
    }

    res.json({
      success: true,
      itinerary: share.itinerary,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to load shared itinerary" });
  }
};

exports.downloadSharePdf = async (req, res) => {
  try {
    const share = await Share.findOne({ shareId: req.params.shareId }).populate(
      "itinerary"
    );

    if (!share) {
      return res.status(404).json({ message: "Invalid share link" });
    }

    const it = share.itinerary;

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${it.title || "itinerary"}.pdf"`
    );

    const pdf = new PDFDocument();
    pdf.pipe(res);

    pdf.fontSize(20).text(it.title || "Travel Itinerary");
    pdf.moveDown();

    pdf.fontSize(14).text(`Summary: ${it.summary}`);
    pdf.moveDown();

    pdf.fontSize(16).text("Days:");

    it.days.forEach((day) => {
      pdf.moveDown();
      pdf.fontSize(14).text(`Day ${day.dayIndex}: ${day.city} (${day.date})`);

      day.activities.forEach((act) => {
        pdf.text(`• ${act.time} - ${act.title}: ${act.description}`);
      });
    });

    pdf.end();
  } catch (err) {
    console.error("PDF ERROR:", err);
    res.status(500).json({ message: "Failed to generate PDF" });
  }
};
