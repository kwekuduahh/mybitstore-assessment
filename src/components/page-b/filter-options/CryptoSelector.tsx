import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Cryptocurrency } from "@/components/page-b/types";
import Image from "next/image";

interface CryptoSelectorProps {
    crypto: Cryptocurrency;
    setCrypto: (crypto: Cryptocurrency) => void;
}
export default function CryptoSelector({ crypto, setCrypto }: CryptoSelectorProps) {

    const cryptoIcons = {
        USDT: "/usdt-com.svg",
        BTC: "/bitcoin-com.svg",
        ETH: "/eth-com.svg",
    };

    return (
        <div className="w-fit min-w-[200px]">
            <RadioGroup defaultValue={crypto} onValueChange={(value) => setCrypto(value as Cryptocurrency)}>
                <div className="flex items-center space-x-2">
                    <Label htmlFor={Cryptocurrency.USDT} className={`text-sm text-mbs-font-secondary px-6 h-14 rounded-md ${crypto === Cryptocurrency.USDT ? 'bg-black/20' : " border border-mbs-font-secondary"}`}
                        onClick={() => setCrypto(Cryptocurrency.USDT)}
                    >
                        <RadioGroupItem
                            value={Cryptocurrency.USDT}
                            id={Cryptocurrency.USDT}
                            className="sr-only"
                        />
                        <Image
                            src={cryptoIcons[Cryptocurrency.USDT]}
                            alt={Cryptocurrency.USDT}
                            width={20}
                            height={20}
                            className="w-5 h-5"
                        />
                        {Cryptocurrency.USDT}
                    </Label>
                    <Label htmlFor={Cryptocurrency.BTC} className={`text-sm text-mbs-font-secondary h-14 px-6 rounded-md ${crypto === Cryptocurrency.BTC ? 'bg-black/20' : " border border-mbs-font-secondary"}`}
                        onClick={() => setCrypto(Cryptocurrency.BTC)}
                    >
                        <RadioGroupItem
                            value={Cryptocurrency.BTC}
                            id={Cryptocurrency.BTC}
                            className="sr-only"
                        />
                        <Image
                            src={cryptoIcons[Cryptocurrency.BTC]}
                            alt={Cryptocurrency.BTC}
                            width={20}
                            height={20}
                            className="w-6 h-6"
                        />
                        {Cryptocurrency.BTC}
                    </Label>
                    <Label htmlFor={Cryptocurrency.ETH} className={`text-sm text-mbs-font-secondary h-14 px-6 rounded-md ${crypto === Cryptocurrency.ETH ? 'bg-black/20' : " border border-mbs-font-secondary"}`}
                        onClick={() => setCrypto(Cryptocurrency.ETH)}
                    >
                        <RadioGroupItem
                            value={Cryptocurrency.ETH}
                            id={Cryptocurrency.ETH}
                            className="sr-only"
                        />
                        <Image
                            src={cryptoIcons[Cryptocurrency.ETH]}
                            alt={Cryptocurrency.ETH}
                            width={20}
                            height={20}
                            className="w-6 h-6"
                        />
                        {Cryptocurrency.ETH}
                    </Label>
                </div>

            </RadioGroup>
        </div>
    )
}