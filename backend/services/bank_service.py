import requests

def verify_with_bank(transaction_id):
    try:
        url = f"http://127.0.0.1:5001/check_transaction/{transaction_id}"
        response = requests.get(url)
        return response.json()
    except:
        return {"error": "Bank service unavailable"}