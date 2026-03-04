"use client"
import React from 'react'

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";
toast.success("welcome to our C-C🎉");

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


export default function page() {
  return (
    <div className="min-h-screen bg-[#000000] text-white">
      <div className="flex-1 flex flex-col">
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
                <div className="bg-[#181818] p-3 rounded-full"> <FiSearch /></div>
                <div className="bg-[#181818] p-3 rounded-full"><Link href={"/"}><FiHome /></Link></div>
                <div className="customer"><Image src={"/customer.jpg"} height={40} width={40} className="rounded-full" alt="customer care"/></div>
              </div>
            </header>


            <main className='mt-10 mx-2'>
              <div className='flex justify-between'>
                <div>
                  <div className=' text-lg bg-gradient-to-t from-[#0f044b6c] to-[rgba(0, 0, 0, 0.356)] p-2 rounded-xl'><span className='rounded-full bg-gradient-to-t from-[rgba(245, 5, 5, 0.356)] to-[#0f044b6] border p-2'>❓</span> Contact Us</div>
                </div>
                <div>

                </div>
              </div>
            </main>
            </div>
        </div>
  )
}
