import { Search, Settings, BellDot, ArrowUp, DollarSign } from "lucide-react";
import Image from "next/image";
import React from "react";
import { IoIosCheckmarkCircle } from "react-icons/io";
import TokenCard from "./TokenCard";

export default function WalletSideBar() {
  return (
    <div className="bg-[#f6f5f7] p-3 mt-8 md:mt-0 h-full max-w-full overflow-auto xl:pt-8 xl:fixed xl:top-0 xl:right-0 xl:w-[28%] xl:px-10">
      <div className="flex justify-between">
        <div className="flex gap-4">
          <Search size={15} />
          <Settings size={15} />
          <BellDot size={15} />
        </div>
        <div className="bg-transparent">
          <Image
            src="/avatar.png"
            alt="avatar"
            width={40}
            height={15}
            className="bg-transparent"
          />
        </div>
      </div>

      <div>
        <div className="font-semibold">Total Balance</div>
        <div className="text-3xl font-bold">$19,280.01</div>
        <div className="flex text-[#66cd90] items-center text-[11px] font-light tracking-tight ">
          <ArrowUp size={15} color="#66cd90" />{" "}
          <DollarSign size={12} color="#66cd90" />
          20,80 . 1,005%
        </div>
      </div>

      <div className="mt-5 xl:mt-15 border-t-2 ">
        <div className="flex justify-between  p-5">
          <div className="flex gap-1">
            <p className="font-bold">Token</p>
            <p className="text-[#b3b4b1]">NFTs</p>
          </div>

          <p className="flex bg-white rounded-full pr-1 text-sm">
            <IoIosCheckmarkCircle size={25} color="#aef31e" className="ml-[-5px]" />
            Hide Small Balance
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <TokenCard
          title="ETH"
          icon="ethereum.png"
          eth1="4008.95"
          rate="+1,05%"
          eth2="0.6354"
          cash="2,580.20"
        />
         <TokenCard
          title="FLOW"
          icon="flow.png"
          eth1="1,61790323"
          rate="-7,65%"
          eth2="580.03"
          cash="6,183.30"
        />
         <TokenCard
          title="XRP"
          icon="xrp.png"
          eth1="0.6980"
          rate="+1,42%"
          eth2="35334.34"
          cash="2,580.20"
        />
         <TokenCard
          title="DOT"
          icon="dot.png"
          eth1="1.0006"
          rate="+0,12%"
          eth2="985.90"
          cash="4,501,45"
        />
         <TokenCard
          title="BNB"
          icon="bnb.png"
          eth1="1.0006"
          rate="+1,07%"
          eth2="12.6354"
          cash="34,580.20"
        />

         <TokenCard
          title="XLM"
          icon="xlm.png"
          eth1="2.0453"
          rate="+0.04%"
          eth2="12.04"
          cash="2,580.20"
        />
         <TokenCard
          title="USDT"
          icon="usdt.png"
          eth1="0.00.95"
          rate="+0,05%"
          eth2="3.6354"
          cash="2,580.20"
        />
         <TokenCard
          title="LTC"
          icon="ltc.png"
          eth1="10006.95"
          rate="+0,05%"
          eth2="87.6354"
          cash="5,580.20"
        />

      </div>
    </div>
  );
}
