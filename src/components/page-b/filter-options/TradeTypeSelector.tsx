'use client'
import { Tabs, TabsTrigger, TabsList } from "@/components/ui/tabs";
import { TradeTypes } from "@/components/page-b/types";

interface TradeTypeSelectorProps {
    tradeType: TradeTypes;
    setTradeType: (tradeType: TradeTypes) => void;
}

export default function TradeTypeSelector({ tradeType, setTradeType }: TradeTypeSelectorProps) {

    return (
        <div>
            <Tabs
                value={tradeType}
                onValueChange={(value) =>
                    setTradeType(value as TradeTypes)
                }
            >
                <TabsList
                    className="bg-transparent border border-white/20 p-1 h-auto flex items-center gap-2">
                    <TabsTrigger
                        value={TradeTypes.BUY}
                        className={`border-none px-4 py-2 rounded-xs 
                    ${tradeType === TradeTypes.BUY
                                ? "bg-[#2caf88] text-white rounded-sm"
                                : "text-white hover:bg-mbs-bg-secondary border-white/20"
                            }`
                        }
                        onClick={() =>
                            setTradeType(TradeTypes.BUY)
                        }
                    >
                        {TradeTypes.BUY}
                    </TabsTrigger>
                    <TabsTrigger
                        value={TradeTypes.SELL}
                        className={`border-none px-4 py-2 rounded-xs 
                    ${tradeType === TradeTypes.SELL
                                ? "bg-red-600 text-white rounded-sm"
                                : "text-white hover:bg-mbs-bg-secondary border-white/20"
                            }`
                        }
                        onClick={() =>
                            setTradeType(TradeTypes.SELL)
                        }
                    >
                        {TradeTypes.SELL}
                    </TabsTrigger>

                </TabsList>
            </Tabs>
        </div>
    )
}