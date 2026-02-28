import { useState } from "react";

export default function RaiseDispute() {
  const [form, setForm] = useState({
    txnId: "",
    amount: "",
    reason: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [fileName, setFileName] = useState("");

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFile = (e: any) => {
    if (e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    setShowConfirm(true);
  };

  const confirmSubmit = () => {
    setShowConfirm(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center p-4 sm:p-8">
      
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Raise UPI Dispute
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Transaction ID */}
          <div>
            <label className="block font-medium mb-1">Transaction ID</label>
            <input
              type="text"
              name="txnId"
              value={form.txnId}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
              placeholder="Enter Txn ID"
            />
          </div>

          {/* Amount */}
          <div>
            <label className="block font-medium mb-1">Amount</label>
            <input
              type="number"
              name="amount"
              value={form.amount}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
              placeholder="Enter amount"
            />
          </div>

          {/* Reason */}
          <div>
            <label className="block font-medium mb-1">Reason</label>
            <textarea
              name="reason"
              value={form.reason}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
              placeholder="Describe your issue"
            />
          </div>

          {/* File Upload */}
          {/* Upload Proof */}
<div>
  <label className="block font-semibold mb-2">
    Upload Proof (Screenshot)
  </label>

  <label className="flex items-center gap-4 border-2 border-dashed border-gray-300 rounded-xl p-4 cursor-pointer hover:border-blue-500 transition bg-gray-50">
    
    {/* Icon */}
    <span className="text-3xl">📎</span>

    {/* Text / File name */}
    <div>
      {fileName ? (
        <p className="font-medium text-gray-800">{fileName}</p>
      ) : (
        <>
          <p className="font-medium text-gray-700">
            Click to upload screenshot
          </p>
          <p className="text-sm text-gray-500">
            JPG / PNG up to 5MB
          </p>
        </>
      )}
    </div>

    {/* Hidden input */}
    <input
      type="file"
      onChange={handleFile}
      className="hidden"
    />
  </label>
</div>
          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Submit Dispute
          </button>

        </form>

        {/* Success Message */}
        {submitted && (
          <div className="mt-5 p-3 bg-green-100 text-green-700 rounded-lg text-center font-medium">
            ✅ Dispute submitted successfully!
          </div>
        )}

      </div>

      {/* Confirmation Dialog */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl shadow-lg w-80 text-center">

            <h3 className="text-lg font-semibold mb-3">
              Confirm Submission
            </h3>

            <p className="mb-5">
              Are you sure you want to submit this dispute?
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={confirmSubmit}
                className="bg-green-500 text-white px-4 py-2 rounded"
              >
                Yes
              </button>

              <button
                onClick={() => setShowConfirm(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}