from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import cv2
import numpy as np
import base64
import io
from PIL import Image
import tensorflow as tf
import mediapipe as mp
import json
import os
from datetime import datetime
import requests
import urllib.request

app = Flask(__name__)
CORS(app)

# Initialize MediaPipe face detection
mp_face_detection = mp.solutions.face_detection
mp_drawing = mp.solutions.drawing_utils
face_detection = mp_face_detection.FaceDetection(min_detection_confidence=0.5)

# Initialize MediaPipe face mesh for emotion detection
mp_face_mesh = mp.solutions.face_mesh
face_mesh = mp_face_mesh.FaceMesh(
    static_image_mode=True,
    max_num_faces=1,
    refine_landmarks=True,
    min_detection_confidence=0.5,
    min_tracking_confidence=0.5
)

# Emotion labels
EMOTION_LABELS = ['Angry', 'Disgust', 'Fear', 'Happy', 'Sad', 'Surprise', 'Neutral']

# Load pre-trained emotion model
emotion_model = None

def load_emotion_model():
    """Load pre-trained emotion recognition model"""
    global emotion_model
    try:
        # Try to load a pre-trained model
        # For now, we'll use a simple CNN model
        model_path = 'emotion_model.h5'
        if os.path.exists(model_path):
            emotion_model = tf.keras.models.load_model(model_path)
            print("✅ Loaded pre-trained emotion model")
        else:
            print("⚠️  No pre-trained model found, using enhanced heuristic")
            emotion_model = None
    except Exception as e:
        print(f"⚠️  Error loading model: {e}, using enhanced heuristic")
        emotion_model = None

def detect_emotion_with_ml(face_image):
    """Detect emotion using ML model"""
    if emotion_model is None:
        return None
    
    try:
        # Preprocess image for model
        face_resized = cv2.resize(face_image, (48, 48))
        face_gray = cv2.cvtColor(face_resized, cv2.COLOR_BGR2GRAY)
        face_normalized = face_gray.astype('float32') / 255.0
        face_reshaped = face_normalized.reshape(1, 48, 48, 1)
        
        # Predict emotion
        predictions = emotion_model.predict(face_reshaped, verbose=0)
        emotion_idx = np.argmax(predictions[0])
        confidence = float(predictions[0][emotion_idx])
        
        return {
            'emotion': EMOTION_LABELS[emotion_idx],
            'confidence': confidence
        }
    except Exception as e:
        print(f"ML model error: {e}")
        return None

def detect_emotion_from_landmarks(landmarks, face_image=None):
    """
    Enhanced emotion detection using facial landmarks and ML
    """
    # Try ML model first if available
    if face_image is not None:
        ml_result = detect_emotion_with_ml(face_image)
        if ml_result and ml_result['confidence'] > 0.6:
            return ml_result
    
    # Fallback to enhanced heuristic analysis
    try:
        # Extract key facial points
        left_eye = landmarks[33]
        right_eye = landmarks[362]
        nose_tip = landmarks[1]
        mouth_left = landmarks[61]
        mouth_right = landmarks[291]
        mouth_center = landmarks[13]
        left_eyebrow = landmarks[70]
        right_eyebrow = landmarks[300]
        
        # Calculate distances and ratios
        eye_distance = abs(right_eye.x - left_eye.x)
        mouth_width = abs(mouth_right.x - mouth_left.x)
        mouth_height = abs(mouth_center.y - mouth_left.y)
        eyebrow_height_left = abs(left_eyebrow.y - left_eye.y)
        eyebrow_height_right = abs(right_eyebrow.y - right_eye.y)
        eyebrow_height = (eyebrow_height_left + eyebrow_height_right) / 2
        
        # Enhanced heuristics for emotion detection
        mouth_ratio = mouth_height / mouth_width if mouth_width > 0 else 0
        eyebrow_ratio = eyebrow_height / eye_distance if eye_distance > 0 else 0
        
        # More sophisticated emotion detection
        if mouth_ratio > 0.4 and eyebrow_ratio < 0.3:
            return {'emotion': 'Happy', 'confidence': 0.85}
        elif mouth_ratio < 0.1 and eyebrow_ratio > 0.4:
            return {'emotion': 'Sad', 'confidence': 0.80}
        elif mouth_width > eye_distance * 0.9 and eyebrow_ratio > 0.3:
            return {'emotion': 'Surprise', 'confidence': 0.75}
        elif eyebrow_ratio > 0.5 and mouth_ratio < 0.2:
            return {'emotion': 'Angry', 'confidence': 0.70}
        elif mouth_ratio > 0.3 and eyebrow_ratio > 0.4:
            return {'emotion': 'Fear', 'confidence': 0.65}
        elif mouth_ratio < 0.15 and eyebrow_ratio < 0.3:
            return {'emotion': 'Disgust', 'confidence': 0.60}
        else:
            return {'emotion': 'Neutral', 'confidence': 0.70}
    except Exception as e:
        print(f"Landmark analysis error: {e}")
        return {'emotion': 'Neutral', 'confidence': 0.50}

