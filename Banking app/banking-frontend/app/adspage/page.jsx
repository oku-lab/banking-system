"use client";

import { useEffect, useState } from "react";
import PromoModal from "@/components/promoModal.jsx";

export default function DashboardPage() {
  const [showPromo, setShowPromo] = useState(false);

  useEffect(() => {
    const hasSeen = localStorage.getItem("promoSeen");

    if (!hasSeen) {
      setShowPromo(true);
    }
  }, []);

  const closePromo = () => {
    localStorage.setItem("promoSeen", "true");
    setShowPromo(false);
  };

  return (
    <>
      <PromoModal isOpen={showPromo} onClose={closePromo} />

      {/* DASHBOARD CONTENT */}
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Welcome back 👋
        </h1>
        <p className="text-gray-500">
          Your account is ready for transactions
        </p>
      </div>
    </>
  );
}
