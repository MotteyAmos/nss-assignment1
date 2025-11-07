"use client"
import React, {useState} from 'react'
import NetworkSelectCard from './NetworkSelectCard'


export enum Network {
  ERC20 = "ERC20",
  ARETH = "ARETH",
  ZKSYNC = "ZKSYNC",
  OPTIMISM = "OPTIMISM",
}


export default function NetWorkCards() {
        const [selectedNetwork, setSelectedNetwork] = useState<Network>(Network.ERC20)
  return (
    <div className="flex flex-wrap  justify-between gap-2">
            <NetworkSelectCard title={Network.ERC20} subTitle="Etherium" selectedNetwork={selectedNetwork} setSelectedNetwork={setSelectedNetwork}/>
            <NetworkSelectCard title={Network.ARETH} subTitle="Arbitrum" selectedNetwork={selectedNetwork} setSelectedNetwork={setSelectedNetwork}/>
            <NetworkSelectCard title={Network.ZKSYNC} subTitle="ZksyncEra" selectedNetwork={selectedNetwork} setSelectedNetwork={setSelectedNetwork}/>
            <NetworkSelectCard title={Network.OPTIMISM} subTitle="Optimism" selectedNetwork={selectedNetwork} setSelectedNetwork={setSelectedNetwork}/>


        </div>
  )
}
