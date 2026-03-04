// components/ui/MoneyFlowChart.tsx
export default function MoneyFlowChart() {
  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 border border-gray-100 h-full min-h-[320px] flex flex-col">
      <h3 className="text-xl font-semibold mb-2">Money Flow</h3>
      <p className="text-sm text-gray-500 mb-6">Income vs Expenses (last 12 months)</p>

      <div className="flex-1 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 text-sm">
        {/* In production: use Recharts, Chart.js, Tremor, ApexCharts, etc. */}
        [ Interactive dual-axis chart: orange line (income) + blue bars (expenses) ]
      </div>
    </div>
  );
}