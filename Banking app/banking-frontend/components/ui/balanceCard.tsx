// components/ui/BalanceCard.tsx
export default function BalanceCard() {
  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 md:p-8 border border-gray-100">
      <p className="text-gray-600 mb-2">Your total balance</p>
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
        $467,635
      </h1>

      <div className="mt-8 flex flex-wrap gap-10">
        <div>
          <p className="text-sm text-gray-500">Income from Investments</p>
          <p className="text-xl font-semibold text-green-600">+$22,435</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Spending this month</p>
          <p className="text-xl font-semibold text-red-600">-$143,200</p>
        </div>
      </div>
    </div>
  );
}