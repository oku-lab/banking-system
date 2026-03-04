"use client"
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import PromoModal from "@/components/promoModal.jsx";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useRouter } from 'next/navigation';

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
     const router = useRouter();
    const [showPromo, setShowPromo] = useState(true);
    const [balance, setBalance] = useState("0.00");

    const [network, setNetwork] = useState("");
    const [plan, setPlan] = useState("");
    const [number,setNumber]= useState("");
    const [amount,setAmount]= useState("");

useEffect(() => {
  const user = JSON.parse(localStorage.getItem("user"));

  fetch(`http://localhost/bank_api/get-balance.php?user_id=${user.id}`)
    .then(res => res.json())
    .then(data => setBalance(data.balance));
}, []);

const handleSubmit=(e)=>{  
    e.preventDefault();
  if (!network || !plan || !number || !amount) {
    toast.error("Please complete all fields ❌");
    return;
  }

  toast.success("Information confirmed 🎉");

  router.push(
    `/internet/confirm?network=${network}&plan=${plan}&number=${number}&amount=${amount}`
  );
};


  return (
    <>
     {/* PROMO MODAL */}
      <PromoModal
        isOpen={showPromo}
        onClose={() => setShowPromo(false)}
      />
    <div className='min-h-screen bg-cover bg-center p-5' style={{backgroundImage:"url('/chatGPT.png')"}}> 
            <div className="absolute inset-0 bg-black/30"></div>
            <div className='flex justify-center items-center'>
                <div className="relative z-10 w-[950px] h-[520px] p-4 rounded-3xl flex justify-between overflow-hidden shadow-2xl bg-[#0d0618a2] shadow-[0_0_40px_rgba(255,255,255,0.30)]">
                    <div className=' w-[45%] bg-[#e9d4ffba] rounded-3xl px-9'>
                        <Image src={"/philpayorg.png"} width={400} height={400} alt='logo' className='mt-3'/>
                        <div className="flex justify-center text-black mt-25">
                            <div className='flex justify-between gap-10'>
                                <div>
                                   <h1 className='text-xl'>Value Added Tax</h1>
                                    <h1 className='text-gray-700 text-md'>V.A.T.: |</h1>
                                </div>
                                
                                {/* amount */}
                                <h1 className='text-2xl'>₦{balance}</h1>
                            </div>
                        </div>
                        <div className="flex justify-center text-black mt-5">
                            <div className='flex justify-between gap-10'>
                                 <div>
                                   <h1 className='text-xl'>Account balance</h1>
                                    <h1 className='text-gray-700 text-md'>Transaction: |</h1>
                                </div>
                                {/* amount */}
                                <h1 className='text-2xl'>₦{balance}</h1>
                            </div>
                        </div>
                        <div className="flex justify-center text-black mt-5">
                            <div className="flex justify-between gap-23">
                                <div>
                                   <h1 className='text-xl'>Phil-wealth</h1>
                                    <h1 className='text-gray-700 text-md'>Saving point: |</h1>
                                </div>
                                {/* amount */}
                                <h1 className='text-2xl'>₦{balance}</h1>
                            </div>
                        </div><hr className='mt-7 border-t border-gray-500'/>
                        <div className="flex justify-center text-black mt-3">
                            <div className="flex justify-between gap-33">
                                <div>
                                   <h1 className='text-3xl'>Total</h1>
                                </div>
                                {/* amount */}
                                <h1 className='text-2xl'>₦{balance}</h1>
                            </div>
                        </div>
                    </div>
    
                    {/* Airtime transfer section */}
                    <div className=''>
                        <div className='flex justify-center items-center w-[55%]'>
                             <div>
                            <button className='w-50 text-black text-center text-2xl flex justify-between mx-20 text-purple-400 border-1 border-purple-800 focus:ring-2 focus:border-purple-600 focus:text-purple-600 focus:bg-purple-100 border-gray-400 p-2 rounded-lg my-4 '><FiRepeat /><h1 className='text-xl text-gray-400'>|</h1> <h1 className='text-lg '>Data purchase</h1></button>
                            <div className='grid grid-cols-4 gap-2'>
                                <button className='bg-purple-100 focus:border-3 rounded-lg border-1 border-purple-800 p-2' onClick={()=>{setNetwork("GLO")}}>
                                    <Image src={"/GLO.jpg"} className='rounded-full' height={40} width={40} alt='glo'/>
                                    <h1 className='text-lg text-black'>GLO</h1>
                                </button>
                                <button className='bg-purple-100 focus:border-3 rounded-lg border-1 border-purple-500 p-2' onClick={()=>{setNetwork("Airtel")}}>
                                    <Image src={"/airtel.jpg"} className='rounded-full' height={40} width={40} alt='glo'/>
                                    <h1 className='text-lg text-black'>Airtel</h1>
                                </button>
                                <button className='bg-purple-100 focus:border-3 rounded-lg border-1 border-purple-500 p-2' onClick={()=>{setNetwork("MTN")}}>
                                    <Image src={"/MTN.png"} className='rounded-full' height={40} width={40} alt='glo'/>
                                    <h1 className='text-lg text-black'>MTN</h1>
                                </button>
                                <button className='bg-purple-100 focus:border-3 rounded-lg border-1 border-purple-500 p-2' onClick={()=>{setNetwork("9mobile")}}>
                                    <Image src={"/9mobile.jpg"} className='rounded-full' height={40} width={40} alt='glo'/>
                                    <h1 className='text-lg text-black'>9mobile</h1>
                                </button>
                            </div>
                            <h1 className='text-sm text-white mt-1'>Choose amount:</h1>
                            <div className="grid grid-cols-4 gap-2 mb-2">
                                <button className='w-20 text-md p-1 border  border-l-4 focus:border-5 text-white border-purple-500 rounded-xl' onClick={()=>{setPlan("7 days, 1GB @ N1,000");setAmount(1000);}}>
                                    <h1 className='text-sm'>7 days</h1>
                                    <h1 className='mt-1 text-sm font-bold'>1GB @ N1,000</h1>
                                </button>
                                <button className='w-20 text-md p-1 border border-l-4 focus:border-5 text-white border-purple-500 rounded-xl' onClick={()=>{
                                    setPlan("14 days, 3GB @ N3,000");
                                    setAmount(3000);
                                    }}>
                                     <h1 className='text-sm'>14 days</h1>
                                    <h1 className='mt-1 text-sm font-bold'>3GB @ N3,000</h1>
                                </button>
                                <button className='w-20 text-md p-1 border border-l-4 focus:border-5 text-white border-purple-500 rounded-xl' onClick={()=>{setPlan("21 days, 5GB @ N5,000"); setAmount(5000);}}>
                                     <h1 className='text-sm'>21 days</h1>
                                    <h1 className='mt-1 text-sm font-bold'>5GB @ N5,000</h1>
                                </button>
                                <button className='w-20 text-md p-1 border border-l-4 focus:border-5 text-white border-purple-500 rounded-xl' onClick={()=>{setPlan("1 month, 8GB @ N10,000");setAmount(10000);}}>
                                     <h1 className='text-sm'>1 month</h1>
                                    <h1 className='mt-1 text-sm font-bold'>8GB @ N10,000</h1>
                                </button>
                                <button className='w-20 text-md p-1 border border-l-4 focus:border-5 text-white border-purple-500 rounded-xl' onClick={()=>{setPlan("3 month, 16GB @ N20,000");setAmount(20000);}}>
                                    <h1 className='text-sm'>3 month</h1>
                                    <h1 className='mt-1 text-sm font-bold'>16GB @ N20,000</h1>
                                </button>
                                <button className='w-20 text-md p-1 border border-l-4 focus:border-5 text-white border-purple-500 rounded-xl' onClick={()=>{setPlan("6 month, 32GB @ N30,000"); setAmount(30000)}}>
                                     <h1 className='text-sm'>6 month</h1>
                                    <h1 className='mt-1 text-sm font-bold'>32GB @ N30,000</h1>
                                </button>
                                <button className='w-20 text-md p-1 border border-l-4 focus:border-5 text-white border-purple-500 rounded-xl' onClick={()=>{setPlan("9 month, 64GB @ N50,000");setAmount(50000);}}>
                                     <h1 className='text-sm'>9 month</h1>
                                    <h1 className='mt-1 text-sm font-bold'>64GB @ N50,000</h1>
                                </button>
                                <button className='w-20 text-md p-1 border border-l-4 focus:border-5 text-white border-purple-500 rounded-xl' onClick={()=>{setPlan("1 year, 8GB @ N100,000");setAmount(100000);}}>
                                     <h1 className='text-sm'>1 year</h1>
                                    <h1 className='mt-1 text-sm font-bold'>8GB @ N100,000</h1>
                                </button>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <label className="text-sm text-white mt-1">Phone number:</label><br />
                                <input name="username"
                                onChange={(e)=>{setNumber(e.target.value)}}
                                type="text"
                                placeholder="Enter number..."
                                className="
                                w-[350px] h-12 mt-1 mb-1 px-4 rounded-xl
                                bg-purple-200  border-b-2 border-[#a401f5]
                                text-black placeholder-black
                                focus:outline-none focus:ring-2 focus:ring-[#a401f5] "
                                /><br/>
                                <button name="submit"
                                    className="
                                    mt-2
                                    w-full py-2 rounded-full
                                    text-white font-semibold
                                    hover:opacity-90 transition bg-gradient-to-t from-[#a401f5] to-blue-800
                                "
                                >
                                    Purchase
                                </button>
                            </form>
                        </div>
                        </div>
                    </div>    
                </div>
    
            </div>
        </div>
   </>     
  )
}


