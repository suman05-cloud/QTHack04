# Antigravity AI/ML Platform

A full-stack AI/ML platform for dataset management, model training, and real-time inference.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Zustand, Recharts, Lucide Icons, Socket.io-client.
- **Backend**: Node.js, Express, Sequelize (PostgreSQL), Bull (Redis), Multer, Socket.io.
- **ML Worker**: Python, FastAPI, Celery, Scikit-learn, Pandas, Joblib.
- **Infrastructure**: Docker Compose (Postgres, Redis, MinIO).

## Project Structure
```text
aiml-platform/
├── client/          # React + Vite frontend
├── server/          # Node.js + Express backend
├── ml-worker/       # Python ML service
├── docker-compose.yml
├── .env.example
└── README.md
```

## Setup Instructions

### Pre-requisites
- Docker & Docker Compose
- Node.js ^18
- Python ^3.10

### 1. Infrastructure Setup
```bash
docker-compose up -d
```
This starts PostgreSQL, Redis, and MinIO.

### 2. Backend Setup
```bash
cd server
npm install
cp ../.env.example .env
npm run dev
```

### 3. ML Worker Setup (Optional if not using Docker)
```bash
cd ml-worker
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

### 4. Frontend Setup
```bash
cd client
npm install
npm run dev
```

## Features
- **Dataset Manager**: Upload CSV/JSON datasets to MinIO storage.
- **Model Registry**: Version and manage ML models with performance tracking.
- **Job Monitor**: Real-time training progress via WebSockets and Bull queue.
- **Model Playground**: Test models with raw inputs and see latency/confidence metrics.
- **API Keys**: Manage access for programmatic inference requests.
