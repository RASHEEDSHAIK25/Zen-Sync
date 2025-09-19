from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import base64
import io
from PIL import Image
import json
import os
from datetime import datetime
import random

app = Flask(__name__)
CORS(app)

# Simple emotion detection (simulation)
def detect_emotion_simple(image_data):
    """Simple emotion detection simulation"""
    try:
        # Decode base64 image
        image_bytes = base64.b64decode(image_data.split(',')[1])
        image = Image.open(io.BytesIO(image_bytes))
        
        # Simple simulation based on image properties
        width, height = image.size
        aspect_ratio = width / height
        
        # Simulate different emotions based on image characteristics
        emotions = [
            {'emotion': 'Happy', 'confidence': 0.85, 'emoji': '😊'},
            {'emotion': 'Sad', 'confidence': 0.78, 'emoji': '😢'},
            {'emotion': 'Angry', 'confidence': 0.82, 'emoji': '😠'},
            {'emotion': 'Surprise', 'confidence': 0.79, 'emoji': '😲'},
            {'emotion': 'Fear', 'confidence': 0.75, 'emoji': '😨'},
            {'emotion': 'Disgust', 'confidence': 0.73, 'emoji': '🤢'},
            {'emotion': 'Neutral', 'confidence': 0.88, 'emoji': '😐'}
        ]
        
        # Select emotion based on image properties (simulation)
        if aspect_ratio > 1.2:
            selected_emotion = emotions[0]  # Happy
        elif aspect_ratio < 0.8:
            selected_emotion = emotions[1]  # Sad
        else:
            selected_emotion = random.choice(emotions)
        
        return {
            'success': True,
            'emotions': [selected_emotion],
            'face_boxes': [{'x': 100, 'y': 100, 'width': 200, 'height': 200}],
            'detection_time': datetime.now().isoformat()
        }
        
    except Exception as e:
        return {
            'success': False,
            'message': f'Error processing image: {str(e)}',
            'emotions': []
        }

@app.route('/')
def serve_frontend():
    """Serve the main HTML file"""
    return send_from_directory('.', 'index.html')

@app.route('/<path:filename>')
def serve_static(filename):
    """Serve static files"""
    return send_from_directory('.', filename)

@app.route('/api/detect-emotion', methods=['POST'])
def detect_emotion():
    """API endpoint for emotion detection"""
    try:
        data = request.get_json()
        
        if 'image' not in data:
            return jsonify({
                'success': False,
                'message': 'No image data provided'
            }), 400
        
        # Process the image
        result = detect_emotion_simple(data['image'])
        
        return jsonify(result)
        
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Server error: {str(e)}'
        }), 500

@app.route('/api/detect-realtime', methods=['POST'])
def detect_realtime():
    """API endpoint for real-time emotion detection"""
    try:
        data = request.get_json()
        
        if 'image' not in data:
            return jsonify({
                'success': False,
                'message': 'No image data provided'
            }), 400
        
        # Process the image
        result = detect_emotion_simple(data['image'])
        
        # Add real-time specific data
        if result['success']:
            result['processing_time'] = '0.1s'
            result['real_time'] = True
        
        return jsonify(result)
        
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Real-time detection error: {str(e)}'
        }), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'service': 'ZenSync API (Simple Mode)',
        'timestamp': datetime.now().isoformat()
    })

if __name__ == '__main__':
    print("🚀 Starting ZenSync Simple Server...")
    print("📱 Frontend: http://localhost:5000")
    print("🔗 API Endpoints:")
    print("   - POST /api/detect-emotion")
    print("   - POST /api/detect-realtime")
    print("   - GET /api/health")
    print("🎭 Emotion Detection: Simulation Mode")
    print("=" * 50)
    
    app.run(debug=True, host='0.0.0.0', port=5000)
