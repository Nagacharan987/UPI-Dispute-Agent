import { useState } from "react";
import { Shield, Zap, Search, RefreshCw, Send, CheckCircle, AlertCircle, Lock, XCircle, Eye, BarChart3, TrendingUp, Clock } from "lucide-react";

// ==================== TYPES & DATA ====================
interface Dispute {
  transaction_id: string;
  user: string;
  amount: number;
  status: "PENDING" | "VERIFIED" | "REFUNDED" | "REJECTED" | "UNDER_REVIEW";
  problem?: string;
  created_at: string;
}

const INITIAL_DISPUTES: Dispute[] = [
  { transaction_id: "TXN001", user: "Rahul", amount: 1200, status: "VERIFIED", problem: "Payment deducted but not received", created_at: "2026-02-25T10:30:00Z" },
  { transaction_id: "TXN002", user: "Priya", amount: 500, status: "REFUNDED", problem: "Double charged", created_at: "2026-02-24T14:20:00Z" },
  { transaction_id: "TXN003", user: "Amit", amount: 3000, status: "REJECTED", problem: "Fraud attempt", created_at: "2026-02-23T09:15:00Z" },
  { transaction_id: "TXN004", user: "Sneha", amount: 750, status: "PENDING", problem: "Transaction failed", created_at: "2026-02-26T16:45:00Z" },
  { transaction_id: "TXN005", user: "Vikram", amount: 2100, status: "UNDER_REVIEW", problem: "Merchant not credited", created_at: "2026-02-26T11:00:00Z" },
];

const statusColor: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-700",
  VERIFIED: "bg-blue-100 text-blue-700",
  REFUNDED: "bg-green-100 text-green-700",
  REJECTED: "bg-red-100 text-red-700",
  UNDER_REVIEW: "bg-purple-100 text-purple-700",
};

