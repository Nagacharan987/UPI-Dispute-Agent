# 🚀 UPI Dispute Resolution Agent

An intelligent automated agent that verifies failed UPI transactions by cross-checking between bank servers and merchant systems, and triggers auto-refunds or status updates based on verification results.



---

## 🎯 Problem Statement

UPI transaction failures often create confusion:
- Money debited but not received by merchant
- Delayed refund processing
- Manual dispute handling
- Lack of transparency in failure point

This project builds an automated dispute resolution system to eliminate manual intervention and accelerate refunds.

---

## 🧠 Solution Overview

Our system acts as an intelligent dispute agent that:

1. Accepts dispute requests from users
2. Cross-verifies transaction status with:
   - 🏦 Mock Bank API
   - 🏪 Mock Merchant API
3. Identifies failure source
4. Automatically:
   - Approves refund
   - Marks transaction verified
   - Flags for manual review
5. Provides admin override controls
6. Displays analytics dashboard

---

## 🏗️ System Architecture

User (Frontend - React + Tailwind)
        ↓
Dispute Agent (Flask Backend)
        ↓
Mock Bank API (Port 5001)
Mock Merchant API (Port 5002)

---

## 🛠️ Tech Stack

### Frontend
- React (TypeScript)
- Tailwind CSS
- Lucide Icons
- Vite

### Backend
- Python
- Flask
- SQLite
- REST APIs

### Mock Services
- Bank Transaction Simulator
- Merchant Transaction Simulator

---

## ⚙️ Features

- ✅ Raise Dispute
- ✅ Auto Verification Engine
- ✅ Refund Automation
- ✅ Failure Detection (Bank vs Merchant)
- ✅ Admin Dashboard
- ✅ Status Tracking
- ✅ Analytics Dashboard
- ✅ Mock Distributed Architecture

---

## 🔄 Verification Logic

| Bank Status | Merchant Status | Final Decision |
|-------------|----------------|---------------|
| FAILED      | ANY            | REFUNDED      |
| SUCCESS     | FAILED         | REFUNDED      |
| SUCCESS     | SUCCESS        | VERIFIED      |
| Not Found   | ANY            | REJECTED      |

---

## 📊 Admin Capabilities

- View all disputes
- Approve refund
- Reject dispute
- Mark under review
- Monitor analytics

Admin Password (Demo):admin123
---

## 🌍 Real-World Relevance

India processes billions of UPI transactions monthly. Even a small failure percentage leads to:
- Customer trust issues
- Banking support overload
- Delayed refunds
- Operational inefficiency

This system demonstrates how automation can significantly reduce manual banking intervention and improve financial reliability.

---

## 🔐 Security Considerations

- API key authentication for backend routes
- Admin password protection
- Controlled status updates
- Input validation
- Modular architecture for secure service isolation

---

## 📡 API Endpoints

### Raise Dispute
POST /raise_dispute

### Verify Transaction
GET /verify/<transaction_id>

### Check Status
GET /check_status/<transaction_id>

### Admin Update
POST /admin_update/<transaction_id>

### Analytics
GET /analytics

---

## 🚀 Scalability & Future Scope

This prototype can be extended to:

- Integrate with real banking APIs
- Add machine learning-based fraud detection
- Deploy as cloud microservices
- Add real-time notifications
- Implement blockchain audit tracking

---

## 💡 Innovation Highlight

Unlike traditional manual dispute handling, this system introduces:

- Automated cross-system verification
- Decision-engine-based refund logic
- Distributed mock banking architecture
- Real-time analytics dashboard
- Admin override system

This demonstrates a scalable financial dispute automation model.