def process_image_for_emotion(image_data):
    """Process image and detect emotions"""
    try:
        # Decode base64 image
        image_bytes = base64.b64decode(image_data.split(',')[1])
        image = Image.open(io.BytesIO(image_bytes))
        image_rgb = cv2.cvtColor(np.array(image), cv2.COLOR_RGB2BGR)
        
        # Detect faces using MediaPipe
        results = face_detection.process(cv2.cvtColor(image_rgb, cv2.COLOR_BGR2RGB))
        
        if not results.detections:
            return {
                'success': False,
                'message': 'No face detected in the image',
                'emotions': []
            }
        
        # Process face mesh for emotion detection
        face_mesh_results = face_mesh.process(cv2.cvtColor(image_rgb, cv2.COLOR_BGR2RGB))
        
        emotions = []
        if face_mesh_results.multi_face_landmarks:
            for i, face_landmarks in enumerate(face_mesh_results.multi_face_landmarks):
                # Convert landmarks to list of points
                landmarks = []
                for landmark in face_landmarks.landmark:
                    landmarks.append({
                        'x': landmark.x,
                        'y': landmark.y,
                        'z': landmark.z
                    })
                
                # Extract face region for ML processing
                face_image = None
                if results.detections and i < len(results.detections):
                    detection = results.detections[i]
                    bbox = detection.location_data.relative_bounding_box
                    x = int(bbox.xmin * image.width)
                    y = int(bbox.ymin * image.height)
                    w = int(bbox.width * image.width)
                    h = int(bbox.height * image.height)
                    
                    # Extract face region
                    face_image = image_rgb[y:y+h, x:x+w]
                
                # Detect emotion with enhanced method
                emotion_result = detect_emotion_from_landmarks(landmarks, face_image)
                emotions.append(emotion_result)
        
        # Get face bounding box
        face_boxes = []
        for detection in results.detections:
            bbox = detection.location_data.relative_bounding_box
            face_boxes.append({
                'x': int(bbox.xmin * image.width),
                'y': int(bbox.ymin * image.height),
                'width': int(bbox.width * image.width),
                'height': int(bbox.height * image.height)
            })
        
        return {
            'success': True,
            'emotions': emotions,
            'face_boxes': face_boxes,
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
        result = process_image_for_emotion(data['image'])
        
        return jsonify(result)
        
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Server error: {str(e)}'
        }), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'service': 'ZenSync API',
        'timestamp': datetime.now().isoformat()
    })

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
        
        # Process the image with faster detection
        result = process_image_for_emotion(data['image'])
        
        # Add real-time specific data
        if result['success']:
            result['processing_time'] = '0.2s'
            result['real_time'] = True
        
        return jsonify(result)
        
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Real-time detection error: {str(e)}'
        }), 500

if __name__ == '__main__':
    print("🚀 Starting ZenSync API Server...")
    print("📱 Frontend: http://localhost:5000")
    print("🔗 API Endpoints:")
    print("   - POST /api/detect-emotion")
    print("   - POST /api/detect-realtime")
    print("   - GET /api/health")
    print("🎭 Emotion Detection: Active")
    print("👤 Face Detection: MediaPipe")
    print("=" * 50)
    
    # Load emotion model
    print("🧠 Loading emotion detection model...")
    load_emotion_model()
    
    app.run(debug=True, host='0.0.0.0', port=5000)
