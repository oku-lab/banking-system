"use client";
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import PromoModal from "@/components/promoModal.jsx";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";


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

useEffect(() => {
  const user = JSON.parse(localStorage.getItem("user"));

  fetch(`http://localhost/bank_api/get-balance.php?user_id=${user.id}`)
    .then(res => res.json())
    .then(data => setBalance(data.balance));
}, []);

  const [network, setNetwork] = useState("");
  const [amount, setAmount] = useState("");
  const [plan, setPlan] = useState("");
  const [number,setNumber]= useState("");

    const handleSubmit = (e) => {
  e.preventDefault(); // ✅ stop page reload

  if (!network || !amount || !plan || !number) {
    toast.error("Please complete all fields ❌");
    return;
  }

  toast.success("Information confirmed 🎉");

  router.push(
    `/airtime/confirm?network=${network}&amount=${amount}&plan=${plan}&number=${number}`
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
                    <Image src={"/philpayorg.png"} height={500} width={500} className='mt-3' alt='phil'/>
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
                            <button className='w-50 text-black text-center text-2xl flex justify-between mx-20 text-purple-400 border-1 border-purple-500 focus:ring-2 focus:border-purple-600 focus:text-purple-600 focus:bg-purple-100 border-gray-400 p-2 rounded-lg my-6 '><FiPhone /><h1 className='text-xl text-gray-400'>|</h1> <h1 className='text-lg '>Airtime purchase</h1></button>
                           <div className='grid grid-cols-4 gap-2'>
                                 <button onClick={()=>{setNetwork("GLO")}} className='bg-[#e9d4ff] rounded-lg border-l-4 focus:border-3 focus:font-bold border-purple-500 p-2'>
                                        <Image src={"/GLO.jpg"} className='rounded-full' height={40} width={40} alt='glo'/>
                                        <h1 className='text-lg text-black'>GLO</h1>
                                </button>
                                <button onClick={()=>{setNetwork("Airtel")}} className='bg-[#e9d4ff] rounded-lg border-l-4 focus:border-3 focus:font-bold border-purple-500 p-2'>
                                        <Image src={"/airtel.jpg"} className='rounded-full' height={40} width={40} alt='glo'/>
                                        <h1 className='text-lg text-black'>Airtel</h1>
                                </button>
                                <button onClick={()=>{setNetwork("MTN")}} className='bg-[#e9d4ff] rounded-lg border-l-4 focus:border-3 focus:font-bold border-purple-500 p-2'>
                                        <Image src={"/MTN.png"} className='rounded-full' height={40} width={40} alt='glo'/>
                                        <h1 className='text-lg text-black'>MTN</h1>
                                </button>
                                <button onClick={()=>{setNetwork("9mobile")}} className='bg-[#e9d4ff] rounded-lg border-l-4 focus:border-3 focus:font-bold border-purple-500 p-2'>
                                    <Image src={"/9mobile.jpg"} className='rounded-full' height={40} width={40} alt='glo'/>
                                    <h1 className='text-lg text-black'>9mobile</h1>
                                </button>
                            </div>
                            <h1 className='text-md  mt-1 text-black'>Choose amount:</h1>
                            <div className="grid  grid-cols-4 gap-2">
                                <button onClick={()=>setAmount(100)} className='text-lg  border-2 border-l-5 text-white focus:ring-2 focus:font-bold focus:ring-purple-500 border-purple-500 rounded-xl'>₦100</button>
                                <button onClick={()=>setAmount(200)} className='text-lg  border-2 border-l-5 text-white focus:ring-2 focus:font-bold focus:ring-purple-500 border-purple-500 rounded-xl'>₦200</button>
                                <button onClick={()=>setAmount(500)} className='text-lg  border-2 border-l-5 text-white focus:ring-2 focus:font-bold focus:ring-purple-500 border-purple-500 rounded-xl'>₦500</button>
                                <button onClick={()=>setAmount(1000)} className='text-lg  border-2 border-l-5 text-white focus:ring-2 focus:font-bold focus:ring-purple-500 border-purple-500 rounded-xl'>₦1000</button>
                            </div>
                            <div className="grid  grid-cols-4 gap-2 mt-1">
                                <button onClick={()=> setPlan("1 hour airtime")} className='text-lg  border-2 border-l-5 text-white focus:ring-2 focus:font-bold focus:ring-purple-500 border-purple-500 rounded-xl'>1 hour</button>
                                <button onClick={()=> setPlan("2 hour airtime")} className='text-lg  border-2 border-l-5 text-white focus:ring-2 focus:font-bold focus:ring-purple-500 border-purple-500 rounded-xl'>2 hour</button>
                                <button onClick={()=> setPlan("5 hour airtime")} className='text-lg  border-2 border-l-5 text-white focus:ring-2 focus:font-bold focus:ring-purple-500 border-purple-500 rounded-xl'>3 hour</button>
                                <button onClick={()=> setPlan("10 hour airtime")} className='text-lg  border-2 border-l-5 text-white focus:ring-2 focus:font-bold focus:ring-purple-500 border-purple-500 rounded-xl'>4 hour</button>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <label className="text-sm text-white">Phone number:</label><br />
                                <input
                                type="text"
                                placeholder="Enter number..."
                                className="
                                w-[350px] h-12 mt-1 mb-1 px-4 rounded-xl
                                bg-purple-200  border-b-2 border-[#a401f5]
                                text-black placeholder-black
                                focus:outline-none focus:ring-2 focus:ring-[#a401f5]"
                                onChange={(e)=>setNumber(e.target.value)}
                                /><br/>
                                <label className="text-sm text-white">Amount:</label><br />
                                <input
                                type="text"
                                placeholder="Enter amount..."
                                className="
                                w-[350px] h-12 mt-1 mb-1 px-4 rounded-xl
                                bg-purple-200  border-b-2 border-[#a401f5]
                                text-black placeholder-black
                                focus:outline-none focus:ring-2 focus:ring-[#a401f5] "
                                onChange={(e)=>setAmount(e.target.value)}
                                /><br/>
                                <button type='submit'
                                    className="
                                    mt-2
                                    w-full py-2 rounded-full
                                    text-white font-semibold
                                    hover:opacity-90 transition bg-gradient-to-t from-[#a401f5] to-blue-800">
                                    Purchase
                                </button>
                            </form>
                        </div>
                    </div>
                       {/* <form>
                        <label className="text-sm text-white">Recipient name:</label><br />
                        <input name="username"
                        type="text"
                        placeholder="Enter your name..."
                        className="
                        w-[350px] h-12 mt-1 mb-4 px-4 rounded-xl
                        bg-purple-200  border-b-2 border-[#a401f5]
                        text-white placeholder-gray-500
                        focus:outline-none focus:ring-2 focus:ring-[#a401f5] "
                        /><br/>
                        <label className="text-sm text-white">Bank Name</label><br />
                        <input name="username"
                        type="text"
                        placeholder="Enter bank name..."
                        className="
                        w-[350px] h-12 mt-1  mb-4 px-4 rounded-xl
                        bg-purple-200  border-b-2 border-[#a401f5]
                        text-white placeholder-gray-500
                        focus:outline-none focus:ring-2 focus:ring-[#a401f5] "
                        /><br/>
                        <label className="text-sm text-black text-">Recipient Acc. No.</label><br />
                        <input name="username"
                        type="text"
                        placeholder="Enter account no..."
                        className="
                        w-[350px] h-12 mt-1 mb-4 px-4 rounded-xl
                        bg-purple-200  border-b-2 border-[#a401f5]
                        text-white placeholder-gray-500
                        focus:outline-none focus:ring-2 focus:ring-[#a401f5] "
                        /><br/>
                    <p>{}</p>

                    {/* Button 
                    <button name="submit"
                        className="
                        w-full py-2 rounded-full
                        text-white font-semibold
                        hover:opacity-90 transition bg-gradient-to-t from-[#a401f5] to-blue-800">
                        Submit
                    </button>
                    </form> */}
                    
                </div>    
            </div>

        </div>
    </div>
   </>     
  )
}


// "use client";
// import { useState } from "react";
// import { FiArrowLeft } from "react-icons/fi";

// export default function AirtimePage() {
//   const [amount, setAmount] = useState("");
//   const [phone, setPhone] = useState("");

//   return (
//     <div className="min-h-screen bg-gray-100">

//       {/* HEADER */}
//       <div className="flex items-center gap-3 px-4 py-4 bg-white shadow-sm">
//         <FiArrowLeft className="text-xl text-[#a401f5]" />
//         <h1 className="text-lg font-semibold">Buy Airtime</h1>
//       </div>

//       {/* CARD */}
//       <div className="p-4">
//         <div className="bg-white rounded-2xl p-5 shadow">

//           {/* Phone */}
//           <label className="text-sm text-gray-600">Phone Number</label>
//           <input
//             type="tel"
//             placeholder="08012345678"
//             value={phone}
//             onChange={(e) => setPhone(e.target.value)}
//             className="w-full mt-2 mb-4 px-4 py-3 rounded-xl border focus:outline-[#a401f5]"
//           />

//           {/* Amount */}
//           <label className="text-sm text-gray-600">Amount</label>
//           <input
//             type="number"
//             placeholder="₦0"
//             value={amount}
//             onChange={(e) => setAmount(e.target.value)}
//             className="w-full mt-2 px-4 py-3 rounded-xl border focus:outline-[#a401f5]"
//           />

//           {/* QUICK AMOUNTS */}
//           <div className="grid grid-cols-4 gap-2 mt-4">
//             {[100, 200, 500, 1000].map((amt) => (
//               <button
//                 key={amt}
//                 onClick={() => setAmount(amt)}
//                 className="py-2 rounded-lg border text-sm hover:border-[#a401f5]"
//               >
//                 ₦{amt}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* BOTTOM BUTTON */}
//       <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t">
//         <button
//           disabled={!phone || !amount}
//           className="w-full py-4 rounded-xl text-white font-semibold bg-[#a401f5] disabled:opacity-40"
//         >
//           Continue
//         </button>
//       </div>

//     </div>
//   );
// }
