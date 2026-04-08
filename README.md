# PatentGen AI - Intelligent Patent Drafting System

PatentGen AI is a state-of-the-art platform designed to revolutionize the patent drafting process. By leveraging advanced AI, it helps innovators generate structured patent claims, analyze prior art, and assess patentability in minutes.

## 🚀 Key Features
- **AI-Powered Generation:** Instantly create structured patent claims and background text.
- **Prior-Art Analysis:** intelligent search simulation for related Intellectual Property.
- **One-Click Export:** Securely export drafts in USPTO-formatted DOCX.
- **Patentability Scoring:** Get instant feedback on your innovation's potential.

## 🔄 System Workflow

```mermaid
graph TD
    A[User Input: Innovation Details] --> B{AI Engine}
    B --> C[Claim Generation]
    B --> D[Background Research]
    B --> E[Prior Art Analysis]
    C --> F[Structured Draft]
    D --> F
    E --> G[Patentability Score]
    F --> H[User Review & Edit]
    G --> H
    H --> I[Export as DOCX]
```

## 🛠️ Tech Stack
- **Frontend:** React, Vite, Tailwind CSS (v4)
- **Backend:** FastAPI (Python)
- **Styling:** Modern CSS with glassmorphism and smooth gradients.

## 📦 Getting Started

### Prerequisites
- Node.js & npm
- Python 3.x

### Run the Application
From the root directory, run:
```bash
npm run dev
```
This will start both the frontend (Vite) and backend (FastAPI) concurrently.

- **Frontend:** http://localhost:5173/
- **Backend:** http://localhost:8000/
