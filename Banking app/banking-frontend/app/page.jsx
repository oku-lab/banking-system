"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Lobster } from "next/font/google";

const lobster = Lobster({subsets: ['latin'], weight: "400"})
import {
  Code,
  Database,
  Shield,
  Zap,
  Search,
  ArrowRight,
  Github,
  Twitter,
  Linkedin,
} from "lucide-react";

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
import { toast } from "react-hot-toast";
import { useEffect, useRef } from "react";


export default function home() {
   const [alert, setAlert]=useState()
   const carouselRef = useRef(null);

   const clickToast=()=>{
    setAlert(toast.error("Please Sign-up first 😡"));
   }

  useEffect(() => {
    const container = carouselRef.current;
    let scrollAmount = 0;

    const interval = setInterval(() => {
      if (!container) return;
      scrollAmount += 1;
      container.scrollLeft = scrollAmount;
      if (scrollAmount >= container.scrollWidth / 2) {
        scrollAmount = 0;
      }
    }, 20);

    return () => clearInterval(interval);
    
  }, []);
  return (
    <>
    {/* <div className="min-h-screen bg-[#0b0614] text-white"> */}
    <div className="min-h-screen flex flex-col bg-[#0b0614] text-white">
      <section className="bg-cover bg-center min-h-screen">
       <div style={{backgroundImage:"url('/purplebg.png')"}}>
         <header className="flex justify-between items-center px-4 py-3 border-b-2 border-[#9101F5]  mx-3 mt-3 rounded-4xl backdrop-blur-md">
                  
          <Image src={"/philpayorg.png"} height={170} width={170} alt="logo"/>
            <div className="rounded-full text-">
              <ul className="flex justify-between gap-5"> 
                <Link onClick={clickToast} className="px-3 py-2 focus:bg-purple-800 focus:text-white text-white rounded-4xl" href={"#"}>Dashboard</Link>
                <Link onClick={clickToast} className="px-3 py-2 focus:bg-purple-800 focus:text-white text-white rounded-4xl" href={"/#"}>Buy_data</Link>
                <Link onClick={clickToast} className="px-3 py-2 focus:bg-purple-800 focus:text-white text-white rounded-4xl" href={"/#"}>Buy_airtime</Link>
                <Link onClick={clickToast} className="px-3 py-2 focus:bg-purple-800 focus:text-white text-white rounded-4xl" href={"/#"}>Transfer</Link>
                <Link onClick={clickToast} className="px-3 py-2 focus:bg-purple-800 focus:text-white text-white rounded-4xl" href={"#"}>Transactions</Link>
              </ul>
            </div>
        
            <div className="flex justify-between gap-2 text-white font-bold text-sm">
               <Link href={"/signup"} className="
                  relative px-4 py-2 rounded-full
                  border-b-2 active:border-purple-500
                  ">Sign Up</Link>
               <Link href={"/signin"} className="
                  relative px-4 py-2 rounded-full
                  bg-gradient-to-b from-purple-500 to-purple-700
                  text-white font-medium 
                  border border-purple-300/30
                  backdrop-blur-md">Sign In</Link>
            </div>
        </header>

        <div className="relative z-10 max-w-7xl mx-auto px-4 py-28 flex justify-between">
          <div className=" ">
            <p className="text-sm tracking-widest text-purple-400 mb-4">NEXT-GEN DIGITAL BANKING</p>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Bank Smarter. <span className="text-purple-400">Grow <br/> Faster.</span>
            </h1>
            <p className="mt-4 text-gray-300 max-w-lg">
              Secure payments, instant transfers, smart savings, and powerful analytics — all in one modern banking platform.
            </p>
            <div className="mt-8 flex gap-4">
              <button className="px-4 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 transition">Get Started</button>
              <button className="px-4 py-3 rounded-xl border border-purple-500/40 hover:bg-purple-500/10 transition">View Demo</button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-purple-600/20 blur-2xl rounded-3xl" />
            <img
              src="/iphone1.png"
              alt="Banking App"
              className=""
              height={650}
              width={650}
            />
          </div>
        </div>
      </div>
      <section className="relative bg-gradient-to-br from-[#280438] via-[#0f1b2e] to-[#280438] py-12 overflow-hidden">
        <div className="absolute inset-0 bg-purple-900/10" />
        <div className="relative max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-2xl font-semibold mb-12 text-center">
            Trusted by <span className="text-purple-500">200+ Leading</span> banking <br /> Companies <span className="text-purple-500">worldwide</span>.  
          </h2>

          <div ref={carouselRef} className="flex gap-4 overflow-x-hidden whitespace-nowrap">
            
            <div className="min-w-[300px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex justify-between gap-2   "><Image src={"/carousel/CBNimage1.jpg"} height={200} width={200} className="rounded-2xl" alt="carousel" /><p className="text-md">  <span className="text-xl font-bold">CBN</span><br/>Central<br/>Bank<br/>Nigeria</p></div>
            <div className="min-w-[300px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex justify-between"><Image src={"/carousel/flutterwave 1.png"} height={200} width={200} className="rounded-2xl" alt="carousel" /><p className="text-md">  <span className="text-xl font-bold">FW</span><br/>Flutter<br/>Wave</p></div>
            <div className="min-w-[300px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex justify-between"><Image src={"/carousel/Opay1.png"} height={200} width={200} className="rounded-2xl" alt="carousel" /><p className="text-md">  <span className="text-xl font-bold">OPAY</span><br/>Beyond<br/>Banking </p></div>
            <div className="min-w-[300px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex justify-between"><Image src={"/carousel/palmpay2.png"} height={200} width={200} className="rounded-2xl" alt="carousel" /><p className="text-md">  <span className="text-xl font-bold">PP</span><br/>Palm<br/>Pay</p></div>
            <div className="min-w-[300px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex justify-between"><Image src={"/carousel/paystack 1.png"} height={200} width={200} className="rounded-2xl" alt="carousel" /><p className="text-md">  <span className="text-xl font-bold">PS</span><br/>Pay<br/>Stack</p></div>

            <div className="min-w-[300px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex justify-between"><Image src={"/carousel/CBNimage1.jpg"} height={200} width={200} className="rounded-2xl" alt="carousel" /><p className="text-md">  <span className="text-xl font-bold">CBN</span><br/>Central<br/>Bank<br/>Nigeria</p></div>
            <div className="min-w-[300px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex justify-between"><Image src={"/carousel/flutterwave 1.png"} height={200} width={200} className="rounded-2xl" alt="carousel" /><p className="text-md">  <span className="text-xl font-bold">CBN</span><br/>Central<br/>Bank<br/>Nigeria</p></div>
            <div className="min-w-[300px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex justify-between"><Image src={"/carousel/Opay1.png"} height={200} width={200} className="rounded-2xl" alt="carousel" /><p className="text-md">  <span className="text-xl font-bold">CBN</span><br/>Central<br/>Bank<br/>Nigeria</p></div>
            <div className="min-w-[300px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex justify-between"><Image src={"/carousel/palmpay2.png"} height={200} width={200} className="rounded-2xl" alt="carousel" /><p className="text-md">  <span className="text-xl font-bold">CBN</span><br/>Central<br/>Bank<br/>Nigeria</p></div>
            <div className="min-w-[300px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex justify-between"><Image src={"/carousel/paystack 1.png"} height={200} width={200} className="rounded-2xl" alt="carousel" /><p className="text-md">  <span className="text-xl font-bold">CBN</span><br/>Central<br/>Bank<br/>Nigeria</p></div> 
            
          </div>
        </div>
      </section>
      <section className="py-23 flex justify-center items-center flex-col">
        <div className="bg-[#9f67b76f] p-2 rounded-full w-[120px] text-center">How it works</div> 
        <div className="text-5xl font-bold text-center mt-5">How you can<br /> start growing your wealth with<br/><span className="text-purple-500 text-center">Phil-pay <span className="text-white">banking</span>  system</span></div>
        <p className="text-gray-400 text-center text-sm my-5">By following the following steps you will know and understand that the steps <br /> you have to achieve to enjoy our system</p>
        {/* card */}
        <div className="grid grid-cols-3 gap-5 mx-5">
          <div className="p-7 rounded-2xl bg-gradient-to-br from-[#280438] via-[#0f1b2e] to-[#280438] flex justify-center flex-col items-center">
            <div className="px-3 py-1 rounded-full bg-[#ad9bb54a] w-[80px] text-center">Step 1</div>
             <p className="text-gray-400 text-center text-md mt-3">Then  ahead and click the sign-up button<br /> in the header and get started.</p>
              <Image src={"/untitled-1.png"} height={300} width={300} alt="checkbox" className="my-15"/>
              <button className="
                  relative w-[100%] py-2 rounded-full
                  bg-gradient-to-b from-[#0f1b2e] to-purple-500
                  text-white font-medium
                  border border-purple-300/30
                  backdrop-blur-md">Create an account</button>
          </div>
          <div className="p-7 rounded-2xl bg-gradient-to-br from-[#280438] via-[#0f1b2e] to-[#280438] flex justify-center flex-col items-center">
            <div className="px-3 py-1 rounded-full bg-[#ad9bb54a] w-[80px] text-center">Step 2</div>
             <p className="text-gray-400 text-center text-md mt-3">Then go ahead and login into your already<br /> created account.</p>
              <Image src={"/untitled-1.png"} height={300} width={300} alt="checkbox" className="my-15"/>
              <button className="
                  relative w-[100%] py-2 rounded-full
                  bg-gradient-to-b from-[#0f1b2e] to-purple-500
                  text-white font-medium
                  border border-purple-300/30
                  backdrop-blur-md">Login into your account</button>
          </div>
          <div className="p-7 rounded-2xl bg-gradient-to-br from-[#280438] via-[#0f1b2e] to-[#280438] flex justify-center flex-col items-center">
            <div className="px-3 py-1 rounded-full bg-[#ad9bb54a] w-[80px] text-center">Step 3</div>
             <p className="text-gray-400 text-center text-md mt-3">Finally choose any service that you would like <br />to transact with.</p>
              <Image src={"/untitled-1.png"} height={300} width={300} alt="checkbox" className="my-15"/>
              <button className="
                  relative w-[100%] py-2 rounded-full
                  bg-gradient-to-b from-[#0f1b2e] to-purple-500
                  text-white font-medium
                  border border-purple-300/30
                  backdrop-blur-md">Choose service an purchase</button>
          </div>
         
        </div>
      </section>
      <section>
        <div className="text-5xl font-bold text-center mt-5">Modern-<span className="text-purple-500">facilitated</span><br/> banking for <span className="underline">everyone</span> and every <br /><span className="underline">business</span></div>
        <p className="text-gray-400 text-center text-sm my-5 text-lg">Transforming the normal state of banking into a super secure and digtalize banking system for<br /> better transactions and user data safety.</p>
        <div>
          <div className="grid grid-cols-3 gap-8 mx-20 mb-10">
            <div className="flex justify-center items-center flex-col justify-center items-center flex-col p-7 rounded-2xl bg-gradient-to-br from-[#280438] via-[#0f1b2e] to-[#280438] flex-col">
              <FiDatabase className="text-5xl"/>
              <h1 className="text-2xl mt-5">Enjoy fast transactions.</h1>
              <p className="text-gray-400 mt-3 text-center m">With phil-pay, transactions are faster <br />and better with modern banking transaction system.</p>
            </div>
            <div className="flex justify-center items-center flex-col justify-center items-center flex-col p-7 rounded-2xl bg-gradient-to-br from-[#280438] via-[#0f1b2e] to-[#280438] flex-col">
              <FiDatabase className="text-5xl"/>
              <h1 className="text-2xl mt-5">Enjoy fast transactions.</h1>
              <p className="text-gray-400 mt-3 text-center m">With phil-pay, transactions are faster <br />and better with modern banking transaction system.</p>
            </div>
            <div className="flex justify-center items-center flex-col justify-center items-center flex-col p-7 rounded-2xl bg-gradient-to-br from-[#280438] via-[#0f1b2e] to-[#280438] flex-col">
              <FiDatabase className="text-5xl"/>
              <h1 className="text-2xl mt-5">Enjoy fast transactions.</h1>
              <p className="text-gray-400 mt-3 text-center m">With phil-pay, transactions are faster <br />and better with modern banking transaction system.</p>
            </div>
            
          </div>
        </div>
      </section>
      </section>

      {/* AUTO-SCROLL CAROUSEL SECTION */}

      {/* FEATURES SECTION */}
      {/* <section className="py-24 bg-[#0b0614]">
<div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-10">
<Feature title="Secure Accounts" text="Multi‑layer security, biometric login, and encrypted transactions." />
<Feature title="Automated Savings" text="Set rules that automatically grow your savings." />
<Feature title="24/7 Support" text="Human and AI‑powered support available anytime." />
</div>
</section> */}

    <footer className=" my-5 bg-black/20 border-2 border-black/50 shadow-[0_5px_30px_#9900a7] rounded-3xl py-12 mx-5">
      <hr className="text-gray-500 mx-10"/>
      <div className="mx-30">
      <div className="mt-5 flex gap-1">
        <Image src={"/phil-logo.png"} alt="logo" height={40} width={40}  className=""/>
        <div className="flex justify-center items-center">
          <h6 className="text-4xl font-bold mt-2">Phil-pay</h6>
        </div>
      </div>
      <p className="mt-3 text-md text-gray-300">Empowering teams with next-gen tools to make ideas clearer, smarter, and more impactful 🚀.</p>
      <div className="grid grid-cols-5">
        <div className="col-span-2">
          <h1 className="mt-2 font-bold text-lg">Contact Us:</h1>
          <div className="flex gap-2 mt-2">
            <Link href={"https://web.facebook.com/"}> <Image src={"/facebooky.png"} alt="logo" height={37} width={37}  className=""/> </Link>
            <Link href={"https://web.twitter.com/"}> <Image src={"/twittery.png"} alt="logo" height={37} width={37}  className=""/> </Link>
            <Link href={"https://web.instagram.com/"}> <Image src={"/instrgrammy.png"} alt="logo" height={37} width={37}  className=""/> </Link>
            <Link href={"https://web.whatsapp.com/"}> <Image src={"/whatsappy.png"} alt="logo" height={37} width={37}  className=""/> </Link>
          </div>
        </div>
        <div>
            <h6 className="text-white font-bold text-3xl text-center mt-5 font-italics">Company</h6>
            <div className="space-y-1 flex flex-col mt-3 text-md text-center text-gray-300">
              <Link href={"/about"}>Enterprises</Link>
              <Link href={"/about"}>Integrations</Link>
              <Link href={"/about"}>Changelog</Link>
            </div>
          </div>

          <div>
            <h6 className="text-white font-bold text-3xl text-center mt-5 font-italics">Materials</h6>
            <div className="space-y-1 flex flex-col mt-3 text-md text-center text-gray-300">
              <Link href={"/about"}>Tutorials</Link>
              <Link href={"/blog"}>Blog</Link>
              <Link href={"/contact"}>Support</Link>
            </div>
          </div>

          <div>
            <h6 className="text-white font-bold text-3xl text-center mt-5 font-italics">Navigation</h6>
            <div className="space-y-1 flex flex-col mt-3 text-md text-center text-gray-300">
              <Link href={"/home"}>Home</Link>
              <Link href={"/about"}>About</Link>
              <Link href={"/blog"}>Blog</Link>
              <Link href={"/contact"}>Contact</Link>
            </div>
          </div>
      </div>
      <div className="">
        <hr className="mt-3 text-gray-500"/>
        <div className=" mt-4 flex flex-col md:flex-row justify-between text-lg font-bold">
          <p>© 2025 karepoint. All rights reserved.</p>
          <div className="flex gap-4 font-bold">
            <span><Link href={""}>Privacy Policy</Link></span>
            <span><Link href={""}>Terms of Service</Link></span>
            <span><Link href={""}>Cookies</Link></span>
          </div>
        </div>
      </div>
    </div>
    </footer>
    </div>
      
    </>
  )
}
// function Feature({ title, text }) {
// return (
// <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-purple-500/40 transition">
// <h3 className="text-xl font-semibold mb-3">{title}</h3>
// <p className="text-gray-400">{text}</p>
// </div>
// );
// }


{/*<div className="">
        <div className="bg-cover bg-center min-h-screen" style={{backgroundImage:"url('/purplebg.png')"}}>
        <header className="flex justify-between items-center px-4 py-3 border-b-2 border-[#9101F5]  mx-3 mt-3 rounded-4xl backdrop-blur-md">
                  
          <Image src={"/philpayorg.png"} height={170} width={170} alt="logo"/>
            <div className="rounded-full text-">
              <ul className="flex justify-between gap-5"> 
                <Link onClick={clickToast} className="px-3 py-2 focus:bg-purple-800 focus:text-white text-white rounded-4xl" href={"/#d"}>Dashboard</Link>
                <Link onClick={clickToast} className="px-3 py-2 focus:bg-purple-800 focus:text-white text-white rounded-4xl" href={"/#"}>Buy_data</Link>
                <Link onClick={clickToast} className="px-3 py-2 focus:bg-purple-800 focus:text-white text-white rounded-4xl" href={"/#}>Buy_airtime</Link>
                <Link onClick={clickToast} className="px-3 py-2 focus:bg-purple-800 focus:text-white text-white rounded-4xl" href={"/#"}>Transfer</Link>
                <Link onClick={clickToast} className="px-3 py-2 focus:bg-purple-800 focus:text-white text-white rounded-4xl" href={"##ion"}>Transactions</Link>
              </ul>
            </div>
        
            <div className="flex justify-between gap-2 text-white font-bold text-sm">
               <button className="
                  relative px-4 py-2 rounded-full
                  border-b-2 active:border-purple-500
                  ">Sign Up</button>
               <button className="
                  relative px-4 py-2 ro2nded-full
                  bg-gradient-to-b from-purple-500 to-purple-700
                  text-white font-medium
                  border border-purple-300/30
                  backdrop-blur-md">Sign In</button>
            </div>
        </header>
        <div className="flex justify-center flex-col mt-8">
          <div>
            <p className="bg-[#a35fdb97] px-4 py-2 text-gray-100 rounded-full">Experience modern banking</p>
          </div>
          <div>Make payment easily, <span></span></div>
        </div>
        </div>
      </div>*/}
