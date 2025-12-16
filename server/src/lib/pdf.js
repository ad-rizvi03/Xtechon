const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');
const dayjs = require('dayjs');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

async function generateTicketPDF({ booking, flight, outDir }) {
  ensureDir(outDir);
  const filename = `${booking.pnr}.pdf`;
  const outPath = path.join(outDir, filename);
  const doc = new PDFDocument({ size: 'A4', margin: 50 });
  const stream = fs.createWriteStream(outPath);
  doc.pipe(stream);

  doc.fontSize(20).text('Flight Ticket', { align: 'center' });
  doc.moveDown();

  doc.fontSize(12).text(`PNR: ${booking.pnr}`);
  doc.text(`Passenger: ${booking.passengerName}`);
  doc.text(`Airline: ${flight.airline}`);
  doc.text(`Flight ID: ${flight.flightId}`);
  doc.text(`Route: ${flight.departureCity} → ${flight.arrivalCity}`);
  doc.text(`Final Price Paid: ₹${booking.finalPrice}`);
  doc.text(`Booking Date: ${dayjs(booking.bookedAt).format('YYYY-MM-DD HH:mm')}`);

  doc.moveDown();
  doc.text('Thank you for booking with XTechon.', { align: 'center' });

  doc.end();

  await new Promise((resolve, reject) => {
    stream.on('finish', resolve);
    stream.on('error', reject);
  });

  return outPath;
}

module.exports = { generateTicketPDF };
