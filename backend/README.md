# QR Code Corrector - Backend

The backend server for the QR Code Corrector application, built with Node.js and Express.

## Features

- RESTful API for processing CSV files containing QR codes
- QR code mapping to plant locations
- Data storage and retrieval
- Statistics generation

## API Endpoints

### POST /api/upload
Upload a CSV file for processing.

**Request:**
- Form data with `csvFile` field containing the CSV file

**Response:**
```json
{
  "message": "CSV data imported successfully",
  "totalQrCodes": 4
}
```

### GET /api/qrcodes
Retrieve processed QR codes with comparison data.

**Response:**
```json
{
  "qrCodes": [...],
  "totalQrCodes": 4,
  "comparison": [...]
}
```

### GET /api/stats
Retrieve statistics about processed QR codes.

**Response:**
```json
{
  "totalQrCodes": 4,
  "plantDistribution": {
    "MC1": 1,
    "MC2": 1,
    "MC3": 1,
    "MC4": 1
  },
  "uniquePlants": 4
}
```

## Development

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
npm install
```

### Running the Server

```bash
npm start
```

### Development Mode

For automatic restarts during development:

```bash
npm run dev
```

## Project Structure

```
backend/
├── controllers/       # Request handlers
├── routes/           # API route definitions
├── config/           # Configuration files
├── uploads/          # Temporary file storage
├── index.js          # Server entry point
└── dev.js            # Development server with auto-restart
```

## Dependencies

- express: Web framework
- cors: Cross-origin resource sharing
- csv-parser: CSV file parsing
- multer: File upload handling

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.