// components/ui/WalletCard.tsx
export default function WalletCard() {
  return (
    <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white shadow-xl rounded-2xl p-6 md:p-8 flex flex-col justify-between">
      <div>
        <p className="text-lg font-medium opacity-90">Wallet</p>
        <p className="text-2xl md:text-3xl font-bold mt-4 tracking-wider">
          5022 3386 9820 1244
        </p>
      </div>
      <div className="mt-8 flex justify-end">
        <svg
          className="w-16 h-10 opacity-80"
          viewBox="0 0 48 30"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Simplified VISA logo paths – replace with real SVG if desired */}
          <rect width="48" height="30" rx="6" fill="#fff" fillOpacity="0.2" />
          <text x="24" y="19" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
            VISA
          </text>
        </svg>
      </div>
    </div>
  );
}