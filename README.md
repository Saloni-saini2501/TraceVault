# TraceVault – Secure Digital Evidence & Integrity Management System

TraceVault is a full-stack web application designed to manage digital evidence and verify file integrity using the SHA-256 cryptographic hashing algorithm.

## Problem Statement
Digital evidence can be modified or corrupted during storage and transfer. TraceVault helps detect changes by generating and verifying cryptographic hashes of uploaded files.

## Key Features
- Upload digital evidence files.
- Generate SHA-256 hashes for uploaded files.
- Verify file integrity by recalculating and comparing hashes.
- Display evidence records and verification results.
- Maintain an audit history of upload and verification activities.

## Technologies Used
- **Frontend:** React.js, CSS
- **Backend:** Node.js, Express.js
- **File Handling:** Multer
- **Cryptography:** SHA-256
- **HTTP Requests:** Axios

## How It Works
1. Upload a digital evidence file.
2. The backend generates its SHA-256 hash.
3. The evidence record and hash are stored.
4. Verify the evidence to recalculate its hash.
5. Compare the hashes to identify changes in file contents.

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/Saloni-saini2501/TraceVault.git
cd TraceVault
```

Install backend dependencies and start the server:

```bash
cd server
npm install
npm start
```

Open another terminal and start the frontend:

```bash
cd client
npm install
npm run dev
```

## Project Structure

```text
TraceVault/
├── client/
├── server/
└── .gitignore
```

## Author
**Saloni Saini**  
B.Tech – Information Technology  
NIT Srinagar

GitHub: https://github.com/Saloni-saini2501

---

*TraceVault is an academic and portfolio project demonstrating file integrity verification using cryptographic hashing. It is not a certified digital-forensics platform.*
