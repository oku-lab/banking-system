// components/ui/RecentTransactions.tsx
const transactions = [
  { name: "FaabookCharge", category: "Shopping", amount: -6232, date: "Jan 15" },
  { name: "ShopeePayment", category: "Online", amount: -42365, date: "Jan 12" },
  { name: "DisablePayment", category: "Service", amount: -809, date: "Jan 10" },
  { name: "Tiktok Sponsored", category: "Ads", amount: -892840, date: "Jan 8" },
];

export default function RecentTransactions() {
  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 border border-gray-100">
      <h3 className="text-xl font-semibold mb-5">Recent Transactions</h3>
      <div className="space-y-5">
        {transactions.map((tx, i) => (
          <div key={i} className="flex justify-between items-center">
            <div>
              <p className="font-medium">{tx.name}</p>
              <p className="text-sm text-gray-500">{tx.date} • {tx.category}</p>
            </div>
            <span className="text-red-600 font-medium">
              {tx.amount.toLocaleString("en-US", { style: "currency", currency: "USD" })}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}