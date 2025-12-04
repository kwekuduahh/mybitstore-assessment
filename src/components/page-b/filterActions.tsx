"use client";

import { Advertiser, Cryptocurrency, Currency, PaymentMethods } from "@/components/page-b/types";
import { TradeTypes } from "@/components/page-b/types";
import { useState, useEffect, useMemo } from "react";
import TradeTypeSelector from "@/components/page-b/filter-options/TradeTypeSelector";
import CryptoSelector from "@/components/page-b/filter-options/CryptoSelector";
import PaymentMethodFilter from "@/components/page-b/filter-options/PaymentMethodFilter";
import { Button } from "../ui/button";
import { RotateCw } from "lucide-react";
import { Select, SelectTrigger, SelectValue } from "../ui/select";
import SearchBar from "@/components/page-b/filter-options/SearchBar";

interface FilterActionsProps {
    advertisers: Advertiser[];
    onFilteredAdvertisersChange: (filtered: Advertiser[]) => void;
}
export default function FilterActions({ advertisers, onFilteredAdvertisersChange }: FilterActionsProps) {

    const [tradeType, setTradeType] = useState<TradeTypes>(TradeTypes.BUY);
    const [crypto, setCrypto] = useState<Cryptocurrency>(Cryptocurrency.USDT);
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethods>(PaymentMethods.ALL_PAYMENTS);
    const [amount, setAmount] = useState<string>("");
    const [currency, setCurrency] = useState<Currency>(Currency.GHS);
    const [resetFilters, setResetFilters] = useState(false);

    const filterAdvertisers = useMemo(() => {
        let filtered = [...advertisers];

        // Filter by trade type
        if (tradeType) {
            filtered = filtered.filter((advertiser) =>
                TradeTypes[advertiser.tradeType] === tradeType
            );
        }
        // Filter by cryptocurrency 
        if (crypto) {
            filtered = filtered.filter((advertiser) => Cryptocurrency[advertiser.cryptocurrency] === crypto)
        }

        // Filter by payment method
        if (paymentMethod !== PaymentMethods.ALL_PAYMENTS) {
            filtered = filtered.filter((advertiser) =>
                advertiser.payment.includes(paymentMethod as "MTN Mobile Money" | "Vodafone Cash" | "Airtel Money")
            );
        }

        // Filter by amount 
        // Check if advertiser has enough available quantity and amount is within reasonable limits
        if (amount) {
            const amountValue = parseFloat(amount);
            if (!isNaN(amountValue) && amountValue > 50 && amountValue < 400) {
                filtered = filtered.filter((advertiser) => {
                    // Filter by user's input amount
                    const minLimit = 50;
                    const maxLimit = 400;
                    return amountValue >= minLimit && amountValue <= maxLimit && advertiser.available >= amountValue;
                });
            }
        }

        return filtered;

    }, [advertisers, tradeType, crypto, paymentMethod, amount]);

    // Update the filtered advertisers
    useEffect(() => {
        onFilteredAdvertisersChange(filterAdvertisers);
    }, [filterAdvertisers, onFilteredAdvertisersChange]);

    // Reset the filters
    const handleRefresh = () => {
        setResetFilters(true);
        setTradeType(TradeTypes.BUY);
        setCrypto(Cryptocurrency.USDT);
        setPaymentMethod(PaymentMethods.ALL_PAYMENTS);
        setAmount("");
        setCurrency(Currency.GHS);
        setTimeout(() => {
            setResetFilters(false);
        }, 3000);
    }

    return (
        <div className="w-full space-y-6 mb-6">
            <div className="flex flex-wrap items-center gap-6">
                {/* Trade Type Selector */}
                <TradeTypeSelector tradeType={tradeType} setTradeType={setTradeType} />

                {/* Crypto Selector */}
                <CryptoSelector crypto={crypto} setCrypto={setCrypto} />
            </div>

            <div className="flex flex-wrap items-center gap-3">
                {/* Search Bar */}
                <SearchBar
                    amount={amount}
                    setAmount={setAmount}
                    currency={currency as keyof typeof Currency}
                    setCurrency={setCurrency as (currency: keyof typeof Currency) => void} />

                {/* Payment Method Filter */}
                <PaymentMethodFilter
                    paymentMethod={paymentMethod}
                    setPaymentMethod={setPaymentMethod} />

                {/* Refresh Button to reset the filters */}
                <Button
                    variant="outline"
                    size="default"
                    onClick={handleRefresh}
                    className="bg-transparent hover:bg-mbs-bg-secondary/20 border-mbs-font-secondary"
                    disabled={resetFilters}
                >
                    <span className={` ${resetFilters ? "text-mbs-font-secondary" : "text-mbs-font-primary"}`}>Refresh</span>
                    <RotateCw className={`w-4 h-4  ${resetFilters ? "animate-spin text-mbs-font-secondary" : "text-mbs-font-primary"}`} />
                </Button>

                {/* Filters Select */}
                <Select
                    value={''}
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Select Filters" />
                    </SelectTrigger>
                </Select>
            </div>
        </div>
    )
}