import AccountSetupSteps from "@/components/page-a/HowToBuy";
import BuySellOptions from "@/components/page-a/BuySellOptions";
import FAQs from "@/components/page-a/FAQs";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Buy & Sell",
  description: "Buy & Sell Bitcoin at the best price in the market",
};

export default function BuySell() {
  return (
    <div className="flex flex-1 grow">
      <main className="flex flex-col items-start justify-between w-full px-6 md:px-0">
        <div className="section-box w-full py-12 space-y-6">
          <div className="flex flex-col-reverse md:flex md:flex-row md:items-center md:justify-between w-full">
            <div className="flex flex-col items-start justify-center gap-y-2 w-full">
              <h1 className="text-2xl md:text-4xl">Just Click To Buy</h1>
              <p className="text-sm md:text-lg text-mbs-font-secondary">Using Various Payment Methods.</p>
            </div>
            <div className="flex items-center md:items-center justify-end w-full px-4 md:px-0">
              <Image src="/buy_sell_art.svg" loading="lazy" alt="Buy & Sell Bitcoin" width={150} height={100} className="w-full md:w-40 h-auto max-h-72" />
            </div>
          </div>

          {/* Tabs Component with Buy and Sell tabs */}
          <BuySellOptions />
        </div>
        <div className="section-box w-full py-8 md:py-16">
          <AccountSetupSteps />
        </div>
        <div className="w-full h-px bg-gray-50/10" />

        <div className="section-box w-full py-8 md:py-16">
          <FAQs />
        </div>
      </main>
    </div>
  );
}
