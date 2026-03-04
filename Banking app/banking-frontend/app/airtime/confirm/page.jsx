"use client";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import PinModal from "@/components/PinModal";
import SuccessModal from "@/components/successModal";
import { toast } from "react-hot-toast";
import { useState } from "react";

export default function Page() {
  const [showPin, setShowPin] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const searchParams = useSearchParams(); 
  const network = searchParams.get("network");
  const amount = searchParams.get("amount");
  const plan = searchParams.get("plan");
  const number = searchParams.get("number");

  const handleConfirm = async () => {
  setLoading(true);

  try {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      toast.error("User not logged in ❌");
      return;
    }

    const user = JSON.parse(storedUser);

    const response = await fetch(
      "http://localhost/bank_api/transactions/create-airtime.php",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.id,
          type:"Airtime",
          amount: Number(amount),
          description: `${network} (${number})`
        })
      }
    );

   const text = await response.text();
console.log("RAW RESPONSE:", text);
const data = JSON.parse(text);
 

    if (data.success) {
      toast.success("Purchase successful ✅");
      setShowSuccess(true);
    } else {
      toast.error(data.message || "Transaction failed ❌");
    }

  } catch (err) {
    console.error(err);
    toast.error("Server error — is XAMPP running?");
  } finally {
    setLoading(false);
  }
};


  return (
    <>
      <div className='min-h-screen bg-cover bg-center p-5' style={{backgroundImage:"url('/purple girl.png')"}}> 
        <div className="absolute inset-0 bg-black/30"></div>
        <div className='flex justify-center items-center'>
          <div className="relative z-10 w-[1200px] h-[520px] p-4 rounded-3xl flex justify-between overflow-hidden shadow-2xl bg-[#0d0618a2] shadow-[0_0_40px_rgba(255,255,255,0.30)]">
            
            <div className='w-[50%] bg-[#e9d4ffba] rounded-3xl flex justify-center items-center flex-col'>
              <Image src={"/girlandcat.png"} height={3000} width={3000} alt="girlandcat"/>
            </div>

            <div className='w-[50%] rounded-3xl flex justify-center items-center flex-col'>
              <h1 className="text-5xl text-purple-500 mb-10 mt-3">Confirmation page</h1>
              
              <div>
                <div className="flex justify-between gap-30">
                  <h1 className="text-white text-xl">Super fast transaction</h1>
                  <h1 className="text-white text-xl">✅</h1>
                </div>
                <div className="flex justify-between gap-35">
                  <h1 className="text-white text-xl">Subscription Affordability</h1>
                  <h1 className="text-white text-xl">✅</h1>
                </div>
                <div className="flex justify-between gap-35">
                  <h1 className="text-white text-xl">App Usability</h1>
                  <h1 className="text-white text-xl">✅</h1>
                </div>
              </div>

              <div className="border-3 border-purple-800 backdrop-blur-md rounded-2xl p-6 mt-4 shadow-lg">
                <div className="flex justify-between gap-35">
                  <h1 className="text-white text-lg">Nigerian Network:</h1>
                  <h1 className="text-white text-xl">{network}</h1>
                </div><hr />
                <div className="flex justify-between gap-35">
                  <h1 className="text-white text-lg">Airtime Amount:</h1>
                  <h1 className="text-white text-xl">₦{amount}</h1>
                </div><hr />
                <div className="flex justify-between gap-35">
                  <h1 className="text-white text-lg">Airtime Plan:</h1>
                  <h1 className="text-white text-xl">{plan}</h1>
                </div><hr />
                <div className="flex justify-between gap-35">
                  <h1 className="text-white text-lg">Phone number:</h1>
                  <h1 className="text-white text-xl">{number}</h1>
                </div><hr />
              </div>

              <div className="flex justify-center">
                <button 
                  // onClick={handleConfirm}
                  onClick={() => {
                     setShowPin(true);
                    }}
                  disabled={loading}
                  className="mx-20 w-full py-2 px-30 rounded-full mt-8 text-white font-semibold hover:opacity-90 transition bg-gradient-to-t from-[#a401f5] to-blue-800 disabled:opacity-50">
                  {loading ? "Processing..." : "Confirm Transaction"}
                </button>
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
          handleConfirm();   // 🔥 THIS IS THE KEY
        }}
      />
      <SuccessModal
        isOpen={showSuccess}
        onClose={() => {
          setShowSuccess(false);
          router.push("/dashboard");
        }}
      />
    </>     
  )
}