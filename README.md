# MediMind AI: An Intelligent Health Companion

> **Tagline:** Understand Your Health. Empower Your Decisions.

MediMind AI is an integrated healthcare decision-support companion combining **Medical Report OCR Extraction**, **Deep Learning-based Disease-Risk Assessment**, and a **Generative AI Health Assistant** powered by Google Gemini.

---

## ⚠️ Educational & Decision Support Disclaimer
This application is created for **educational, analytical, and decision-support purposes only**. It does **NOT** provide medical diagnoses, prescribe medications, or replace consultations with licensed healthcare professionals.

---

## 🚀 Key Capabilities & System Flow

```
User Uploads Medical Report / Inputs Data
                   ↓
   OCR Extraction & Parameter Structuring
                   ↓
        Structured Health Data
                   ↓
  Artificial Neural Network Risk Assessment
                   ↓
    Generative AI Contextual Explanation
                   ↓
       Health Insights & Follow-up Q&A
```

1. **Medical Report Analyzer (OCR)**: Extracts lab biomarkers (Glucose, HbA1c, Cholesterol, BP, Triglycerides, Hemoglobin) from PDFs or image scans.
2. **Artificial Neural Network (ANN)**: Evaluates cardiometabolic risk probability using trained multi-layer neural network models.
3. **Generative AI Assistant (Gemini)**: Provides plain-language explanations of medical reports and neural network outputs.

---

## 🛠️ Technology Stack

- **Frontend**: React (Vite), Tailwind CSS v4, React Router v6, Axios, Lucide Icons, Framer Motion.
- **Backend**: Python, FastAPI, Pydantic, Uvicorn, Python-Multipart.
- **Machine Learning / Deep Learning**: TensorFlow, Keras, Scikit-Learn, NumPy, Pandas.
- **OCR Engine**: EasyOCR abstraction layer (with PDF/Regex parser fallback).
- **Generative AI**: Google Gemini API (`google-genai` SDK) with safety system instructions & fallback.
- **Database**: MongoDB client (`pymongo`) with resilient In-Memory Store fallback.

---

## 📂 Repository Architecture

```
medimind-ai/
├── frontend/                  # React + Vite + Tailwind CSS Frontend
│   ├── src/
│   │   ├── components/        # Reusable UI components (Navbar, MetricCard, RiskCard, UploadZone, etc.)
│   │   ├── context/           # HealthContext global state provider
│   │   ├── layouts/           # MainLayout with persistent top bar & footer
│   │   ├── pages/             # Core Pages (Landing, Home, Report OCR, Risk ANN, Results, Chat, History, Profile)
│   │   ├── services/          # Axios API client bindings
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── backend/                   # FastAPI Backend
│   ├── app/
│   │   ├── api/               # API route handlers (/health, /reports, /prediction, /chat, /user)
│   │   ├── database/          # MongoDB client + In-Memory store fallback
│   │   ├── ml/                # Saved ANN model files & model loader
│   │   ├── schemas/           # Pydantic schemas
│   │   ├── services/          # OCR, Prediction, GenAI, and Report services
│   │   ├── config.py
│   │   └── main.py
├── ml/                        # Deep Learning & ML Training Pipeline
│   ├── datasets/              # Dataset placement guide
│   ├── preprocessing/         # Data preprocessing & feature scaling pipeline
│   ├── training/              # ANN Keras / MLP training script
│   └── evaluation/            # Confusion matrix & metric evaluation script
├── .env.example               # Environment variables template
├── .gitignore
└── README.md
```

---

## ⚡ Quick Start & Setup Instructions

### 1. Environment Setup
Copy `.env.example` to `.env` in the backend directory (or root):
```bash
cp .env.example .env
```
*(Optional: Add your `GEMINI_API_KEY` to enable live Google Gemini AI responses. If omitted, MediMind AI operates in resilient Development Fallback mode).*

### 2. Backend Server
Navigate to the root directory and start FastAPI with Uvicorn:
```bash
python -m uvicorn app.main:app --app-dir backend --reload --port 8000
```
Interactive Swagger API documentation will be available at: `http://127.0.0.1:8000/docs`

### 3. Frontend Application
Navigate to `frontend/`:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

### 4. Deep Learning Model Training & Evaluation
To train or re-evaluate the Artificial Neural Network model:
```bash
python ml/training/train_ann.py
python ml/evaluation/evaluate_model.py
```

---

## 🌐 API Overview

- `GET /api/health`: System diagnostics & service connection status.
- `POST /api/reports/analyze`: Upload report file (PDF/PNG/JPG) for OCR extraction.
- `GET /api/reports/sample`: Load instant sample blood report.
- `POST /api/prediction/predict`: Compute disease risk using trained ANN model.
- `POST /api/chat`: Send user question + health context to Gemini GenAI assistant.
- `GET /api/user/profile`: User settings & integration status.
