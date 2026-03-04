"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import Script from "next/script";
import { FiHome } from "react-icons/fi";
import { useRouter } from 'next/navigation';

export default function Page() {

  const router = useRouter(); // ✅ ADDED

  // ✅ Get logged in user
  const user =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("user"))
      : null;

  const [balance, setBalance] = useState("0.00");
  const [amount, setAmount] = useState("");
  const [bank, setBank] = useState("");

  // ✅ ADDED STATES
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState("");
  const [loadingName, setLoadingName] = useState(false);

   const banks = [
    "OPay",
    "PalmPay",
    "MoniePoint",
    "Access Bank",
    "GTBank",
    "Zenith Bank",
    "First Bank",
    "UBA",
    "Fidelity Bank",
    "Union Bank",
  ];

  // ✅ Fetch balance
  useEffect(() => {
    if (!user) return;

    fetch(`http://localhost/bank_api/get-balance.php?user_id=${user.id}`)
      .then((res) => res.json())
      .then((data) => setBalance(data.balance));
  }, []);

  // ✅ ADDED FUNCTION TO FETCH ACCOUNT NAME
  const fetchAccountName = async (number) => {
  if (number.length !== 10) return;

  setLoadingName(true);

  try {
    const res = await fetch(
      `http://localhost/bank_api/get-account-name.php?account_number=${number}`
    );

    const data = await res.json();

    setLoadingName(false);

    if (data.success) {
      setAccountName(data.name);

    } else {
      setAccountName("");
    }
  } catch (err) {
    setLoadingName(false);
    setAccountName("");
  }
};
  // ✅ ADDED SUBMIT FUNCTION
 const handleProceed = async (e) => {
  e.preventDefault();

  if (!accountNumber || !amount || !bank) {
    toast.error("Fill all fields");
    return;
  }

  if (accountNumber.length !== 10) {
    toast.error("Account number must be 10 digits");
    return;
  }

  try {
    const res = await fetch(
      `http://localhost/bank_api/get-account-name.php?account_number=${accountNumber}`
    );

    const data = await res.json();

    console.log("API Response:"); // 👈 PUT DEBUG HERE

    if (!data.success) {
      toast.error("Invalid account number");
      return;
    }

    router.push(
      `/t-confirm?account=${accountNumber}&bank=${bank}&name=${data.name}&amount=${amount}`
    );

  } catch (err) {
    toast.error("Error verifying account");
  }
};

  return (
     <>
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
                            <h1 className='text-2xl'>₦{balance}</h1>
                        </div>
                    </div>

                    <div className="flex justify-center text-black mt-5">
                        <div className='flex justify-between gap-10'>
                             <div>
                               <h1 className='text-xl'>Account balance</h1>
                                <h1 className='text-gray-700 text-md'>Transaction: |</h1>
                            </div>
                            <h1 className='text-2xl'>₦{balance}</h1>
                        </div>
                    </div>

                    <div className="flex justify-center text-black mt-5">
                        <div className="flex justify-between gap-23">
                            <div>
                               <h1 className='text-xl'>Phil-wealth</h1>
                                <h1 className='text-gray-700 text-md'>Saving point: |</h1>
                            </div>
                            <h1 className='text-2xl'>₦{balance}</h1>
                        </div>
                    </div>

                    <hr className='mt-7 border-t border-gray-500'/>

                    <div className="flex justify-center text-black mt-3">
                        <div className="flex justify-between gap-33">
                            <div>
                               <h1 className='text-3xl'>Total</h1>
                            </div>
                            <h1 className='text-2xl'>₦{balance}</h1>
                        </div>
                    </div>
                </div>

                {/* Transfer section */}
                <div className=''>
                    <div className='flex justify-center items-center w-[55%]'>
                        <div>
                            <button className='w-50 text-black text-center text-2xl flex justify-between mx-20 text-purple-400 border-1 border-purple-500 p-2 rounded-lg my-6 '>
                              <FiHome />
                              <h1 className='text-xl text-gray-400'>|</h1> 
                              <h1 className='text-lg '>Bank transfer.</h1>
                            </button>

                            <form onSubmit={handleProceed}> {/* ✅ ADDED */}
                                
                                <label className="text-sm text-white ">Account Number:</label><br />
                                <input
                                  type="text"
                                  maxLength={10}
                                  placeholder="Enter account number..."
                                  className="w-[350px] h-12 mt-1 px-4 rounded-xl bg-purple-200 border-b-2 border-[#a401f5] text-black"
                                  value={accountNumber}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    setAccountNumber(value);

                                    if (value.length === 10) {
                                      fetchAccountName(value);
                                    } else {
                                      setAccountName("");
                                    }
                                  }}
                                /><br/>

                                {loadingName && (
                                  <p className="text-sm text-yellow-300">Checking account...</p>
                                )}

                                {accountName && (
                                  <p className="text-lg text-purple-500 mb-5 mt-2">
                                    Account Name: {accountName}
                                  </p>
                                )}

                                <label className="text-sm text-white ">Recipient amount:</label><br />
                                <input
                                  type="number"
                                  placeholder="Enter amount..."
                                  className="w-[350px] h-12 mt-1 mb-7 px-4 rounded-xl bg-purple-200 border-b-2 border-[#a401f5] text-black"
                                  onChange={(e)=>setAmount(e.target.value)}
                                /><br/>

                                <label className="text-sm text-white ">Select bank name:</label>
                                <select
                                  value={bank}
                                  required
                                  onChange={(e) => {
                                    setBank(e.target.value);

                                    if (accountNumber.length === 10) {
                                      fetchAccountName(accountNumber);
                                    }
                                  }}
                                  className="w-full h-12 px-4 rounded-xl bg-purple-200 border-b-2 border-[#a401f5] text-purple-900"
                                >
                                  <option value="" disabled>
                                    -- Choose Bank --
                                  </option>

                                  {banks.map((item, index) => (
                                    <option key={index} value={item} className="focus:bg-purple-500 focus:text-white">
                                      {item}
                                    </option>
                                  ))}
                                </select>

                                <button type='submit'
                                    className="mt-10 w-full py-2 rounded-full text-white font-semibold bg-gradient-to-t from-[#a401f5] to-blue-800">
                                    Proceed
                                </button>

                            </form>
                        </div>
                    </div>
                </div>    
            </div>
        </div>
    </div>
   </> 
  );
}