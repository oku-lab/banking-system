// components/ui/SummaryCards.tsx
const summaries = [
  { label: "Float", value: 342394 },
  { label: "Funded", value: 42361 },
  { label: "Vacation", value: 137240 },
  { label: "Health", value: 12407 },
];

export default function SummaryCards() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
      {summaries.map((item, i) => (
        <div
          key={i}
          className="bg-white shadow-lg rounded-2xl p-6 text-center border border-gray-100"
        >
          <p className="text-3xl md:text-4xl font-bold text-gray-900">
            ${item.value.toLocaleString()}
          </p>
          <p className="text-sm text-gray-500 mt-2">{item.label}</p>
        </div>
      ))}
    </div>
  );
}