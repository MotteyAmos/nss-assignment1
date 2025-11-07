import React from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "./ui/button";
import { MoveRight } from "lucide-react";
import SpiralSpinner from "./Spinner3D";

export default function () {
  return (
    <Card className="h-full bg-[#aef31f] w-full p-0 pb-1 border-none">
      <CardContent className="flex flex-col justify-between">
        <div>
          <SpiralSpinner />
        </div>
        <div className="flex flex-col items-center justify-center">
          <div className="">
            <p className="font-bold  text-xl tracking-tighter">The new update</p>
            <p className="text-sm text-center font-thin">version 3.2.0</p>
          </div>
          <Button className="rounded-full bg-black hover:bg-[#232124] " >
            Let's Go
            <MoveRight />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
