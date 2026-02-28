import requests

def verify_with_merchant(transaction_id):
    try:
        url = f"http://127.0.0.1:5002/check_merchant/{transaction_id}"
        response = requests.get(url)
        return response.json()
    except:
        return {"error": "Merchant service unavailable"}