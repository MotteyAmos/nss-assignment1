import React from "react";
import Image from "next/image";
import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react";
import { Button } from "./ui/button";
import { TfiBarChart } from "react-icons/tfi";
import { PiInfo } from "react-icons/pi";
import NetworkSelectCard from "./NetworkSelectCard";
import NetWorkCards from "./NetWorkCards";
import AmountCard from "./AmountCard";
import AddressCard from "./AddressCard";

export default function WalletPageMainBoard() {
  return (
    <div className="px-2 md:px-5 py-0 md:py-8  flex flex-col gap-3 md:gap-5">
      <div className="flex justify-between ">
        <div className="flex gap-2">
          <Image
            src="/ethereum.png"
            width={50}
            height={4}
            alt="ethereum icon"
            className="scale-70"
          />
          <p className="flex flex-col">
            <span className="font-sm text-sm md:font-bold ">ETH</span>
            <span className="flex text-sm gap-1 text-[#b1b1b1]">
              Ethereum <span className="text-[#70c396]">+0.023%</span>
              <ArrowUp color="#70c396" size={18} />
            </span>
          </p>
        </div>
        <p className="flex flex-col">
          <span className="text-black font-bold">2.06354</span>
          <span className="text-[#b1b1b1] text-sm text-right">$5,335</span>
        </p>
      </div>

      <div className="flex justify-between ">
        <p className="flex gap-3">
          <Button className="text-black  rounded-full w-25">
            Send <ArrowUpRight />{" "}
          </Button>
          <Button
            className="text-black bg-none rounded-full w-25"
            variant="outline"
          >
            Receive <ArrowDown />{" "}
          </Button>
        </p>
        <p className="flex gap-2">
          <span className="bg-[#f6f6f6] rounded-lg w-9 flex justify-center items-center">
            <TfiBarChart />
          </span>
          <span className="bg-[#f6f6f6] rounded-lg w-9 flex justify-center items-center">
            <PiInfo />
          </span>
        </p>
      </div>

      <div>
        <p className="font-semibold pb-4">Choose network</p>
        <NetWorkCards />
      </div>

      <div>
        <AmountCard />
      </div>
      <div>
        <AddressCard />
      </div>
      <div>
        <p className="font-semibold">Receive Amount</p>
        <div className="flex justify-between gap-4">
          <p className="font-semibold text-3xl">
            0.0982495 <span className="font-normal text-sm text-[#b1b1b1]">ETH</span>
          </p>
          <Button className="text-black  rounded-full w-25">
            Send <ArrowUpRight />{" "}
          </Button>
        </div>
      </div>
    </div>
  );
}
