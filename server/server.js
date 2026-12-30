
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Create uploads folder automatically
const uploadDir = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Store uploaded files
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_");
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024 }
});

// In-memory evidence records for this MVP
const evidenceRecords = [];

// Generate SHA-256 hash
function generateHash(filePath) {
  const fileBuffer = fs.readFileSync(filePath);
  return crypto.createHash("sha256").update(fileBuffer).digest("hex");
}

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "TraceVault API is running",
    status: "success"
  });
});

// Upload evidence
app.post("/api/evidence/upload", upload.single("evidence"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Please select a file." });
    }

    const hash = generateHash(req.file.path);

    const record = {
      id: crypto.randomUUID(),
      originalName: req.file.originalname,
      storedName: req.file.filename,
      size: req.file.size,
      mimetype: req.file.mimetype,
      hash,
      uploadedAt: new Date().toISOString(),
      status: "Verified"
    };

    evidenceRecords.push(record);

    res.status(201).json({
      message: "Evidence uploaded successfully",
      evidence: record
    });
  } catch (error) {
    res.status(500).json({ message: "Upload failed." });
  }
});

// List evidence
app.get("/api/evidence", (req, res) => {
  res.json(evidenceRecords);
});

// Verify file integrity
app.get("/api/evidence/:id/verify", (req, res) => {
  const record = evidenceRecords.find(item => item.id === req.params.id);

  if (!record) {
    return res.status(404).json({ message: "Evidence record not found." });
  }

  const filePath = path.join(uploadDir, record.storedName);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ message: "Stored evidence file is missing." });
  }

  const currentHash = generateHash(filePath);
  const isValid = currentHash === record.hash;

  res.json({
    id: record.id,
    originalName: record.originalName,
    originalHash: record.hash,
    currentHash,
    isValid,
    message: isValid
      ? "Integrity check passed. File is unchanged."
      : "Integrity check failed. File has changed."
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`TraceVault API running at http://localhost:${PORT}`);
});
