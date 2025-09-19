#!/usr/bin/env python3
"""
Test script for emotion detection
"""

import requests
import base64
import json
from PIL import Image
import numpy as np
import io

def create_test_image():
    """Create a simple test image"""
    # Create a simple 100x100 image with a face-like pattern
    img = Image.new('RGB', (100, 100), color='white')
    return img

def test_emotion_detection():
    """Test the emotion detection API"""
    print("🧪 Testing Emotion Detection API...")
    
    # Create test image
    test_img = create_test_image()
    
    # Convert to base64
    buffer = io.BytesIO()
    test_img.save(buffer, format='PNG')
    img_str = base64.b64encode(buffer.getvalue()).decode()
    img_data = f"data:image/png;base64,{img_str}"
    
    # Test API
    try:
        response = requests.post('http://localhost:5000/api/detect-emotion', 
                               json={'image': img_data},
                               timeout=10)
        
        if response.status_code == 200:
            result = response.json()
            print("✅ API Response:")
            print(json.dumps(result, indent=2))
            
            if result.get('success'):
                emotions = result.get('emotions', [])
                if emotions:
                    print(f"\n🎭 Detected Emotion: {emotions[0]['emotion']}")
                    print(f"📊 Confidence: {emotions[0]['confidence']:.2f}")
                else:
                    print("⚠️  No emotions detected")
            else:
                print(f"❌ Detection failed: {result.get('message')}")
        else:
            print(f"❌ API Error: {response.status_code}")
            print(response.text)
            
    except requests.exceptions.ConnectionError:
        print("❌ Connection Error: Make sure the Flask app is running on localhost:5000")
    except Exception as e:
        print(f"❌ Error: {e}")

def test_health_endpoint():
    """Test the health endpoint"""
    print("🏥 Testing Health Endpoint...")
    
    try:
        response = requests.get('http://localhost:5000/api/health', timeout=5)
        if response.status_code == 200:
            result = response.json()
            print("✅ Health Check:")
            print(json.dumps(result, indent=2))
        else:
            print(f"❌ Health Check Failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Health Check Error: {e}")

if __name__ == "__main__":
    print("🎭 ZenSync Emotion Detection Test")
    print("=" * 40)
    
    # Test health first
    test_health_endpoint()
    print()
    
    # Test emotion detection
    test_emotion_detection()
    
    print("\n🎯 Test completed!")
    print("💡 If you see 'No face detected', that's expected with a simple test image.")
    print("📷 Try uploading a real photo with a face for better results!")