// ==================== HOME PAGE ====================
const HomePage = () => {
  const features = [
    { icon: Zap, title: "Automated Dispute Engine", desc: "Cross-verifies bank & merchant records instantly with AI-powered analysis." },
    { icon: Search, title: "Fraud & Failure Detection", desc: "Identifies failure points and determines refund eligibility automatically." },
    { icon: Shield, title: "Secure Verification", desc: "End-to-end encrypted verification between user bank and merchant bank." },
    { icon: RefreshCw, title: "Auto-Refund Processing", desc: "Triggers instant refunds once verification is complete." },
  ];

  return (
    <div className="space-y-12">
      <section className="bg-gradient-to-br from-gray-900 to-blue-900 rounded-2xl p-12 text-white text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
          Intelligent Automated<br />Payment Verification
        </h1>
        <p className="text-lg opacity-80 max-w-2xl mx-auto">
          Automates verification of failed UPI transactions by cross-checking between user bank and merchant bank. Reduces manual intervention and triggers auto-refunds.
        </p>
      </section>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f) => (
          <div key={f.title} className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition-shadow duration-300">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <f.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
            <p className="text-gray-500 text-sm">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// ==================== TRANSACTIONS PAGE ====================
const TransactionsPage = ({ disputes, onAddDispute, onUpdateStatus }: {
  disputes: Dispute[];
  onAddDispute: (d: Dispute) => void;
  onUpdateStatus: (id: string, status: Dispute["status"]) => void;
}) => {
  const [txnId, setTxnId] = useState("");
  const [problem, setProblem] = useState("");
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [checkedDispute, setCheckedDispute] = useState<Dispute | null>(null);

  const raiseDispute = () => {
    if (!txnId.trim()) return setMessage({ text: "Please enter a Transaction ID", type: "error" });
    const existing = disputes.find(d => d.transaction_id === txnId);
    if (existing) return setMessage({ text: "Dispute already exists for this transaction", type: "error" });
    const newDispute: Dispute = {
      transaction_id: txnId, user: "DemoUser", amount: Math.floor(Math.random() * 5000) + 100,
      status: "PENDING", problem: problem || "Transaction failed", created_at: new Date().toISOString(),
    };
    onAddDispute(newDispute);
    setMessage({ text: "✅ Dispute Raised Successfully!", type: "success" });
    setCheckedDispute(newDispute);
  };

  const autoVerify = () => {
    if (!txnId.trim()) return setMessage({ text: "Please enter a Transaction ID", type: "error" });
    const existing = disputes.find(d => d.transaction_id === txnId);
    if (existing) {
      onUpdateStatus(txnId, "VERIFIED");
      setMessage({ text: "✅ Dispute Auto-Verified!", type: "success" });
      setCheckedDispute({ ...existing, status: "VERIFIED" });
    } else {
      const newDispute: Dispute = {
        transaction_id: txnId, user: "DemoUser", amount: Math.floor(Math.random() * 5000) + 100,
        status: "VERIFIED", problem: problem || "Transaction failed", created_at: new Date().toISOString(),
      };
      onAddDispute(newDispute);
      setMessage({ text: "✅ Dispute Raised & Auto-Verified!", type: "success" });
      setCheckedDispute(newDispute);
    }
  };

  const checkStatus = () => {
    if (!txnId.trim()) return setMessage({ text: "Please enter a Transaction ID", type: "error" });
    const found = disputes.find(d => d.transaction_id === txnId);
    if (found) { setCheckedDispute(found); setMessage(null); }
    else { setCheckedDispute(null); setMessage({ text: "No dispute found for this Transaction ID", type: "error" }); }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl p-8 shadow">
        <h2 className="text-2xl font-bold mb-6">Transaction Dispute & Automation</h2>
        <input placeholder="Transaction ID (e.g. TXN006)" value={txnId} onChange={(e) => setTxnId(e.target.value)}
          className="w-full bg-gray-100 border border-gray-200 rounded-lg p-3 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400 transition" />
        <input placeholder="Describe the problem (optional)" value={problem} onChange={(e) => setProblem(e.target.value)}
          className="w-full bg-gray-100 border border-gray-200 rounded-lg p-3 mb-5 focus:outline-none focus:ring-2 focus:ring-blue-400 transition" />
        <div className="flex gap-3 mb-5">
          <button onClick={raiseDispute} className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium p-3 rounded-lg hover:opacity-90 transition flex items-center justify-center gap-2">
            <Send className="w-4 h-4" /> Raise Dispute
          </button>
          <button onClick={autoVerify} className="flex-1 bg-purple-600 text-white font-medium p-3 rounded-lg hover:opacity-90 transition flex items-center justify-center gap-2">
            <CheckCircle className="w-4 h-4" /> Auto Verify
          </button>
          <button onClick={checkStatus} className="flex-1 bg-gray-800 text-white font-medium p-3 rounded-lg hover:opacity-90 transition flex items-center justify-center gap-2">
            <Search className="w-4 h-4" /> Check Status
          </button>
        </div>
        {message && (
          <div className={`flex items-center gap-2 p-3 rounded-lg mb-4 ${message.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
            {message.type === "success" ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
            {message.text}
          </div>
        )}
        {checkedDispute && (
          <div className="bg-gray-100 rounded-xl p-5 space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-lg">{checkedDispute.transaction_id}</span>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor[checkedDispute.status]}`}>{checkedDispute.status}</span>
            </div>
            <p className="text-gray-500 text-sm">User: {checkedDispute.user} • ₹{checkedDispute.amount}</p>
            {checkedDispute.problem && <p className="text-gray-500 text-sm">Issue: {checkedDispute.problem}</p>}
          </div>
        )}
      </div>
    </div>
  );
};

// ==================== ANALYTICS PAGE ====================
const AnalyticsPage = ({ disputes }: { disputes: Dispute[] }) => {
  const total = disputes.length;
  const refunded = disputes.filter(d => d.status === "REFUNDED").length;
  const rejected = disputes.filter(d => d.status === "REJECTED").length;
  const pending = disputes.filter(d => d.status === "PENDING" || d.status === "UNDER_REVIEW").length;

  const cards = [
    { label: "Total Disputes", value: total, icon: BarChart3, bg: "bg-gradient-to-br from-blue-600 to-purple-600 text-white" },
    { label: "Refunded", value: refunded, icon: TrendingUp, bg: "bg-gradient-to-br from-green-500 to-emerald-500 text-white" },
    { label: "Rejected", value: rejected, icon: XCircle, bg: "bg-gradient-to-br from-red-500 to-orange-500 text-white" },
    { label: "Pending / Review", value: pending, icon: Clock, bg: "bg-gradient-to-br from-amber-400 to-yellow-500 text-white" },
  ];

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">Analytics Dashboard</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map(c => (
          <div key={c.label} className={`${c.bg} rounded-2xl p-6 shadow`}>
            <c.icon className="w-8 h-8 mb-3 opacity-80" />
            <p className="text-3xl font-bold">{c.value}</p>
            <p className="text-sm opacity-80 mt-1">{c.label}</p>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-2xl p-6 shadow">
        <h3 className="font-semibold text-lg mb-4">All Transactions</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-gray-500">
                <th className="text-left p-3 font-medium">Transaction ID</th>
                <th className="text-left p-3 font-medium">User</th>
                <th className="text-left p-3 font-medium">Amount</th>
                <th className="text-left p-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {disputes.map(d => (
                <tr key={d.transaction_id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-3 font-mono font-medium">{d.transaction_id}</td>
                  <td className="p-3">{d.user}</td>
                  <td className="p-3">₹{d.amount}</td>
                  <td className="p-3"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColor[d.status]}`}>{d.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ==================== ADMIN PAGE ====================
const AdminPage = ({ disputes, onUpdateStatus }: { disputes: Dispute[]; onUpdateStatus: (id: string, status: Dispute["status"]) => void }) => {
  const [password, setPassword] = useState("");
  const [authorized, setAuthorized] = useState(false);

  const login = () => { if (password === "admin123") setAuthorized(true); else alert("Wrong Password"); };

  if (!authorized) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-2xl p-8 shadow text-center">
        <div className="bg-gradient-to-br from-gray-900 to-blue-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
          <Lock className="w-8 h-8 text-white" />
        </div>
        <h2 className="font-bold text-xl mb-6">Admin Login</h2>
        <input type="password" placeholder="Enter admin password" value={password} onChange={e => setPassword(e.target.value)}
          onKeyDown={e => e.key === "Enter" && login()}
          className="w-full bg-gray-100 border border-gray-200 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400 transition" />
        <button onClick={login} className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium p-3 rounded-lg hover:opacity-90 transition">Login</button>
        <p className="text-gray-400 text-xs mt-3">Hint: admin123</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow">
      <h2 className="font-bold text-xl mb-6">Manage All Disputes</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-gray-500">
              <th className="text-left p-3 font-medium">Transaction</th>
              <th className="text-left p-3 font-medium">User</th>
              <th className="text-left p-3 font-medium">Amount</th>
              <th className="text-left p-3 font-medium">Status</th>
              <th className="text-right p-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {disputes.map(d => (
              <tr key={d.transaction_id} className="border-b hover:bg-gray-50 transition">
                <td className="p-3 font-mono font-medium">{d.transaction_id}</td>
                <td className="p-3">{d.user}</td>
                <td className="p-3">₹{d.amount}</td>
                <td className="p-3"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColor[d.status]}`}>{d.status}</span></td>
                <td className="p-3 text-right space-x-2">
                  <button onClick={() => onUpdateStatus(d.transaction_id, "REFUNDED")} className="bg-green-500 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:opacity-90 transition inline-flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Approve</button>
                  <button onClick={() => onUpdateStatus(d.transaction_id, "REJECTED")} className="bg-red-500 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:opacity-90 transition inline-flex items-center gap-1"><XCircle className="w-3 h-3" /> Reject</button>
                  <button onClick={() => onUpdateStatus(d.transaction_id, "UNDER_REVIEW")} className="bg-amber-500 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:opacity-90 transition inline-flex items-center gap-1"><Eye className="w-3 h-3" /> Review</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ==================== ABOUT PAGE ====================
const AboutPage = () => (
  <div className="max-w-2xl mx-auto bg-white rounded-2xl p-8 shadow">
    <h2 className="text-2xl font-bold mb-4">About This System</h2>
    <p className="text-gray-500 leading-relaxed mb-4">This system demonstrates automated dispute resolution using cross-bank verification and refund automation for UPI payments.</p>
    <ul className="space-y-3 text-gray-500">
      <li className="flex gap-2"><span className="text-blue-600 font-bold">•</span> Cross-verifies transactions between user bank and merchant bank</li>
      <li className="flex gap-2"><span className="text-blue-600 font-bold">•</span> Automatically identifies failure points and fraud patterns</li>
      <li className="flex gap-2"><span className="text-blue-600 font-bold">•</span> Triggers instant refunds upon successful verification</li>
      <li className="flex gap-2"><span className="text-blue-600 font-bold">•</span> Admin dashboard for manual review and override</li>
    </ul>
  </div>
);

// ==================== MAIN APP ====================
type Page = "home" | "transactions" | "analytics" | "admin" | "about";

const App = () => {
  const [activePage, setActivePage] = useState<Page>("home");
  const [disputes, setDisputes] = useState<Dispute[]>(INITIAL_DISPUTES);

  const addDispute = (d: Dispute) => setDisputes(prev => [...prev, d]);
  const updateStatus = (id: string, status: Dispute["status"]) => {
    setDisputes(prev => prev.map(d => d.transaction_id === id ? { ...d, status } : d));
  };

  const pages: Page[] = ["home", "transactions", "analytics", "admin", "about"];

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-gradient-to-r from-gray-900 to-blue-900 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-7 h-7 text-yellow-400" />
            <span className="font-bold text-lg text-white">UPI Dispute Agent</span>
          </div>
          <div className="flex gap-1">
            {pages.map(page => (
              <button key={page} onClick={() => setActivePage(page)}
                className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                  activePage === page ? "bg-white/15 text-white" : "text-white/60 hover:text-white/90"
                }`}>{page}</button>
            ))}
          </div>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto px-6 py-10">
        {activePage === "home" && <HomePage />}
        {activePage === "transactions" && <TransactionsPage disputes={disputes} onAddDispute={addDispute} onUpdateStatus={updateStatus} />}
        {activePage === "analytics" && <AnalyticsPage disputes={disputes} />}
        {activePage === "admin" && <AdminPage disputes={disputes} onUpdateStatus={updateStatus} />}
        {activePage === "about" && <AboutPage />}
      </main>
    </div>
  );
};

export default App;
