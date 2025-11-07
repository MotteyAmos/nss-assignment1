import { CircleCheck } from "lucide-react";
import React, { Dispatch, SetStateAction } from "react";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { Network } from "./NetWorkCards";

export default function NetworkSelectCard({
  title,
  subTitle,
  selectedNetwork,
  setSelectedNetwork
}: {
  title: Network;
  subTitle: string;
  selectedNetwork: Network;
  setSelectedNetwork:  Dispatch<SetStateAction<Network>>
}) {
  return (
    <div className={ ` ${selectedNetwork == title && "border border-[#aef31e]" } flex border flex-1 rounded-lg w-40 h-15 p-2 justify-between cursor-pointer`}
    onClick={()=>setSelectedNetwork(title)}
    >
      <div>
        <p className="font-bold">{title}</p>
        <p className="text-sm text-[#999999]">{subTitle}</p>
      </div>
      {selectedNetwork == title && (
        <div>
          <IoIosCheckmarkCircle size={18} color="#aef31e" />
        </div>
      )}
    </div>
  );
}
