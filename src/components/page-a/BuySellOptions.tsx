"use client";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useState } from "react";
import BuyForm from "./BuyingCrypto/BuyForm";

export default function BuySellOptions() {
    const [activeTab, setActiveTab] = useState<"buy" | "sell">("buy");

    return (
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as "buy" | "sell")}>
            <TabsList className="gap-2.5 w-full md:w-fit">
                <TabsTrigger value="buy">Buy</TabsTrigger>
                <TabsTrigger value="sell">Sell</TabsTrigger>
            </TabsList>
            <TabsContent value="buy">
                <div className="w-full py-12">
                    <BuyForm />
                </div>
            </TabsContent>
            <TabsContent value="sell">
                <div className="w-full py-12">
                    <h2 className="text-2xl md:text-4xl font-bold">Sell</h2>
                </div>
            </TabsContent>
        </Tabs>
    )
}