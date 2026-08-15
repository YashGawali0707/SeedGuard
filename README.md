# 🌱 SeedGuard - Blockchain-Based Anti-Counterfeit Seed System

SeedGuard is a premium, real-world inspired application designed to combat the issue of fake seeds in agriculture. It leverages **Ethereum Blockchain** for immutable data verification and **MongoDB** for metadata management, ensuring that every seed bag sold can be verified for authenticity by farmers.

---

## 🚀 Key Features

### 🔐 1. Smart Authentication
- **Role-Based Access:** Distinct portals for **Farmers**, **Manufacturers**, and **Admins**.
- **Secure Signup:** OTP-based Email Verification (Gmail SMTP) to prevent bot accounts.
- **Admin Approval:** Manufacturer accounts are "Pending" until manually approved by an Admin.

### 🏭 2. Manufacturer Portal
- **Advanced UID Generation:** Cryptographically secure UIDs (`SG-[RANDOM]-[CHECKDIGIT]`) for every bag.
- **Blockchain Minting:** Immediately stores the UID Hash on the Ethereum Blockchain (Ganache).
- **Batch Management:** Create batches and track usage stats (Sold/Verified vs Total).
- **Progress Tracking:** Visual progress bars for batch consumption.

### 🚜 3. Farmer Dashboard
- **Instant Verification:** Enter a UID to check its status:
  - ✅ **ORIGINAL:** Authentic and verified for the first time.
  - ⚠️ **DUPLICATE:** Authentic but already scanned (potential re-use/refill fraud).
  - ❌ **FAKE:** Not found on the blockchain or tampered with.
- **Verification Reports:** Automatically generates a detailed **PDF-style Report Card** for every scan.
  - **Expiry:** Reports remain active for **1 Year** from the date of verification.
- **History:** "Recent Scans" list to keep track of verified bags.

### 🛡️ 4. Admin Analytics Hub
- **Threat Radar:** Real-time visual bar charts showing the % of Fake vs. Real seeds detected.
- **Manufacturer Leaderboard:** Track active brands and identify those with high "Fake" reports.
- **Detailed Logs:** Granular verification logs (Pattern Match, Checksum Pass, Blockchain Hash) for forensic analysis.

---

## 🛠️ Technology Stack

- **Frontend:** React.js, Lucide Icons, Glassmorphism CSS, React Hot Toast.
- **Backend:** Python Flask, PyMongo, Web3.py, JWT Authentication.
- **Blockchain:** Solidity (Smart Contract), Ganache (Local Ethereum Testnet).
- **Database:** MongoDB (User Data, Seed Metadata, Verification Logs).

---

## 📂 Project Structure

```bash
SeedGuard/
├── backend/            # Flask Server
│   ├── app.py          # Entry Point
│   ├── deploy_contract.py # Script to deploy Solidity Contract
│   ├── routes/         # API Endpoints (Auth, Admin, Manufacturer, Farmer)
│   ├── utils/          # UID Generator, Email Service
│   └── .env            # Secrets (DB URI, Blockchain URL, Keys)
├── blockchain/         # Smart Contract Source
│   └── SeedGuard.sol
└── frontend/           # React Client
    ├── src/
    │   ├── components/ # Reusable UI (Navbar, Cards, Stats)
    │   └── pages/      # Dashboards (Admin, Manufacturer, Farmer)
```

---

## ⚙️ Setup & Installation

### Prerequisite
- Node.js & npm installed.
- Python 3.8+ installed.
- **Ganache** (GUI or CLI) running on `127.0.0.1:7545`.
- **MongoDB** running locally or via Atlas.

### 1. Blockchain Setup
1. Open Ganache and create a workspace.
2. Update `backend/.env` with the **RPC Server URL** (e.g., `http://127.0.0.1:7545`).
3. Run the deployment script:
   ```bash
   cd backend
   python deploy_contract.py
   ```
   *This will compile `SeedGuard.sol` and save the new address to your .env file.*

### 2. Backend Setup
1. Navigate to `backend/`.
2. Install dependencies:
   ```bash
   pip install flask flask-cors pymongo web3 pyjwt bcrypt python-dotenv
   ```
3. Configure `.env`:
   ```env
   MONGO_URI=mongodb://localhost:27017/seedguard
   MAIL_USERNAME=your-email@gmail.com
   MAIL_PASSWORD=your-app-password
   SECRET_KEY=supersecretkey
   BLOCKCHAIN_URL=http://127.0.0.1:7545
   ```
4. Start the server:
   ```bash
   python app.py
   ```

### 3. Frontend Setup
1. Navigate to `frontend/`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the application:
   ```bash
   npm start
   ```

---

## 📝 Usage Guide

1. **Register as Manufacturer:** Sign up -> Verify OTP -> Waiting for Approval.
2. **Login as Admin:** Approve the Manufacturer.
3. **Login as Manufacturer:** Create a "Wheat Seeds" Batch (Qty: 10).
4. **Login as Farmer:** Copy a UID from the Manufacturer's list and Verify it.
5. **Check Admin:** See the "Real-time Verification" appear in the Analytics Hub.

---

🚀 **Developed for Yash Gawali & Company**
