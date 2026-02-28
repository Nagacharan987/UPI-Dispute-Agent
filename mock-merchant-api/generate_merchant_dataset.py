import random
import csv

statuses = ["SUCCESS", "FAILED"]

with open("merchant_transactions.csv", mode="w", newline="") as file:
    writer = csv.writer(file)
    writer.writerow(["transaction_id", "merchant_status"])

    for i in range(1000):
        txn_id = f"TXN{1000 + i}"

        # 70% chance to match bank, 30% mismatch
        if random.random() < 0.7:
            status = "SUCCESS"
        else:
            status = "FAILED"

        writer.writerow([txn_id, status])

print("Merchant dataset generated successfully!")