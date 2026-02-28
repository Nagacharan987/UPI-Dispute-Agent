from flask import Flask, jsonify
import csv

app = Flask(__name__)

# -----------------------------
# LOAD MERCHANT DATASET
# -----------------------------
merchant_transactions = {}

def load_merchant_dataset():
    global merchant_transactions

    with open("merchant_transactions.csv", mode="r") as file:
        reader = csv.DictReader(file)
        for row in reader:
            merchant_transactions[row["transaction_id"]] = {
                "merchant_status": row["merchant_status"]
            }

# Load data when server starts
load_merchant_dataset()


# -----------------------------
# ROUTES
# -----------------------------
@app.route("/")
def home():
    return "Mock Merchant API Running (Dataset Mode)"


@app.route("/check_merchant/<txn_id>")
def check_merchant(txn_id):
    transaction = merchant_transactions.get(txn_id)

    if transaction:
        return jsonify({
            "transaction_id": txn_id,
            "merchant_status": transaction["merchant_status"]
        })
    else:
        return jsonify({"error": "Transaction not found"}), 404


if __name__ == "__main__":
    app.run(port=5002, debug=True)