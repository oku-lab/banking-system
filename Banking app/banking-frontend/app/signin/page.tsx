"use client";
import Link from "next/link";
import Image from "next/image";
import nature from "@/public/money.png";
import { useState } from "react";

export default function LoginPage() {
   const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("Logging in...");

    try {
      const res = await fetch("http://localhost/bank_api/auth/login.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (data.success) {
        console.log("LOGIN RESPONSE:", data);

        localStorage.setItem("user", JSON.stringify(data.user));

        console.log("SAVED USER:", localStorage.getItem("user"));

        window.location.href = "/dashboard";
      }
 else {
        setMessage(data.message);
      }

    } catch (error) {
      setMessage("Server error. Is XAMPP running?");
    }
  };

  return (
    <div
      className="min-h-screen relative flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/gear.jpg')" }}
    >
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* LOGIN CARD */}
      <div className="relative z-10 w-[900px] h-[520px] rounded-2xl flex justify-between overflow-hidden shadow-2xl bg-[#0d0618a2] shadow-[0_0_40px_rgba(255,255,255,0.30)]">
        {/* RIGHT SECTION */}
        <div className="flex items-center  w-1/2">
          <div>
            <h1 className="text-5xl text-center font-bold text-white ml-5 font-lobster mb-5">
            WELCOME BACK 👋!
          </h1><div className="flex justify-center"><hr className="w-[150px] mb-20 " /></div>

          <p className="mb-8 text-xl text-center text-gray-400">
            Don&apos;t have an account?{" "}
            <span className="text-[#a401f5] cursor-pointer hover:underline">
              <Link href={"./signup"}>Sign up</Link>
            </span>
          </p>
          </div>
        </div>


        {/* LEFT SECTION */}
        <div className="flex flex-col justify-center px-10 ">
          <div className="p-5 bg-[#ffffff20] rounded-2xl">
            <h1 className="text-5xl text-white text-center text-bold- mb-10">Sign <span className="underline">In</span></h1>


            {/* Username */}
            <form onSubmit={handleSubmit}>
                <label className="text-sm text-gray-300">Username</label><br />
                <input name="username"
                onChange={handleChange}
                  type="text"
                  placeholder="Enter your name..."
                  className="
                  w-[350px] h-12 mt-3 mb-4 px-4 rounded-full
                  bg-transparent border-2 border-[#a401f5]
                  text-white placeholder-gray-500
                  focus:outline-none focus:ring-2 focus:ring-[#a401f5] "
                />

              {/* Password */}
                <label className="text-sm text-gray-300">Password</label><br />
                <input name="password"
                onChange={handleChange}
                  type="password"
                  placeholder="••••••••"
                  className="
                  w-[350px] h-12 mt-3 mb-5 px-4 rounded-full
                  bg-transparent border-2 border-[#a401f5]
                  text-white placeholder-gray-500
                  focus:outline-none focus:ring-2 focus:ring-[#a401f5]
                "
                />

              {/* Remember / Forgot */}
              <div className="flex items-center justify-between text-sm text-gray-400 mb-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input name="" type="checkbox" className="accent-[#a401f5]" />
                  Remember me
                </label>
                <span className="text-[#bb34ff] cursor-pointer hover:underline">
                  Forgot password?
                </span>
              </div><br />
              {message && <p className="text-white">{message}</p>}

              {/* Button */}
              <button name="submit"
                className="
                w-full py-2 rounded-full
                text-white font-semibold
                hover:opacity-90 transition bg-gradient-to-t from-[#a401f5] to-blue-800
              "
              >
                Submit
              </button>
            </form>
          
        </div>
      </div>
        
      </div>
    </div>
  );
}
//  <form method="post" onSubmit={handleSubmit}>
//             <label className="text-sm text-gray-300">Username</label>
//             <input
//               type="text"
//               onChange={handleChange}
//               placeholder="Enter your name..."
//               className="
//                 w-[350px] h-12 mt-3 px-4 rounded-full
//                 bg-transparent border-2 border-[#a401f5]
//                 text-white placeholder-gray-500
//                 focus:outline-none focus:ring-2 focus:ring-[#a401f5]
//                 mb-4
//               "/>

//           {/* Password */}
//             <label className="text-sm text-gray-300">Password</label>
//             <input
//               type="password"
//               onChange={handleChange}
//               placeholder="••••••••"
//               className="
//                 w-[350px] h-12 mt-3 px-4 rounded-full
//                 bg-transparent border-2 border-[#a401f5]
//                 text-white placeholder-gray-500
//                 focus:outline-none focus:ring-2 focus:ring-[#a401f5] mb-5
//               "
//             />
//           </div>

//           {/* Remember / Forgot */}
//           <div className="flex items-center justify-between text-sm text-gray-400 mb-6">
//             <label className="flex items-center gap-2 cursor-pointer">
//               <input type="checkbox" className="accent-[#a401f5]" />
//               Remember me
//             </label>
//             <span className="text-[#bb34ff] cursor-pointer hover:underline">
//               Forgot password?
//             </span>
//           </div>

//           {/* Button */}
//           <button
//             className="
//               w-full py-2 rounded-full
//               text-white font-semibold
//               hover:opacity-90 transition bg-gradient-to-t from-[#a401f5] to-blue-800
//             "
//           >
//             Submit
//           </button>
//           </form>
          