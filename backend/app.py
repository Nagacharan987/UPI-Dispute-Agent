from flask import Flask, request, jsonify
import sqlite3
import requests

app = Flask(__name__)

API_KEY = "secure123"

# -----------------------------
# API SECURITY CHECK
# -----------------------------
def check_api_key(req):
    return req.headers.get("x-api-key") == API_KEY


# -----------------------------
# DATABASE INIT
# -----------------------------
def init_db():
    conn = sqlite3.connect("database.db")
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS disputes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            transaction_id TEXT,
            user TEXT,
            amount REAL,
            status TEXT
        )
    """)

    conn.commit()
    conn.close()


init_db()


# -----------------------------
# HOME
# -----------------------------
@app.route("/")
def home():
    return "UPI Dispute Backend Running"


# -----------------------------
# RAISE DISPUTE
# -----------------------------
@app.route("/raise_dispute", methods=["POST"])
def raise_dispute():
    if not check_api_key(request):
        return jsonify({"error": "Unauthorized"}), 401

    data = request.json
    txn_id = data.get("transaction_id")
    user = data.get("user", "User")
    amount = data.get("amount", 0)

    conn = sqlite3.connect("database.db")
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO disputes (transaction_id, user, amount, status) VALUES (?, ?, ?, ?)",
        (txn_id, user, amount, "UNDER_REVIEW")
    )

    conn.commit()
    conn.close()

    return jsonify({"message": "Dispute Raised"})


# -----------------------------
# VERIFY (Decision Engine)
# -----------------------------
@app.route("/verify/<txn_id>")
def verify(txn_id):
    if not check_api_key(request):
        return jsonify({"error": "Unauthorized"}), 401

    bank_res = requests.get(f"http://127.0.0.1:5001/check_transaction/{txn_id}")
    merchant_res = requests.get(f"http://127.0.0.1:5002/check_merchant/{txn_id}")

    bank_data = bank_res.json()
    merchant_data = merchant_res.json()

    bank_status = bank_data.get("status")
    merchant_status = merchant_data.get("status")

    # --- Improved Logic ---
    if bank_status == "FAILED":
        new_status = "REFUNDED"

    elif bank_status == "SUCCESS" and merchant_status == "FAILED":
        new_status = "REFUNDED"

    elif bank_status == "SUCCESS" and merchant_status == "SUCCESS":
        new_status = "VERIFIED"

    else:
        new_status = "REJECTED"

    conn = sqlite3.connect("database.db")
    cursor = conn.cursor()

    cursor.execute(
        "UPDATE disputes SET status=? WHERE transaction_id=?",
        (new_status, txn_id)
    )

    conn.commit()
    conn.close()

    return jsonify({"message": new_status})


# -----------------------------
# CHECK STATUS
# -----------------------------
@app.route("/check_status/<txn_id>")
def check_status(txn_id):
    if not check_api_key(request):
        return jsonify({"error": "Unauthorized"}), 401

    conn = sqlite3.connect("database.db")
    cursor = conn.cursor()

    cursor.execute(
        "SELECT status FROM disputes WHERE transaction_id=? ORDER BY id DESC LIMIT 1",
        (txn_id,)
    )

    result = cursor.fetchone()
    conn.close()

    if result:
        return jsonify({"status": result[0]})
    else:
        return jsonify({"status": "Not Found"})


# -----------------------------
# ANALYTICS
# -----------------------------
@app.route("/analytics")
def analytics():
    if not check_api_key(request):
        return jsonify({"error": "Unauthorized"}), 401

    conn = sqlite3.connect("database.db")
    cursor = conn.cursor()

    cursor.execute("SELECT COUNT(*) FROM disputes")
    total = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(*) FROM disputes WHERE status='REFUNDED'")
    refunded = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(*) FROM disputes WHERE status='VERIFIED'")
    verified = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(*) FROM disputes WHERE status='REJECTED'")
    rejected = cursor.fetchone()[0]

    conn.close()

    return jsonify({
        "total_disputes": total,
        "total_refunded": refunded,
        "total_verified": verified,
        "total_rejected": rejected
    })


# -----------------------------
# ADMIN UPDATE
# -----------------------------
@app.route("/admin_update/<txn_id>", methods=["POST"])
def admin_update(txn_id):
    if not check_api_key(request):
        return jsonify({"error": "Unauthorized"}), 401

    data = request.json
    new_status = data.get("status")

    conn = sqlite3.connect("database.db")
    cursor = conn.cursor()

    cursor.execute(
        "UPDATE disputes SET status=? WHERE transaction_id=?",
        (new_status, txn_id)
    )

    conn.commit()
    conn.close()

    return jsonify({"message": f"Updated to {new_status}"})


# -----------------------------
# ALL DISPUTES
# -----------------------------
@app.route("/all_disputes")
def all_disputes():
    if not check_api_key(request):
        return jsonify({"error": "Unauthorized"}), 401

    conn = sqlite3.connect("database.db")
    cursor = conn.cursor()

    cursor.execute("SELECT transaction_id, status FROM disputes ORDER BY id DESC")
    rows = cursor.fetchall()

    conn.close()

    disputes = [
        {"transaction_id": row[0], "status": row[1]}
        for row in rows
    ]

    return jsonify(disputes)


if __name__ == "__main__":
    app.run(port=5000, debug=True)