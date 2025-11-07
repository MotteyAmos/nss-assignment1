import { ArrowUp, DollarSign } from "lucide-react";
import Image from "next/image";
import React from "react";

interface IProps {
    title:string,
    icon:string,
    eth1:string,
    rate:string,
    eth2:string,
    cash:string
}

export default function TokenCard({title,icon, eth1, rate, eth2,cash}:IProps) {
  return (
    <div className="bg-transparent hover:bg-white cursor-pointer flex justify-between p-2 rounded-lg">
      <div className="flex gap-2">
        <Image src={"/"+icon} alt="ethereum" width={50} height={10} className="bg-transparent" />
        <div>
          <p className="text-sm">{title}</p>
          <p className="flex text-sm  text-[#6e6d72]  ">
            {eth1}
            <span className="text-[#66cd90] flex items-center">
              {rate} <ArrowUp size={15} color="#66cd90" />
            </span>
          </p>
        </div>
      </div>

      <div className="flex">
        
        <div className="">
          <p className="font-bold">{eth2}</p>
          <p className="flex text-[#6e6d72] items-center justify-center ">
            <DollarSign color="#6e6d72" size={12} />
            {cash}
          </p>
        </div>
      </div>
    </div>
  );
}
