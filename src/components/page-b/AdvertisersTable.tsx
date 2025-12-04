"use client";

import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import AvatarCard from "./avatarCard";
import { formatGHSCurrency } from "@/lib/currency-utils";
import { Advertiser, Cryptocurrency, TradeTypes } from "./types";
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription } from "@/components/ui/empty";
import { ShoppingBagIcon } from "lucide-react";

export default function AdvertisersTable({ advertisers }: { advertisers: Advertiser[] }) {

    const router = useRouter();

    const handleTrade = (url: string) => {
        router.push(url);
    }
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Advertisers</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Available/Limit</TableHead>
                    <TableHead>Payment</TableHead>
                    <TableHead className="text-center">Trade</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {advertisers.length > 0 ?
                    (advertisers.map((advertiser: Advertiser, index: number) => (
                        <TableRow key={index} className="w-full h-28">
                            <TableCell className="w-1/5 min-w-[220px]">
                                <AvatarCard image_url={advertiser.image_url} image_alt={advertiser.image_alt} name={advertiser.name} transaction={advertiser.transaction} rating={advertiser.rating} status={advertiser.status} />
                            </TableCell>
                            <TableCell className="text-mbs-font-primary text-lg font-nunito-sans">{formatGHSCurrency(advertiser.price)}</TableCell>
                            <TableCell className="w-1/5">
                                <div className="flex flex-col items-start gap-2">
                                    <p className="text-sm text-mbs-font-secondary">Quantity <span className="text-mbs-font-primary/45">{`${advertiser.available} ${Cryptocurrency[advertiser.cryptocurrency]}`}</span></p>
                                    <p className="text-sm text-mbs-font-secondary">Limit <span className="text-mbs-font-primary/45">50 - 400 GHS</span></p>
                                </div>
                            </TableCell>
                            <TableCell className="w-1/5">
                                <div className="flex flex-col items-start gap-2">
                                    {
                                        advertiser.payment.map((payment_method, index) => (
                                            <div className="flex items-center gap-1 max-w-2/5 w-full" key={index}>
                                                <div className={`w-0.5 h-3  ${payment_method === "MTN Mobile Money" ? "bg-amber-300" : payment_method === "Vodafone Cash" ? "bg-red-600" : "bg-blue-600"}`} />
                                                <p className="text-sm text-mbs-font-secondary text-ellipsis overflow-hidden whitespace-nowrap">{payment_method}</p>
                                            </div>
                                        ))
                                    }
                                </div>
                            </TableCell>
                            <TableCell className="text-center w-1/5">
                                {
                                    TradeTypes[advertiser.tradeType] === TradeTypes.BUY ? (
                                        <Button variant="default" size="lg" className="w-2/3 bg-[#2caf88] hover:bg-[#2caf88]/80 hover:cursor-pointer text-white font-nunito-sans font-normal text-xl rounded-xs" onClick={() => handleTrade(advertiser.trade)}>
                                            Buy
                                        </Button>
                                    )
                                        :
                                        (
                                            <Button variant="default" size="lg" className="w-2/3 bg-red-600 hover:bg-red-600/80 hover:cursor-pointer text-white font-nunito-sans font-normal text-xl rounded-xs" onClick={() => handleTrade(advertiser.trade)}>Sell</Button>
                                        )
                                }
                            </TableCell>
                        </TableRow>
                    ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={5} className="text-center text-mbs-font-secondary">
                                <Empty>
                                    <EmptyHeader>
                                        <EmptyMedia variant="icon" className="text-mbs-font-secondary bg-transparent">
                                            <ShoppingBagIcon className="w-10 h-10" />
                                        </EmptyMedia>
                                        <EmptyTitle className="text-2xl font-nunito-sans font-bold">No Advertisers Found</EmptyTitle>
                                        <EmptyDescription className="text-sm text-mbs-font-secondary">
                                            No advertisers found. Try refreshing the page or changing your filters.
                                        </EmptyDescription>
                                    </EmptyHeader>
                                </Empty>
                            </TableCell>
                        </TableRow>
                    )}
            </TableBody>
        </Table>
    )
}