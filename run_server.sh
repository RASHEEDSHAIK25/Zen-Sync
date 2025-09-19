#!/bin/bash
echo "========================================"
echo "   ZenSync Expression Detection API"
echo "========================================"
echo ""
echo "Installing dependencies..."
pip install -r requirements.txt
echo ""
echo "Starting ZenSync Server..."
echo "Frontend: http://localhost:5000"
echo "API: http://localhost:5000/api"
echo ""
echo "Press Ctrl+C to stop the server"
echo "========================================"
python app.py
