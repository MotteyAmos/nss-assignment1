import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Bell, BriefcaseBusiness, LogOut, WalletMinimal } from "lucide-react";
import { RxDashboard } from "react-icons/rx";
import { FaExchangeAlt } from "react-icons/fa";
import { AiTwotoneShop } from "react-icons/ai";
import Link from "next/link";
import SidebarCard from "./SidebarCard";
import { IoNewspaperOutline } from "react-icons/io5";
import { LiaSlidersHSolid } from "react-icons/lia";
import Image from "next/image";

const items = [
  {
    title: "Dashboard",
    url: "#",
    icon: RxDashboard,
  },
  {
    title: "Wallet",
    url: "wallet",
    icon: WalletMinimal,
  },
  {
    title: "Trade",
    url: "#",
    icon: BriefcaseBusiness,
  },

  {
    title: "Exchange",
    url: "#",
    icon: FaExchangeAlt,
  },
  {
    title: "Notification",
    url: "#",
    icon: Bell,
  },
  {
    title: "Marketplace",
    url: "#",
    icon: AiTwotoneShop,
  },
];
export function AppSidebar() {
  return (
    <Sidebar className="text-white bg-black py-8 ">
      <SidebarHeader className="flex flex-row font-bold gap-[5] text-white items-center">
        <Image src="/logo.png" width={40} height={10} alt="logo"/>
        <span >X</span>Wallet
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="hover:bg-[#232124] hover:text-white">
                    <Link href={item.url} className="text-white">
                      <item.icon />
                      <span>{item.title}</span>
                      {
                        item.title === "Notification" && (
                            <span className="absolute right-2 rounded-full bg-blue-600 w-[1.2rem] h-[1.2rem] flex justify-center items-center">4</span>
                        )
                      }
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup className="flex-1">
            <SidebarCard/>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter >
        <SidebarMenu>
           <SidebarMenuButton asChild className="hover:bg-[#232124] hover:text-white">
                    <Link href="#" className="text-white">
                      <IoNewspaperOutline />
                      <span  >News</span>
                    </Link>
                  </SidebarMenuButton>
                  <SidebarMenuButton asChild className="hover:bg-[#232124] hover:text-white">
                    <Link href="#" className="text-white">
                      <LiaSlidersHSolid  />
                      <span>Settings</span>
                    </Link>
                  </SidebarMenuButton>
                  <SidebarMenuButton asChild className="hover:bg-[#232124] hover:text-white">
                    <Link href="#" className="text-white">
                      <LogOut/>
                      <span>Log Out</span>
                    </Link>
                  </SidebarMenuButton>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
