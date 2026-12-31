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

### 1. Main Dashboard

<img width="1242" height="648" alt="image" src="https://github.com/user-attachments/assets/d0d76fa6-061d-41d6-b4b3-c5665e116ca4" />


### 2. Evidence Upload and Hash Generation
<img width="1224" height="640" alt="image" src="https://github.com/user-attachments/assets/1be3f8c9-3fe5-4f68-a937-a23fb26fa206" />


### 3. Integrity Verification
<img width="1183" height="633" alt="image" src="https://github.com/user-attachments/assets/98ce2c68-619b-487b-aba0-340f42839bd2" />


### 4. Audit History
<img width="1270" height="646" alt="image" src="https://github.com/user-attachments/assets/7dee608d-9447-4c94-9e3a-b3d164b74b0e" />


## Developer

**Saloni Saini**  
B.Tech, Information Technology  
National Institute of Technology, Srinagar  

[GitHub Profile](https://github.com/Saloni-saini2501)

*TraceVault is an academic and portfolio project demonstrating file integrity verification using cryptographic hashing. It is not a certified digital-forensics platform.*
