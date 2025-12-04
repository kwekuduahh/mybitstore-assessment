"use client";

import { useState } from "react";
import AdvertisersTable from "@/components/page-b/AdvertisersTable";
import FilterActions from "@/components/page-b/filterActions";
import { Advertiser } from "@/components/page-b/types";
import Image from "next/image";
import mockAdvertisers from "@/json/advertisers.json";

export default function P2PTradeContent() {

    const [filteredAdvertisers, setFilteredAdvertisers] = useState<Advertiser[]>(mockAdvertisers as Advertiser[]);

    return (
        <div className="w-full py-12 md:px-6 space-y-6">
            <div className="flex flex-col-reverse md:flex md:flex-row md:items-center md:justify-between bg-mbs-font-secondary/10 rounded-lg p-4">
                <div className="flex flex-col items-start justify-center gap-y-2 w-full">
                    <h1 className="text-2xl md:text-4xl">Explore 2000+ P2P Offers</h1>
                    <p className="text-sm md:text-lg text-mbs-font-secondary">Using Various Payment Methods.</p>
                </div>
                <div className="flex items-center justify-end w-full">
                    <Image src="/buy_sell_art.svg" loading="lazy" alt="Buy & Sell Bitcoin" width={150} height={150} className="w-full md:w-24 max-h-72 h-auto" />
                </div>
            </div>

            {/* Filter Actions Component */}
            <FilterActions advertisers={mockAdvertisers as Advertiser[]} onFilteredAdvertisersChange={setFilteredAdvertisers} />

            {/* Table Component with P2P Advertisers */}
            <div className="w-full">
                <AdvertisersTable advertisers={filteredAdvertisers} />
            </div>
        </div>
    );
}

