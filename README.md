# TraceVault – Secure Digital Evidence & Integrity Management System

TraceVault is a full-stack web application designed to securely manage digital evidence and verify file integrity using the SHA-256 cryptographic hashing algorithm. It helps detect file modifications by comparing the original hash with the newly calculated hash during verification.

## Live Demo

 **Frontend:** [Open TraceVault](https://trace-vault-alpha.vercel.app/)

 **Backend:** [TraceVault API – Render](https://tracevault-vquy.onrender.com/)

## Problem Statement

Digital evidence can be modified or corrupted during storage and transfer. Maintaining its integrity is important to ensure that the original file remains unchanged.

TraceVault addresses this problem by generating SHA-256 hashes for uploaded files and verifying their integrity whenever required.

## Key Features

- Upload digital evidence files.
- Generate SHA-256 cryptographic hashes for uploaded files.
- Verify file integrity by recalculating and comparing hashes.
- Display evidence records and verification results.
- Identify file modifications through hash comparison.
- Maintain an audit history of upload and verification activities.
- Provide a simple dashboard for managing digital evidence.

## Technologies Used

- **Frontend:** React.js, CSS
- **Backend:** Node.js, Express.js
- **File Handling:** Multer
- **Cryptography:** SHA-256
- **HTTP Requests:** Axios
- **Deployment:** Vercel (Frontend), Render (Backend)
- **Version Control:** Git and GitHub

## How It Works

1. Upload a digital evidence file through the web interface.
2. The backend processes the uploaded file.
3. A SHA-256 cryptographic hash is generated for the file.
4. The evidence record and its hash are stored.
5. During verification, the file's hash is recalculated.
6. The newly calculated hash is compared with the original hash.
7. The verification result indicates whether the file integrity is maintained.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Saloni-saini2501/TraceVault.git
cd TraceVault
```

### 2. Start the Backend

```bash
cd server
npm install
npm start
```

### 3. Start the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local Vite URL displayed in the terminal to access the application.

**Note:** The deployed frontend uses the Render backend API. For a fully local setup, configure the frontend API URL to point to your local backend.

## Deployment

The application is deployed using:

- **Frontend:** Vercel
- **Backend:** Render

The frontend communicates with the backend through API requests to manage evidence uploads and integrity verification.

## Project Structure

```text
TraceVault/
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
├── server/
│   ├── index.js
│   └── package.json
├── screenshots/
└── .gitignore
```

## Screenshots

### 1. Main Dashboard

<img width="1242" height="648" alt="TraceVault Main Dashboard" src="https://github.com/user-attachments/assets/d0d76fa6-061d-41d6-b4b3-c5665e116ca4" />

### 2. Evidence Upload and Hash Generation

<img width="1224" height="640" alt="Evidence Upload and Hash Generation" src="https://github.com/user-attachments/assets/1be3f8c9-3fe5-4f68-a937-a23fb26fa206" />

### 3. Integrity Verification

<img width="1183" height="633" alt="Integrity Verification" src="https://github.com/user-attachments/assets/98ce2c68-619b-487b-aba0-340f42839bd2" />

### 4. Audit History

<img width="1270" height="646" alt="Audit History" src="https://github.com/user-attachments/assets/7dee608d-9447-4c94-9e3a-b3d164b74b0e" />

## Developer

**Saloni**  
B.Tech, Information Technology  
National Institute of Technology, Srinagar

[GitHub Profile](https://github.com/Saloni-saini2501)

---

*TraceVault is an academic and portfolio project demonstrating file integrity verification using cryptographic hashing. It is not a certified digital-forensics platform.*
