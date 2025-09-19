#!/usr/bin/env python3
"""
ZenSync ML Test Script
Tests the machine learning functionality without the web interface
"""

import cv2
import numpy as np
import mediapipe as mp
from PIL import Image
import base64
import io

def test_face_detection():
    """Test face detection functionality"""
    print("🧪 Testing Face Detection...")
    
    # Initialize MediaPipe
    mp_face_detection = mp.solutions.face_detection
    face_detection = mp_face_detection.FaceDetection(min_detection_confidence=0.5)
    
    # Create a test image (simple face-like pattern)
    test_image = np.ones((480, 640, 3), dtype=np.uint8) * 255
    
    # Draw a simple face
    cv2.circle(test_image, (320, 200), 80, (0, 0, 0), 2)  # Head
    cv2.circle(test_image, (300, 180), 10, (0, 0, 0), -1)  # Left eye
    cv2.circle(test_image, (340, 180), 10, (0, 0, 0), -1)  # Right eye
    cv2.ellipse(test_image, (320, 220), (20, 10), 0, 0, 180, (0, 0, 0), 2)  # Mouth
    
    # Convert to RGB
    test_image_rgb = cv2.cvtColor(test_image, cv2.COLOR_BGR2RGB)
    
    # Detect faces
    results = face_detection.process(test_image_rgb)
    
    if results.detections:
        print("✅ Face detection working!")
        print(f"   Detected {len(results.detections)} face(s)")
        for i, detection in enumerate(results.detections):
            bbox = detection.location_data.relative_bounding_box
            print(f"   Face {i+1}: Confidence = {detection.score[0]:.2f}")
    else:
        print("❌ No faces detected in test image")
    
    return len(results.detections) > 0

def test_emotion_detection():
    """Test emotion detection functionality"""
    print("\n🎭 Testing Emotion Detection...")
    
    # Initialize MediaPipe face mesh
    mp_face_mesh = mp.solutions.face_mesh
    face_mesh = mp_face_mesh.FaceMesh(
        static_image_mode=True,
        max_num_faces=1,
        refine_landmarks=True,
        min_detection_confidence=0.5,
        min_tracking_confidence=0.5
    )
    
    # Create a test image with a face
    test_image = np.ones((480, 640, 3), dtype=np.uint8) * 255
    
    # Draw a more detailed face
    cv2.circle(test_image, (320, 200), 80, (0, 0, 0), 2)  # Head
    cv2.circle(test_image, (300, 180), 10, (0, 0, 0), -1)  # Left eye
    cv2.circle(test_image, (340, 180), 10, (0, 0, 0), -1)  # Right eye
    cv2.ellipse(test_image, (320, 220), (20, 10), 0, 0, 180, (0, 0, 0), 2)  # Smile
    
    # Convert to RGB
    test_image_rgb = cv2.cvtColor(test_image, cv2.COLOR_BGR2RGB)
    
    # Process face mesh
    results = face_mesh.process(test_image_rgb)
    
    if results.multi_face_landmarks:
        print("✅ Face mesh detection working!")
        landmarks = results.multi_face_landmarks[0]
        print(f"   Detected {len(landmarks.landmark)} facial landmarks")
        
        # Simple emotion detection test
        emotion = detect_emotion_simple(landmarks.landmark)
        print(f"   Detected emotion: {emotion}")
        return True
    else:
        print("❌ No face landmarks detected")
        return False

def detect_emotion_simple(landmarks):
    """Simple emotion detection based on landmarks"""
    # Extract key points
    left_eye = landmarks[33]
    right_eye = landmarks[362]
    nose_tip = landmarks[1]
    mouth_left = landmarks[61]
    mouth_right = landmarks[291]
    mouth_center = landmarks[13]
    
    # Calculate ratios
    eye_distance = abs(right_eye.x - left_eye.x)
    mouth_width = abs(mouth_right.x - mouth_left.x)
    mouth_height = abs(mouth_center.y - mouth_left.y)
    
    mouth_ratio = mouth_height / mouth_width if mouth_width > 0 else 0
    
    # Simple classification
    if mouth_ratio > 0.3:
        return "Happy"
    elif mouth_ratio < 0.1:
        return "Sad"
    elif mouth_width > eye_distance * 0.8:
        return "Surprise"
    else:
        return "Neutral"

def test_api_endpoints():
    """Test API endpoints"""
    print("\n🔗 Testing API Endpoints...")
    
    try:
        import requests
        
        # Test health endpoint
        response = requests.get('http://localhost:5000/api/health', timeout=5)
        if response.status_code == 200:
            print("✅ Health endpoint working!")
            print(f"   Response: {response.json()}")
        else:
            print(f"❌ Health endpoint failed: {response.status_code}")
            
    except requests.exceptions.ConnectionError:
        print("❌ API server not running. Start with: python app.py")
    except ImportError:
        print("⚠️  requests library not installed. Install with: pip install requests")
    except Exception as e:
        print(f"❌ API test failed: {e}")

def main():
    """Run all tests"""
    print("🚀 ZenSync ML Test Suite")
    print("=" * 40)
    
    # Test face detection
    face_ok = test_face_detection()
    
    # Test emotion detection
    emotion_ok = test_emotion_detection()
    
    # Test API endpoints
    test_api_endpoints()
    
    print("\n📊 Test Results Summary:")
    print(f"   Face Detection: {'✅ PASS' if face_ok else '❌ FAIL'}")
    print(f"   Emotion Detection: {'✅ PASS' if emotion_ok else '❌ FAIL'}")
    
    if face_ok and emotion_ok:
        print("\n🎉 All ML tests passed! ZenSync is ready to use.")
    else:
        print("\n⚠️  Some tests failed. Check dependencies and try again.")
    
    print("\n💡 To start the full application:")
    print("   python app.py")
    print("   Then open: http://localhost:5000")

if __name__ == "__main__":
    main()
