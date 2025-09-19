# 🎭 ZenSync - Student Mental Wellness Platform

A full-stack web application using AI to detect and analyze human facial expressions, predict stress levels, and support student mental wellness.

## ✨ Features

- **Real-time Emotion & Stress Detection** – AI-powered analysis using MediaPipe and ML models
- **User Profiles** – Add multiple users and track individual stress levels
- **Activity Logs** – View history of stress detection for all users
- **Multiple Input Methods** – Upload images or use live camera feed
- **Beautiful UI/UX** – Modern, responsive design with ZenSync branding
- **Student Analytics** – Visualize stress and emotion trends with graphs
- **Brainwave Therapy** – Personalized audio for focus, relaxation, and sleep

## 🚀 Quick Start

### Option 1: Windows (Recommended)
1. Double-click `run_server.bat`
2. Wait for dependencies to install
3. Open http://localhost:5000 in your browser

### Option 2: Manual Setup
1. Install Python 3.8+ and pip
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the server:
   ```bash
   python app.py
   ```
4. Open http://localhost:5000 in your browser

## 🛠️ Technology Stack

### Frontend
- **HTML5** – Semantic markup
- **CSS3** – Modern styling with gradients and animations
- **JavaScript (ES6+)** – Interactive functionality
- **MediaPipe** – Real-time face detection

### Backend
- **Flask** – Python web server
- **TensorFlow / ML Models** – Emotion and stress prediction

## 📦 Folder Structure

- `app.py` – Main backend server
- `index.html` – Main web page
- `script.js` – Frontend logic
- `styles.css` – Styling
- `emotion_model.h5` – ML model for emotion detection
- `zensync.jpeg` – Logo image
- `README.md` – Project documentation

## 👥 Contributing

Pull requests and suggestions are welcome!

## 📄 License

MIT License
