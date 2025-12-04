import { Metadata } from "next";
import P2PTradeContent from "@/components/page-b/P2PTradeContent";

export const metadata: Metadata = {
    title: "P2P Trade",
    description: "Trade Bitcoin directly with other users in a secure and transparent way.",
};

export default function P2PTrade() {
    return (
        <div className="section-box flex flex-1 grow">
            <main className="flex items-start justify-start w-full px-6 md:px-0">
                <P2PTradeContent />
            </main>
        </div>
    );
}
