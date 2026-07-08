#!/usr/bin/env python3
"""
Example script to test the FastAPI backend.
Shows how to make predictions using the API.
"""

import requests
import json
import time

API_URL = "http://localhost:8000"

def test_health():
    """Test health endpoint"""
    print("🔍 Testing health endpoint...")
    response = requests.get(f"{API_URL}/health")
    print(f"Status: {response.status_code}")
    print(f"Response: {response.json()}\n")
    return response.status_code == 200

def test_prediction():
    """Test single prediction"""
    print("🔍 Testing prediction endpoint...")
    
    # Example: 80 features (adjust to your model)
    features = [
        0.5, 1.2, 0.8, 0.3, 1.5,  # 5 features
        2.1, 0.9, 1.3, 0.7, 1.1,  # 10
        0.4, 1.8, 0.6, 0.2, 0.9,  # 15
        1.4, 0.5, 1.1, 0.8, 0.3,  # 20
        1.9, 0.7, 1.2, 0.4, 1.6,  # 25
        0.8, 1.3, 0.5, 0.9, 0.2,  # 30
        1.7, 0.6, 1.0, 0.3, 1.4,  # 35
        0.9, 1.1, 0.7, 0.5, 0.8,  # 40
        # Add more features as needed for your model
    ]
    
    payload = {
        "features": features,
        "description": "Test traffic from port 443"
    }
    
    response = requests.post(
        f"{API_URL}/predict",
        json=payload,
        headers={"Content-Type": "application/json"}
    )
    
    print(f"Status: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}\n")
    return response.status_code == 200

def test_batch_prediction():
    """Test batch prediction"""
    print("🔍 Testing batch prediction endpoint...")
    
    requests_list = [
        {
            "features": [0.5, 1.2, 0.8, 0.3, 1.5] * 8,  # 40 features
            "description": "Flow 1"
        },
        {
            "features": [1.1, 0.9, 1.3, 0.7, 1.1] * 8,  # 40 features
            "description": "Flow 2"
        },
    ]
    
    response = requests.post(
        f"{API_URL}/batch-predict",
        json=requests_list,
        headers={"Content-Type": "application/json"}
    )
    
    print(f"Status: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}\n")
    return response.status_code == 200

def test_pcap_upload():
    """Test PCAP file upload (if file exists)"""
    print("🔍 Testing PCAP upload endpoint...")
    
    import os
    pcap_file = "sample.pcap"
    
    if not os.path.exists(pcap_file):
        print(f"ℹ️  {pcap_file} not found - skipping test\n")
        return True
    
    with open(pcap_file, "rb") as f:
        files = {"file": (pcap_file, f)}
        response = requests.post(
            f"{API_URL}/analyze-pcap",
            files=files
        )
    
    print(f"Status: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}\n")
    return response.status_code in [200, 206, 207]  # PCAP parsing may return different codes

def main():
    print("=" * 60)
    print("NetVision API Test Suite")
    print("=" * 60)
    print(f"Testing API at: {API_URL}\n")
    
    tests = [
        test_health,
        test_prediction,
        test_batch_prediction,
        test_pcap_upload,
    ]
    
    results = []
    for test in tests:
        try:
            result = test()
            results.append((test.__name__, result))
            time.sleep(0.5)  # Small delay between requests
        except Exception as e:
            print(f"❌ {test.__name__} failed: {str(e)}\n")
            results.append((test.__name__, False))
    
    print("=" * 60)
    print("Test Summary")
    print("=" * 60)
    for test_name, passed in results:
        status = "✅ PASS" if passed else "❌ FAIL"
        print(f"{status}: {test_name}")
    
    all_passed = all(result for _, result in results)
    print("=" * 60)
    print(f"Overall: {'✅ All tests passed!' if all_passed else '❌ Some tests failed'}")
    print("=" * 60)

if __name__ == "__main__":
    main()
