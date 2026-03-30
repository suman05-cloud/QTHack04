import os
import json

def get_config(key, default=None):
    return os.getenv(key, default)

def parse_input(data):
    try:
        return json.loads(data)
    except:
        return data

def format_logs(message):
    import time
    return f"[{time.strftime('%Y-%m-%d %H:%M:%S')}] {message}"
