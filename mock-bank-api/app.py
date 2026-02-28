from flask import Flask, jsonify
import csv

app = Flask(__name__)

mock_transactions = {}

# LOAD DATASET FROM CSV
with open("transactions.csv", newline="") as csvfile:
    reader = csv.DictReader(csvfile)
    for row in reader:
        mock_transactions[row["transaction_id"]] = {
            "status": row["status"],
            "amount": int(row["amount"])
        }

@app.route("/")
def home():
    return "Mock Bank API Running on Port 5001"

@app.route("/check_transaction/<txn_id>")
def check_transaction(txn_id):
    transaction = mock_transactions.get(txn_id)

    if transaction:
        return jsonify({
            "transaction_id": txn_id,
            "status": transaction["status"],
            "amount": transaction["amount"]
        })
    else:
        return jsonify({"error": "Transaction not found"}), 404


@app.route("/all_transactions")
def all_transactions():
    return jsonify(mock_transactions)


if __name__ == "__main__":
    app.run(port=5001, debug=True)