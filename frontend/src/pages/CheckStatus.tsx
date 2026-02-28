import { useState } from "react";

export default function CheckStatus() {
  const [txnId, setTxnId] = useState("");
  const [status, setStatus] = useState("");

  const handleCheck = () => {
    // Mock data (later connect backend)
    if (txnId === "TXN001") setStatus("Refund Initiated");
    else if (txnId === "TXN002") setStatus("Pending");
    else if (txnId === "TXN003") setStatus("Resolved");
    else setStatus("Transaction not found");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Check Dispute Status
        </h2>

        <input
          type="text"
          value={txnId}
          onChange={(e) => setTxnId(e.target.value)}
          placeholder="Enter Transaction ID"
          className="w-full border rounded p-2 mb-4"
        />

        <button
          onClick={handleCheck}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Check Status
        </button>

        {status && (
          <div className="mt-6 p-4 bg-gray-50 rounded text-center">
            <p className="font-semibold">Status:</p>
            <p className="text-lg">{status}</p>
          </div>
        )}

      </div>
    </div>
  );
}