const PDFDocument = require("pdfkit");

module.exports.generatePDF = function (res, itinerary) {
  const doc = new PDFDocument();
  res.setHeader("Content-Type", "application/pdf");
  doc.pipe(res);

  doc.fontSize(20).text(itinerary.title, { underline: true });
  doc.moveDown();
  doc.fontSize(14).text("Summary:");
  doc.fontSize(12).text(itinerary.summary);
  doc.moveDown();

  doc.fontSize(14).text("Cities:");
  itinerary.cities.forEach((c) => doc.text(`- ${c.name}`));
  doc.moveDown();

  doc.fontSize(14).text("Daily Plan:");
  itinerary.days.forEach((d) => {
    doc.text(`Day ${d.dayIndex}: ${d.city}`);
    d.activities.forEach((a) => {
      doc.text(`• ${a.time} - ${a.title}: ${a.description}`);
    });
    doc.moveDown();
  });

  doc.end();
};
