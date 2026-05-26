# SkillBytes - Developer Hiring Assessment (Quiz App)

A WhatsApp-style quiz application built with a modern tech stack (React, FastAPI, and MongoDB). The application features a drill-down selection flow (Exam → Subject → Chapter) and a real-time analytics dashboard tracking user engagement and performance.

## 🚀 Features

- **Drill-down Navigation**: Smooth flow from Exam selection to Chapter selection.
- **WhatsApp-style UI**: Clean, mobile-first design using custom CSS and WhatsApp green branding.
- **Quiz Engine**: 
  - Multiple-choice questions (MCQs) shown one-by-one.
  - No negative marking.
  - Tracks **shown timestamp**, **submitted timestamp**, and **response duration** for every question.
- **Analytics Dashboard**: 
  - **Daily Active Users (DAU)**: Unique daily logins.
  - **Questions Served**: Total questions presented to users.
  - **Questions Answered**: Total user submissions.
  - **Average Response Time**: Calculated based on the difference between shown and submitted timestamps.

## 🛠️ Tech Stack

- **Frontend**: React (Vite), Axios, CSS3
- **Backend**: FastAPI (Python), Uvicorn
- **Database**: MongoDB (Motor Async Driver)
- **Data Validation**: Pydantic

## 📂 Project Structure

```text
skill-bytes/
├── backend/
│   ├── app/
│   │   ├── api/v1/         # Endpoints (Exams, Quiz, Analytics)
│   │   ├── core/           # DB Connection & Config
│   │   ├── models/         # Pydantic Schemas
│   │   └── main.py         # Entry Point
│   ├── scripts/            # Dummy Data Seeding Script
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── components/     # Reusable UI
    │   ├── pages/          # Flow & Dashboard Pages
    │   ├── services/       # API Axios configuration
    │   └── App.jsx         # Main Router/Controller
    └── package.json
⚙️ Setup & Installation
1. Prerequisites
Python 3.10+
Node.js (v16+)
MongoDB (Running locally on mongodb://localhost:27017)
2. Backend Setup
code
Bash
cd backend
# Create Virtual Environment
python -m venv venv
# Activate (Windows)
.\venv\Scripts\activate
# Activate (Mac/Linux)
source venv/bin/activate

# Install Dependencies
pip install -r requirements.txt

# Seed Dummy Data (Exams, Subjects, Chapters, Questions)
python scripts/seed_data.py

# Start Backend Server
uvicorn app.main:app --reload
API will be available at: http://127.0.0.1:8000/docs
3. Frontend Setup
code
Bash
cd frontend
# Install Dependencies
npm install

# Start Development Server
npm run dev
App will be available at: http://localhost:5173
📊 Analytics Logic
The system records the exact microsecond a question is rendered in the user's browser. Upon submission, the duration is calculated as:
Duration = (Submitted_Timestamp - Shown_Timestamp)
This data is stored in the responses collection in MongoDB and aggregated by the /stats endpoint to provide the Average Response Time metric.
📝 Evaluation Requirements Met
✅ No Authentication (as requested)
✅ Multiple-choice only / Single correct answer
✅ Questions shown one-by-one
✅ Dummy data generator included
✅ Response duration tracking
✅ Minimal 4 Analytics metrics