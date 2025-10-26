#!/usr/bin/env python3
"""
Test script to verify API and Frontend are running
"""
import requests
import time
import json
from pathlib import Path

API_URL = "http://localhost:8000"
FRONTEND_URL = "http://localhost:3000"

def test_api_health():
    """Test if API is running"""
    try:
        response = requests.get(f"{API_URL}/health", timeout=5)
        if response.status_code == 200:
            print("✅ API is running!")
            print(f"Response: {response.json()}")
            return True
        else:
            print(f"❌ API returned status {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Cannot connect to API. Is it running on port 8000?")
        return False
    except Exception as e:
        print(f"❌ Error testing API: {e}")
        return False

def test_frontend():
    """Test if frontend is running"""
    try:
        response = requests.get(FRONTEND_URL, timeout=5)
        if response.status_code == 200:
            print("✅ Frontend is running!")
            return True
        else:
            print(f"❌ Frontend returned status {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Cannot connect to Frontend. Is it running on port 3000?")
        return False
    except Exception as e:
        print(f"❌ Error testing frontend: {e}")
        return False

def test_api_endpoints():
    """Test API endpoints"""
    print("\n📋 Testing API Endpoints...")
    
    # Test /docs
    try:
        response = requests.get(f"{API_URL}/docs", timeout=5)
        if response.status_code == 200:
            print("✅ GET /docs - Working")
        else:
            print(f"⚠️ GET /docs - Status {response.status_code}")
    except Exception as e:
        print(f"❌ GET /docs - Error: {e}")
    
    # Test OpenAPI schema
    try:
        response = requests.get(f"{API_URL}/openapi.json", timeout=5)
        if response.status_code == 200:
            schema = response.json()
            endpoints = list(schema.get("paths", {}).keys())
            print(f"✅ Found {len(endpoints)} API endpoints:")
            for endpoint in endpoints:
                methods = list(schema["paths"][endpoint].keys())
                print(f"   - {', '.join(methods).upper():10s} {endpoint}")
        else:
            print(f"⚠️ GET /openapi.json - Status {response.status_code}")
    except Exception as e:
        print(f"❌ GET /openapi.json - Error: {e}")

def main():
    print("=" * 60)
    print("🧪 Testing Curling Game Analysis Platform")
    print("=" * 60)
    
    print("\n1️⃣ Testing API...")
    api_ok = test_api_health()
    
    if api_ok:
        test_api_endpoints()
    
    print("\n2️⃣ Testing Frontend...")
    frontend_ok = test_frontend()
    
    print("\n" + "=" * 60)
    print("📊 Summary")
    print("=" * 60)
    print(f"API:      {'✅ Running' if api_ok else '❌ Not Running'}")
    print(f"Frontend: {'✅ Running' if frontend_ok else '❌ Not Running'}")
    print("=" * 60)
    
    if api_ok and frontend_ok:
        print("\n🎉 Everything is working! You can now:")
        print(f"   - Access Frontend: {FRONTEND_URL}")
        print(f"   - Access API Docs: {API_URL}/docs")
        print(f"   - Test API endpoints via curl or Postman")
    else:
        print("\n⚠️  Some services are not running.")
        print("\nTo start the services:")
        print("1. API: cd API/curling_vision_api && python -m uvicorn app:app --reload --host 0.0.0.0 --port 8000")
        print("2. Frontend: npm run dev")

if __name__ == "__main__":
    main()
