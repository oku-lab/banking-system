"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import BalanceChart from "@/components/balanceChart";
import FreeMoney from "@/components/freeMoney.jsx";
import toast from "react-hot-toast";
// toast.success("Login successful 🎉");

import {
  FiSearch,
  FiBell,
  FiChevronDown,
  FiHome,
  FiCreditCard,
  FiRepeat,
  FiPhone,
  FiSmartphone,
  FiWifi,
  FiTrendingUp,
  FiSettings,
  FiHelpCircle,
  FiLogOut,
  FiDollarSign,
  FiDatabase,
} from "react-icons/fi";

export default function DashboardPage() {
  const [freeMoney, setFreeMoney] = useState(true);
  const [transactions, setTransactions] = useState([]);
  const [username, setUsername] = useState("User");
  const [alert, setAlert]=useState();
  const [accountNumber, setAccountNumber] = useState("");


  useEffect(() => {
  const storedUser = localStorage.getItem("user");
  if (!storedUser) return;

  const user = JSON.parse(storedUser);

  fetch(`http://localhost/bank_api/get-account.php?user_id=${user.id}`)
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        setAccountNumber(data.account_number);
      }
    })
    .catch(err => console.error("Account fetch error:", err));
}, []);

   const clickToast=()=>{
    setAlert(toast.error("⇐ Use the nav-routes 😡"));
   }

  // ✅ AUtd CHECK GOES HERE
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      window.location.href = "/signin";
      return;
    }

    try {
      const user = JSON.parse(storedUser);
      setUsername(user.username);
    } catch (err) {
      localStorage.removeItem("user");
      window.location.href = "/signin";
    }
  }, []);

  // ✅ ADD tdIS FUNCTION
  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/signin";
  };

  // function params(){
  //   return username+Password;
  // }
  const [balance, setBalance] = useState("0.00");

  useEffect(() => {
  const storedUser = localStorage.getItem("user");
  if (!storedUser) return;

  const user = JSON.parse(storedUser);
  console.log("👤 Logged in user:", user);
}, []);
useEffect(() => {
  const storedUser = localStorage.getItem("user");
  if (!storedUser) return;

  const user = JSON.parse(storedUser);

  fetch(`http://localhost/bank_api/get-transaction.php?user_id=${user.id}`)
    .then(res => res.json())
    .then(data => {
      console.log("📊 Transactions:", data);

      if (Array.isArray(data)) {
        setTransactions(data);
      } else {
        setTransactions([]);
      }
    })
    .catch(err => console.error("Transaction fetch error:", err));
}, []);
// useEffect(() => {
//   const storedUser = localStorage.getItem("user");
//   if (!storedUser) return;

//   const user = JSON.parse(storedUser);

//   fetch(`http://localhost/bank_api/get-balance.php?user_id=${user.id}`)
//     .then(res => res.json())
//     .then(data => setBalance(data.balance))
//     .catch(err => console.error(err));
// }, []);

// // useEffect(() => {
// //   const storedUser = localStorage.getItem("user");
// //   if (!storedUser) return;

// //   const user = JSON.parse(storedUser);

// //   fetch(`http://localhost/bank_api/get-transaction.php?user_id=${user.id}`)
// //     .then(res => res.json())
// //     .then(data => setTransactions(data))
// //     .catch(err => console.error(err));
// // }, []);

// // Replace the useEffect that fetches transactions with this:
// useEffect(() => {
//   const fetchTransactions = async () => {
//     const storedUser = localStorage.getItem("user");
//     if (!storedUser) return;

//     const user = JSON.parse(storedUser);

//     try {
//       const response = await fetch(`http://localhost/bank_api/get-transaction.php?user_id=${user.id}`);
//      const data = await response.json();
//     console.log("📊 Transactions:", data);

//     if (Array.isArray(data)) {
//       setTransactions(data);
//     } else {
//       console.error("Transactions API did not return an array", data);
//       setTransactions([]);
//     }

