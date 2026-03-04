"use client";
import { useState, useRef } from "react";

export default function PinModal({ isOpen, onClose, onConfirm }) {

  const [pin, setPin] = useState(["", "", "", "","",""]);
  const inputsRef = useRef([]);

  if (!isOpen) return null;

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

//   const handleSubmit = () => {
//   const finalPin = pin.join("");

//   if (finalPin.length !== 6) return;

//   // optional: validate PIN here or via onConfirm
//   onConfirm?.(finalPin);

//   // close pin modal
//   onClose();

//   // open success modal
//   setShowSuccess(true);
// };

const handleSubmit = () => {
  const finalPin = pin.join("");
  if (finalPin.length !== 6) return;

  onConfirm?.(finalPin);
};


  return (
    <>
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40">
      <div className="bg-black w-full max-w-md rounded-t-3xl p-6 animate-slideUp">
        <h2 className="text-center text-xl font-semibold text-purple-500 mb-4">
          Enter Transaction PIN
        </h2>

        <div className="flex justify-center gap-4 mb-6">
          {pin.map((digit, i) => (
            <input
              key={i}
              ref={(el) => (inputsRef.current[i] = el)}
              type="password"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(e.target.value, i)}
              className="w-12 h-12 text-center text-xl border-2 rounded-lg placeholder-black focus:border-purple-600 border-purple-500"
            />
          ))}
        </div>

        <button
          onClick={handleSubmit}
          className="w-full py-3 rounded-xl text-white bg-purple-500"
        >
          Confirm
        </button>

        <button
          onClick={onClose}
          className="w-full mt-3 text-gray-500  text-purple-500 py-3 rounded-xl"
        >
          Cancel
        </button>
      </div>
    </div>
    </>
  );
}
