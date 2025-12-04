import Image from "next/image";
import { Card, CardContent } from "../ui/card";

export default function HowToBuy() {

    const howToBuySteps = [
        {
            title: "Create an account",
            image: "/register.png",
            description: "Create an account on My Bit Store",
        },
        {
            title: "Verify KYC and Add payment method",
            image: "/account-verification.png",
            description: "Verify your email to activate your account",
        },
        {
            title: "Fund Account",
            image: "/buy_sell_art.svg",
            description: "Buy Bitcoin at the best price in the market",
        },
    ];
    return (
        <>
            <h2 className="text-2xl md:text-4xl mb-4 text-center md:text-left">How To Buy</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {howToBuySteps.map((step) => (
                    <Card key={step.title} className="bg-mbs-font-secondary/15 rounded-lg border-none">
                        <CardContent className="flex flex-col items-center justify-center gap-4 ">
                            <Image src={step.image} alt={step.title} width={150} height={100} className="w-full h-64 object-contain" />
                            <h3 className="text-xl md:text-2xl font-medium text-mbs-font-primary text-center">{step.title}</h3>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </>
    )
}