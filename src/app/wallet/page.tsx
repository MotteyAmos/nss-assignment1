import SpiralSpinner from "@/components/Spinner3D";
import WalletPageMainBoard from "@/components/WalletPageMainBoard";
import WalletSideBar from "@/components/WalletSideBar";
import { ArrowUp } from "lucide-react";
import Image from "next/image";
import React from "react";

export default function WalletPage() {
  return (
    <div className="flex flex-col xl:flex-row  h-full ">
      <div className="max-w-full lg:flex-7/12  ">
        <WalletPageMainBoard />
      
      </div>
      <div className="lg:flex-3/12">
      <WalletSideBar />

      </div>
    </div>
  );
}
