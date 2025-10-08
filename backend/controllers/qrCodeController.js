const csv = require('csv-parser');
const fs = require('fs');
const plantMapping = require('../config/plantMapping');

let latestQrCodes = []; // In-memory storage for the latest processed QR codes
let originalQrCodes = []; // In-memory storage for original QR codes

exports.uploadCsv = (req, res) => {
  const results = [];
  const filePath = req.file.path;

  fs.createReadStream(filePath)
    .pipe(csv())
    .on('data', (data) => results.push(data))
    .on('end', async () => {
      try {
        // Store original QR codes data
        originalQrCodes = results.map(row => ({
          qrCode: row['QR Code - Handling Unit'],
          originalData: { ...row }
        }));

        const qrCodes = results.map(row => {
          const qrCode = row['QR Code - Handling Unit'];
          const fourthDigit = String(qrCode.substring(3, 4));
          console.log(`QR Code: ${qrCode}, Fourth Digit: ${fourthDigit}, Mapped Value: ${plantMapping[fourthDigit]}`);
          const acPlant = plantMapping[fourthDigit] || 'Unknown';
          return { qrCode, acPlant };
        });

        latestQrCodes = qrCodes; // Store the latest processed QR codes in memory
        fs.unlinkSync(filePath); // remove the uploaded file after processing
        res.status(201).json({ 
          message: 'CSV data imported successfully',
          totalQrCodes: qrCodes.length
        });
      } catch (error) {
        fs.unlinkSync(filePath); // Always remove the uploaded file
        res.status(500).json({ message: 'Error importing CSV data', error });
      }
    });
};

exports.getQrCodes = (req, res) => {
  // Get unique plant types from the latest QR codes
  const plantTypes = [...new Set(latestQrCodes.map(qr => qr.acPlant))];
  
  res.status(200).json({
    qrCodes: latestQrCodes,
    totalQrCodes: latestQrCodes.length,
    plantTypes: plantTypes,
    comparison: latestQrCodes.map((processed, index) => ({
      original: originalQrCodes[index] || null,
      processed: processed
    }))
  });
};

exports.getQrCodeStats = (req, res) => {
  const stats = {
    totalQrCodes: latestQrCodes.length,
    plantDistribution: {},
    uniquePlants: new Set(latestQrCodes.map(qr => qr.acPlant)).size
  };

  // Calculate plant distribution
  latestQrCodes.forEach(qr => {
    const plant = qr.acPlant;
    stats.plantDistribution[plant] = (stats.plantDistribution[plant] || 0) + 1;
  });

  res.status(200).json(stats);
};