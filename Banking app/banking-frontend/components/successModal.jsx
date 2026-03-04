"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FiSearch,
  FiBell,
  FiChevronDown,
  FiHome,
  FiCreditCard,
  FiRepeat,
  FiPhone,
  FiWifi,
  FiTrendingUp,
  FiSettings,
  FiHelpCircle,
  FiLogOut,
  FiDollarSign,
  FiDatabase,
} from "react-icons/fi";

export default function PromoModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50">
      {/* Modal */}
      <div className="bg-gradient-to-t from-white to-purple-800 border-b-6 border-[#7709ED] w-full sm:max-w-md rounded-t-3xl rounded-3xl p-5 animate-slideUp flex justify-center flex-col">
        <Image src={"/checkmark.png"} height={500} width={500} alt="check"/>
        <h1 className="mt-5 text-3xl text-black font-bold text-center">Payment successful 🎉</h1>
        <p className="text-sm mt-2 text-center text-gray-700 mt-2">Your payment has been successfully processed. Now <br />
            you can go to the homepage & purchase with most of our features.</p>
        <Link href={""} className="text-black hover:text-purple-900 pt-5 text-center text-xl underline flex justify-center"><p>Download receipt</p><FiDollarSign className="mt-1 hover:underline"/>.</Link>
            <div className="text-center">
              <Link href={"../dashboard"}>
                <button onClick={onClose} className="px-20 py-3 text-white mt-3 rounded-3xl bg-gradient-to-t from-[#7709ED] to-blue-800 border">Continue purchase</button>
              </Link>
            </div>
      </div>
    </div>
  );
}
