import { Select, SelectContent, SelectTrigger, SelectValue, SelectItem } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Currency } from "@/components/page-b/types";
import { Button } from "@/components/ui/button";
import { useState } from "react";


interface SearchBarProps {
    amount: string;
    setAmount: (amount: string) => void;
    currency: keyof typeof Currency;
    setCurrency: (currency: keyof typeof Currency) => void;
}


export default function SearchBar({ amount, setAmount, currency, setCurrency }: SearchBarProps) {

    const [search, setSearch] = useState<{
        amount: string;
        currency: keyof typeof Currency;
    }>({
        amount: amount,
        currency: currency,
    });


    return (
        <>
            {/* Filter Controls Row */}
            <div className="flex flex-wrap items-center gap-3">
                {/* Amount Input with Currency Selector */}
                <div className="flex items-center gap-2 bg-black/20 rounded-md px-3 py-0.5 max-w-xs flex-1 md:flex-initial">
                    <Input
                        type="text"
                        placeholder="Enter Amount"
                        value={search.amount}
                        onChange={(e) => setSearch({ ...search, amount: e.target.value })}
                        className="border-0 bg-transparent text-white placeholder:text-white/50 focus-visible:ring-0 focus-visible:ring-offset-0 p-0 h-auto"
                    />
                    <Select value={currency} onValueChange={(value) => setCurrency(value as keyof typeof Currency)}>
                        <SelectTrigger className="border-0 bg-transparent text-white hover:bg-transparent focus:ring-0 w-fit p-0 h-auto gap-1">
                            <div className="flex items-center gap-1">
                                <SelectValue placeholder={currency} />
                            </div>
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value={Currency.GHS}>GH¢</SelectItem>
                            <SelectItem value={Currency.USD}>USD</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button variant="ghost" size="default" className="bg-transparent hover:bg-mbs-bg-secondary/20 text-mbs-primary hover:cursor-pointer hover:text-mbs-font-primary/80"
                        onClick={() => {
                            setSearch(
                                {
                                    ...search,
                                    currency: search.currency
                                }
                            )
                            setAmount(search.amount)
                        }}
                    >
                        Search
                    </Button>
                </div>
            </div>
        </>
    );
}
