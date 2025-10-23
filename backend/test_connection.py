# test_connection.py - Test if backend is accessible

import requests
import json

def test_backend():
    base_url = "http://localhost:8000"
    
    print("Testing backend connection...")
    
    try:
        # Test 1: Basic connectivity
        response = requests.get(f"{base_url}/")
        print(f"✅ Backend is running: {response.status_code}")
        print(f"Response: {response.json()}")
        
        # Test 2: Try translation endpoint
        test_data = {
            "youtube_url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            "target_lang": "es"
        }
        
        response = requests.post(f"{base_url}/api/translate-youtube", json=test_data)
        print(f"✅ Translation endpoint: {response.status_code}")
        
        if response.status_code == 200:
            job_data = response.json()
            print(f"Job ID: {job_data.get('jobid')}")
            
            # Test 3: Check job status
            if job_data.get('jobid'):
                status_response = requests.get(f"{base_url}/api/status/{job_data['jobid']}")
                print(f"✅ Status endpoint: {status_response.status_code}")
                print(f"Status: {status_response.json()}")
        
    except requests.exceptions.ConnectionError:
        print("❌ Cannot connect to backend. Make sure it's running on port 8000.")
    except Exception as e:
        print(f"❌ Error: {e}")

if __name__ == "__main__":
    test_backend()