import random
import csv

statuses = ["SUCCESS", "FAILED"]

with open("transactions.csv", mode="w", newline="") as file:
    writer = csv.writer(file)
    writer.writerow(["transaction_id", "status", "amount"])

    for i in range(1000):
        txn_id = f"TXN{1000 + i}"
        status = random.choice(statuses)
        amount = random.randint(100, 5000)
        writer.writerow([txn_id, status, amount])

print("Dataset generated successfully!")