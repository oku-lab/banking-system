"use client";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import PinModal from "@/components/PinModal";
import SuccessModal from "@/components/successModal"
import { toast } from "react-hot-toast";
import { useState } from "react";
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

export default function page() {
  const [showPin, setShowPin] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

 const params = useSearchParams();

  const account = params.get("account");
  const bank = params.get("bank");
  const name = params.get("name");
  const amount = params.get("amount");
  const user =
  typeof window !== "undefined"
    ? JSON.parse(localStorage.getItem("user"))
    : null;

// const handleTransfer = async () => {
//   console.log("USER:", user);

//   if (!user || !user.id) {
//     toast.error("User not logged in");
//     return;
//   }

//   try {
//     const res = await fetch("http://localhost/bank_api/transfer.php", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         sender_id: user.id,
//         receiver_account: account,
//         amount: Number(amount), // 🔥 important
//       }),
//     });

//     console.log("RAW RESPONSE:", res);

//     const data = await res.json();
//     console.log("DATA:", data);

//     if (data.success) {
//       setShowSuccess(true);
//     } else {
//       toast.error(data.message);
//     }
//   } catch (err) {
//     console.log("FETCH ERROR:", err);
//     toast.error("Transfer failed");
//   }
// };
const handleTransfer = async () => {
  try {
    console.log("SENDING:", {
  sender_id: user.id,
  receiver_account: account,
  amount: amount
});
    const res = await fetch("http://localhost/bank_api/transfer.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sender_id: user.id,
        receiver_account: account,
        amount: Number(amount),
      }),
    });

    const text = await res.text();
    console.log("RAW TEXT RESPONSE:", text);

    const data = JSON.parse(text);

    if (data.success) {
      setShowSuccess(true);
      toast.success("Transaction succesful ✅")
    } else {
      toast.error(data.message);
    }

  } catch (err) {
    console.log("REAL FETCH ERROR:", err);
    toast.error("Transfer destroyed!!!");
  }
};
  return (
    <>
    
    <div className='min-h-screen bg-cover bg-center p-5' style={{backgroundImage:"url('/purple girl.png')"}}>
        <div className="absolute inset-0 bg-black/30"></div>
        <div className='flex justify-center items-center'>
            <div className="relative z-10 w-[1200px] h-[520px] p-4 rounded-3xl flex justify-between overflow-hidden shadow-2xl bg-[#0d0618a2] shadow-[0_0_40px_rgba(255,255,255,0.30)]">
                
                <div className=' w-[50%] bg-[#e9d4ffba] rounded-3xl flex justify-center items-center flex-col'>
                    <Image src={"/girlandcat.png"} height={3000} width={3000} alt="girlandcat"/>
                </div>

                {/* Airtime transfer section */}
                 <div className=' w-[50%] rounded-3xl flex justify-center items-center flex-col'>
                    <h1 className="text-5xl text-purple-500 mb-10 mt-3">Confirmation page</h1>
                    <div>
                        <div className="flex justify-between gap-30">
                            <h1 className="text-white text-xl">Super fast transaction</h1>
                            <h1 className="text-white text-xl">✅</h1>
                        </div>
                        <div className="flex justify-between gap-35">
                            <h1 className="text-white text-xl">Subcription Affordability</h1>
                            <h1 className="text-white text-xl">✅</h1>
                        </div>
                        <div className="flex justify-between gap-35">
                            <h1 className="text-white text-xl">App Usability</h1>
                            <h1 className="text-white text-xl">✅</h1>
                        </div>
                    </div>
                    <div className="border-3 border-purple-800 backdrop-blur-md rounded-2xl p-6 mt-4 shadow-lg">
                        <div className="flex justify-between gap-35">
                            <h1 className="text-white text-lg">Bank Acc. number:</h1>
                            <h1 className="text-white text-xl">{account}</h1>
                        </div><hr />
                        <div className="flex justify-between gap-35">
                            <h1 className="text-white text-lg">selected bank name:</h1>
                            <h1 className="text-white text-xl">{bank}</h1>
                        </div><hr />
                        <div className="flex justify-between gap-35">
                            <h1 className="text-white text-lg">Recicpient name:</h1>
                            <h1 className="text-white text-xl">{name}</h1>
                        </div><hr />
                        <div className="flex justify-between gap-35">
                            <h1 className="text-white text-lg"> Amount:</h1>
                            <h1 className="text-white text-xl">₦{amount}</h1>
                        </div><hr />
                    </div>
                    <div className="flex justify-center">
                        <button  onClick={() => setShowPin(true)}
                            className=" mx-20
                            w-full py-2 px-30 rounded-full mt-8
                            text-white font-semibold
                            hover:opacity-90 transition bg-gradient-to-t from-[#a401f5] to-blue-800">Proceed</button>
                    </div>
                    
                </div>   
            </div>

        </div>
    </div>
    <PinModal
        isOpen={showPin}
        onClose={() => setShowPin(false)}
        onConfirm={() => {
        setShowPin(false);
        handleTransfer();
        }}
      />

      <SuccessModal
        isOpen={showSuccess}
        onClose={() => setShowSuccess(false)}
      />
   </>     
  )
}




