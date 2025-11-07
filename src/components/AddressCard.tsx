"use client";
import React, { useEffect, useRef, useState } from "react";
import { CgArrowsExchangeAltV } from "react-icons/cg";
import { Input } from "./ui/input";
import { ArrowUpRight, SquareUserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
export default function AddressCard() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  
  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;

    // When input gains focus
    const handleFocus = () => setIsFocused(true);

    // When input loses focus
    const handleBlur = () => setIsFocused(false);

    input.addEventListener("focus", handleFocus);
    input.addEventListener("blur", handleBlur);

    // Cleanup
    return () => {
      input.removeEventListener("focus", handleFocus);
      input.removeEventListener("blur", handleBlur);
    };
  }, []);
  return (
    <div className={`bg-[#f6f5f8] border p-5 rounded-xl flex flex-col gap-3 `}>
      <p className="font-semibold ">
        Address <span className="text-[#a1a1a3] ml-5">Link</span>
      </p>

      <p className= {`rounded-full flex border items-center justify-center p-2 ${isFocused &&"border-[#aef31f]"}`}>
        <Input
          ref={inputRef}
          placeholder="Recipient address"
          className="border-none  outline-none file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base transition-[color,box-shadow] file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus:outline-none focus:ring-0 focus:border-transparent focus-visible:ring-0 focus-visible:border-transparent shadow-none"
        />
        <SquareUserRound />
        <Image src="/barcode.png" width={25} height={10} alt="barcode" />
      </p>

      <p className="bg-[#eceaf8] rounded-sm p-5 text-[#85848e] text-sm">
        Send only ETH Ethereum (ERC20) to this address. Sending other assets may
        result in loss.{" "}
        <Link href="#" className="text-[#4634a7] underline ">
          Support
        </Link>
      </p>
    </div>
  );
}
