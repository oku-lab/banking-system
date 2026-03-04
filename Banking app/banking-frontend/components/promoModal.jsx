// "use client";

// import { motion, AnimatePresence } from "framer-motion";

// export default function PromoModal({ isOpen, onClose }) {
//   if (!isOpen) return null;

//   return (
//     <AnimatePresence>
//       <motion.div
//         className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/50"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//       >
//         {/* CARD */}
//         <motion.div
//           initial={{ y: 100, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           exit={{ y: 100, opacity: 0 }}
//           transition={{ duration: 0.3 }}
//           className="
//             w-full md:max-w-md
//             bg-white rounded-t-3xl md:rounded-3xl
//             p-6 shadow-xl
//           "
//         >
//           {/* HEADER */}
//           <h2 className="text-2xl font-bold text-center text-[#a401f5] mb-2">
//             Enjoy Zero Charges 🎉
//           </h2>

//           <p className="text-center text-gray-500 mb-6">
//             Banking made easy, fast & secure
//           </p>

//           {/* FEATURES */}
//           <div className="space-y-4 mb-6">
//             {[
//               "Zero charge bank transfers",
//               "Instant airtime & data top-up",
//               "Free debit card issuance",
//               "Fast & secure transactions",
//             ].map((text, i) => (
//               <div key={i} className="flex items-center gap-3">
//                 <span className="text-[#a401f5] text-lg">✔</span>
//                 <span className="text-gray-700">{text}</span>
//               </div>
//             ))}
//           </div>

//           {/* BUTTON */}
//           <button
//             onClick={onClose}
//             className="
//               w-full py-3 rounded-xl
//               bg-[#a401f5] text-white font-semibold
//               hover:opacity-90 transition
//             "
//           >
//             Continue
//           </button>
//         </motion.div>
//       </motion.div>
//     </AnimatePresence>
//   );
// }

"use client";
import React from "react";

export default function PromoModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50">
      {/* Modal */}
      <div className="bg-gradient-to-t from-white to-purple-800 w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-6 animate-slideUp border-b-4 border-purple-700">
        
        {/* Header */}
        <h2 className="text-2xl font-bold text-center text-black mb-4">
          Zero Charge Transfers 🎉
        </h2>

        {/* Content */}
        <ul className="space-y-3 text-gray-800 text-sm">
          <li>✅ Zero fees on bank transfers</li>
          <li>✅ Free airtime & data bonuses</li>
          <li>✅ Cashback on bills</li>
          <li>✅ Fast & secure transactions</li>
          <li>✅ 100% success rate</li>
        </ul>

        {/* Button */}
        <button
          onClick={onClose}
          className="mt-6 w-full bg-[#a401f5] text-white py-4 rounded-xl font-semibold hover:opacity-90 transition"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
