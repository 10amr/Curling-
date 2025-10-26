#!/usr/bin/env python3
"""
Start script for Curling Vision API
This ensures we start the server from the correct directory
"""
import os
import subprocess
import sys

# Get the directory of this script
script_dir = os.path.dirname(os.path.abspath(__file__))
api_dir = os.path.join(script_dir, 'API', 'curling_vision_api')

# Change to the API directory
os.chdir(api_dir)

print(f"Starting Curling Vision API from: {api_dir}")
print("-" * 50)

# Start the uvicorn server
try:
    subprocess.run([
        sys.executable, '-m', 'uvicorn',
        'app:app',
        '--reload',
        '--host', '0.0.0.0',
        '--port', '8000'
    ])
except KeyboardInterrupt:
    print("\nShutting down server...")
