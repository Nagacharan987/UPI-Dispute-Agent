import { useState } from "react";

export default function AdminDashboard() {
  const [disputes, setDisputes] = useState([
    { id: "TXN001", user: "Kalyan", amount: 5000, status: "Pending" },
    { id: "TXN002", user: "uma", amount: 300, status: "Pending" },
    { id: "TXN003", user: "uday", amount: 1200, status: "Pending" },
  ]);

  const updateStatus = (id: string, newStatus: string) => {
    setDisputes((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: newStatus } : d))
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      <table className="w-full bg-white shadow rounded overflow-hidden">
        <thead>
          <tr className="bg-blue-600 text-white">
            <th className="p-3">Txn ID</th>
            <th>User</th>
            <th>Amount</th>
            <th>Priority</th> {/* ⭐ NEW */}
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {disputes.map((item) => (
            <tr key={item.id} className="text-center border-t">
              <td className="p-3">{item.id}</td>
              <td>{item.user}</td>
              <td>₹{item.amount}</td>

              {/* ⭐ PRIORITY LOGIC */}
              <td>
                {item.amount > 3000 ? (
                  <span className="text-red-600 font-bold">High</span>
                ) : item.amount > 1000 ? (
                  <span className="text-yellow-600 font-bold">Medium</span>
                ) : (
                  <span className="text-green-600 font-bold">Low</span>
                )}
              </td>

              <td className="font-semibold">{item.status}</td>

              <td className="space-x-2">
                <button
                  onClick={() => updateStatus(item.id, "Resolved")}
                  className="bg-green-500 text-white px-3 py-1 rounded"
                >
                  Approve
                </button>

                <button
                  onClick={() => updateStatus(item.id, "Rejected")}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Reject
                </button>

                <button
                  onClick={() => updateStatus(item.id, "Refund Initiated")}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Refund
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}