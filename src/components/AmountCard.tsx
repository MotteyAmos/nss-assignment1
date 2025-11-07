import React from "react";
import { CgArrowsExchangeAltV } from "react-icons/cg";
export default function AmountCard() {
  return (
    <div className="bg-[#f6f5f8] border p-5 rounded-xl flex flex-col gap-3">
      <div className="flex justify-between ">
        <p className="font-semibold ">Amount</p>
        <p className="rounded-full bg-[#aef218] w-12 justify-center text-sm items-center flex">MAX</p>
      </div>
      <div className="flex justify-between items-center">
        <p className="font-bold text-2xl">
          0.098502<span className="text-sm font-normal text-[#a1a1a3] ml-3">ETH</span>
        </p>
        <p className="bg-[#4321ed] flex items-center justify-center w-9 rounded-lg h-9"><CgArrowsExchangeAltV size={20} color="white"/></p>
      </div>
      <p className="">~$239.39</p>
      <div className="border-t-2 flex justify-between py-2">
        <p className="text-[#a1a1a3]">Fee:00000436ETH</p>
        <p className="font-semibold tracking-tighter text-sm">Add fee to Amount</p>
      </div>
    </div>
  );
}
