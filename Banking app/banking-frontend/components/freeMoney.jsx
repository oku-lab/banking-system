"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useState,useEffect } from "react";

export default function freeMoney({ isOpen, onClose }) {
  if (!isOpen) return null;
  const [username, setUsername] = useState("User");
  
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

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80">
      {/* Modal */}
      <div className="bg-gradient-to-t from-white to-purple-800 border-b-6 border-[#7709ED] w-full sm:max-w-md rounded-t-3xl rounded-3xl p-5 animate-slideUp flex justify-center flex-col">
        <h1 className="text-center" style={{fontSize:"160px"}}>🎁</h1>
        <h1 className="mt-5 text-4xl text-black font-bold text-center">Congratulations!!!<br/>🎀🎉🎀</h1>
        <p className="text-lg mt-2 text-center text-gray-900 mt-2"> <span className="font-bold underline">{username}</span> You have been credit ₦50,000 as<br /> your registration bonus.</p>
            <div className="text-center">

                <button onClick={onClose} className="px-20 py-3 text-white mt-3 rounded-3xl bg-gradient-to-t from-[#7709ED] to-blue-800 border">Start purchase.</button>

            </div>
      </div>
    </div>
  );
}