//     } catch (err) {
//       console.error("Error fetching transactions:", err);
//     }
//   };

//   fetchTransactions();

//   // Refresh every 5 seconds to show new transactions
//   const interval = setInterval(fetchTransactions, 5000);
  
//   return () => clearInterval(interval);
// }, []);

useEffect(() => {
  const storedUser = localStorage.getItem("user");
  if (!storedUser) {
    console.log("❌ No stored user");
    return;
  }

  const user = JSON.parse(storedUser);
  console.log("👤 User object:", user);

  if (!user.id) {
    console.log("❌ user.id is missing!");
    return;
  }

  fetch(`http://localhost/bank_api/get-balance.php?user_id=${user.id}`)
    .then(res => res.json())
    .then(data => {
      console.log("💰 Balance response:", data);
      setBalance(data.balance ?? "0.00");
    })
    .catch(err => console.error("Balance error:", err));
}, []);



  return (
    <>
    <FreeMoney
        isOpen={freeMoney}
        onClose={() => setFreeMoney(false)}
      />
    <div className="min-h-screen flex bg-[#000000] text-white">
      {/* Sidebar */}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="flex justify-between items-center px-6 py-3 border-b-2 border-[#9101F5]  mx-3 mt-3 rounded-4xl  ">
          
          <Image src={"/philpayorg.png"} height={170} width={170} alt="logo"/>
          <div className="rounded-full bg-[#181818] text-sm  ">
            <ul className="flex justify-between gap-5"> 
              <Link className="px-3 py-2 focus:bg-purple-800 focus:text-white text-white rounded-4xl" href={"/dashboard"}>Dashboard</Link>
              <Link className="px-3 py-2 focus:bg-purple-800 focus:text-white text-white rounded-4xl" href={"/internet"}>Buy_data</Link>
              <Link className="px-3 py-2 focus:bg-purple-800 focus:text-white text-white rounded-4xl" href={"/airtime"}>Buy_airtime</Link>
              <Link className="px-3 py-2 focus:bg-purple-800 focus:text-white text-white rounded-4xl" href={"/transfer"}>Transfer</Link>
              <Link className="px-3 py-2 focus:bg-purple-800 focus:text-white text-white rounded-4xl" href={"#transaction"}>Transactions</Link>
            </ul>
          </div>

          <div className="flex justify-between gap-2 text-white font-bold text-xl">
            <div className="bg-[#181818] p-3 rounded-full"><Link onClick={clickToast} href={"/dashboard"} ><FiSearch /></Link></div>
            <div className="bg-[#181818] p-3 rounded-full"><Link href={"/"}><FiHome /></Link></div>
            <div className="customer"><Image src={"/customer.jpg"} height={40} width={40} className="rounded-full" alt="customer care"/></div>
          </div>
        </header>
       
        {/* welcome text */}
        <div className="flex justify-between mx-15">
          <h1 className="text-5xl  text-white mt-8 mb-1 ">Welcome <span className="text-purple-800">{username}</span>👋</h1>
          <h1 className="text-xl text-white mt-12">Account number:<span className="text-purple-600 ml-2 font-bold">{accountNumber}</span></h1>
        </div>
          {/* Cool Sidebar */}
        <main className="mx-5 gap-5 flex mt-5">
         <div className="">
            <div className="w-13 bg-[#181818] rounded-4xl flex flex-col items-center gap-3 p-3 mb-3 border-l-3 border-[#9101F5]">
              <Link href={"/internet"}><button className="p-2 focus:bg-[#a401f5] transition focus:text-white text-xl text-white rounded-full ">
                <FiWifi />
              </button></Link>
              <Link href={"/airtime"}><button className="p-2 focus:bg-[#a401f5] transition focus:text-white text-xl text-white rounded-full">
                <FiPhone />
              </button></Link>
              <Link href={"/transfer"}><button className="p-2 focus:bg-[#a401f5] transition focus:text-white text-xl text-white rounded-full">
                <FiDatabase />
              </button></Link>
            </div>
            <div className="w-13 bg-[#181818] rounded-4xl flex flex-col items-center gap-3 p-3 mb-3 border-l-3 border-[#9101F5]">
              <Link href={"/internet"}><button className="p-2 focus:bg-[#a401f5] transition focus:text-white text-xl text-white rounded-full">
                <FiTrendingUp />
              </button></Link>
              <Link href={"/airtime"}><button className="p-2 focus:bg-[#a401f5] transition focus:text-white text-xl text-white rounded-full">
                <FiSmartphone />
              </button></Link>
              <Link href={"/transfer"}><button className="p-2 focus:bg-[#a401f5] transition focus:text-white text-xl text-white rounded-full">
                <FiRepeat />
              </button></Link>
            </div>
            <div className="w-13 bg-[#181818] rounded-4xl flex flex-col items-center gap-3 p-3 mb-3 mt-68 border-l-3 border-[#9101F5]">
              <Link href={"/signin"}><button className="p-2 focus:bg-[#a401f5] transition focus:text-white text-xl text-white rounded-full">
                <FiLogOut />
              </button></Link>
            </div>
         </div>
         {/* body */}
        <div className="flex flex-1">
          <div>
            <div className="grid grid-cols-4 gap-3">
              <div className="col-span-2 ">

                <div className="bg-[#181818]  gap-2 rounded-3xl p-3 h-70 ">
                  <div className="flex justify-between">
                    <h1 className="text-2xl">Your Card</h1>
                    <button className="py-2 px-3 text-white bg-[#9101F5] rounded-full text-sm">Transaction</button>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-10">
                  <Image src={"/phil-pay.png"} height={300} width={300} alt="credit card"/>
                  <div className="bg-[#2D2D2D] rounded-xl p-3">
                    <h1 className="text-md">Total Balance</h1>
                    <h1 className="text-4xl mt-1">₦{balance}</h1>
                    <div className="flex justify-between mt-9">
                      <h1 className="text-gray-200">Cost</h1>
                      <button className="bg-[#525152] px-3 py-1 rounded-full">- 0.00</button>
                    </div>
                  </div>
                  </div>
                </div>

                {/* transactions */}
                <div className="bg-[#181818]  gap-2 rounded-3xl p-4 h-92 mt-3 overflow-y-auto" id="transaction">
                  <div className="flex justify-between">
                    <h1 className="text-2xl">Transaction History</h1>
                    <button className="text-sm px-4 py-2 rounded-full bg-[#9101F5]">Interval</button>
                  </div>

                    <table className="w-[100%] mt-4 ">
                      <thead className=" bg-[#2D2D2D] text-sm text-gray-300 rounded-full px-5">
                        <tr>
                          <td className="p-1">Trans-status</td>
                          <td className="p-1">Due Date</td>
                          <td className="p-1">Description</td>
                          <td className="p-1">Amount</td>
                          <td className="p-1">Status</td>
                        </tr>
                      </thead>
                      {/* <tbody className="text-sm">
                        <tr>
                          <td className="border-b border-gray-500 py-3">Eleanor Pena</td>
                          <td className="border-b border-gray-500 py-3">01-04-24</td>
                          <td className="border-b border-gray-500 py-3">VisaCard</td>
                          <td className="border-b border-gray-500 py-3">₦1200.00</td>
                          <td className="border-b border-gray-500 py-3 text-green-500">Complete</td>
                        </tr>
                      </tbody> */} 
                     <tbody className="">
                        {transactions.length === 0 && (
                          <tr>
                            <td colSpan="5" className="text-center py-4 text-gray-400">
                              No transactions yet
                            </td>
                          </tr>
                        )}

                        {transactions.map(tx => (
                          <tr key={tx.id} className="border-b border-gray-700 text-sm">
                            <td>{tx.type}</td>
                            <td>{new Date(tx.created_at).toLocaleDateString()}</td>
                            <td>{tx.description}</td>
                            <td>₦{Number(tx.amount).toFixed(2)}</td>
                            <td
                              className={
                                tx.status === "success"
                                  ? "text-green-500"
                                  : tx.status === "pending"
                                  ? "text-yellow-400"
                                  : "text-red-500"
                              }
                            >
                              {tx.status}
                            </td>
                          </tr>
                        ))}
                    </tbody>


                    </table>
                </div>
              </div>
            {/* wealtd */}
            <div className="col-span-2">
              <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#181818] rounded-3xl p-3 h-55 text-center border-l-3 border-[#9101F5]">
                    <div>
                    <h1 className="text-xl font-bold text-[#9101F5] p-1">Phil-wealth</h1>
                      <h1 className="text-4xl mt-1">₦{balance}</h1>
                      <div className="mt-10">
                        <h1 className="text-gray-200">Total amount saved </h1>
                        <button className="bg-[#525152] px-3 py-1 rounded-full mt-2">- 10%</button>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#181818] rounded-3xl p-3 h-55 text-center border-l-3 border-[#9101F5]">
                    <div>
                    <h1 className="text-xl font-bold text-[#9101F5] p-1">Phil-Borrow</h1>
                      <h1 className="text-4xl mt-1">₦{balance}</h1>
                      <div className="mt-10">
                        <h1 className="text-gray-200">Amount eligible to borrow.</h1>
                        <button className="bg-[#525152] px-3 py-1 rounded-full mt-2">+ 10%</button>
                      </div>
                    </div>
                  </div>
              </div>
              <div className=" col-span-2 gap-3 ">
                 <div className="bg-[#181818] rounded-xl p-3 mt-3 h-90 ">
                    <h2 className="text-lg mb-4 text-purple-400">
                      Weekly Balance Overview
                    </h2>
                    <BalanceChart />
                </div>
              </div>
              <div className=" col-span-2 gap-3 ">
                 <div className="grid grid-cols-3 mt-3 gap-3">
                    
                    <Link className='text-lg p-3 border border-l-5 text-white focus:ring-3 focus:ring-purple-500 focus:font-bold border-purple-500 rounded-xl flex justify-center gap-2' href={"/internet"}>
                      <FiWifi className="mt-1"/>
                      <h1>Purchase data</h1></Link>
                    
                    <Link className='text-lg p-3 border border-l-5 text-white focus:ring-3 focus:ring-purple-500 focus:font-bold border-purple-500 rounded-xl flex justify-center gap-2' href={"/airtime"}>
                      <FiPhone className="mt-1 "/>
                      <h1>Buy airtime</h1></Link>     
                    
                    <Link  className='text-lg p-3 border border-l-5 text-white focus:ring-3 focus:ring-purple-500 focus:font-bold border-purple-500 rounded-xl flex justify-center gap-2' href={"/transfer"}>
                      <FiCreditCard className="mt-1"/>
                      <h1>Bank transfer</h1></Link>
                </div>
                    
              </div>
            </div>
            </div>
          </div>
        </div>

        
        </main>

        {/* Footer */}
        <footer className="text-center text-xs text-gray-400 py-4 border-t mt-3 border-white/20">
          © 2026 MyBank App. All rights reserved.
        </footer>
      </div>
    </div>
    </>
  );
}

// Sidebar Link Component
function SidebarLink({ icon, label, href }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-purple-600/20 text-gray-300 hover:text-white"
    >
      {icon}
      {label}
    </Link>
  );
}

// Action Card Component
function ActionCard({ title, desc, button }) {
  return (
    <div className="bg-[#120b24] rounded-xl p-5 shadow-lg border border-white/10 hover:shadow-purple-600/20 transition">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-400 mb-4">{desc}</p>
      <button className="px-4 py-2 text-sm rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90">
        {button}
      </button>
    </div>
  );
}



