"use client";

import Link from "next/link";
import Image from "next/image";
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink } from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { MobileNavMenu } from "./MobileNavMenu";
import { TextAlignJustify } from "lucide-react";

export default function Navbar() {
    return (
        <header className="section-box px-6">
            <div className="flex justify-between items-center py-4">
                <div className="flex items-center">
                    <Link href="/">
                        <Image src="/mbs-logo.c8407159_white.svg" alt="Logo" width={100} height={100} className="w-auto h-auto" loading="eager" />
                    </Link>
                    <nav className="hidden md:flex justify-between items-center p-4">
                        <NavigationMenu>
                            <NavigationMenuList className="flex-wrap">
                                <NavigationMenuItem>
                                    <NavigationMenuTrigger>Buy Crypto</NavigationMenuTrigger>
                                    <NavigationMenuContent className="bg-[#212741]">
                                        <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[1fr_1fr]">
                                            <li className="row-span-3">
                                                <NavigationMenuLink asChild>
                                                    <Link
                                                        className="from-muted/50 to-muted flex h-full w-full flex-col justify-end rounded-md p-4 no-underline outline-hidden transition-all duration-200 select-none focus:shadow-md md:p-6"
                                                        href="/"
                                                    >
                                                        <div className="mb-2 text-lg font-medium sm:mt-4 text-mbs-font-primary">
                                                            Buy & Sell Bitcoin
                                                        </div>
                                                        <p className="text-sm leading-tight text-mbs-font-secondary">
                                                            Buy and sell Bitcoin directly with other users in a secure and transparent way.
                                                        </p>
                                                    </Link>
                                                </NavigationMenuLink>
                                            </li>
                                            <li className="row-span-3">
                                                <NavigationMenuLink asChild>
                                                    <Link
                                                        className="from-muted/50 to-muted flex h-full w-full flex-col justify-end rounded-md  p-4 no-underline outline-hidden transition-all duration-200 select-none focus:shadow-md md:p-6"
                                                        href="/"
                                                    >
                                                        <div className="mb-2 text-lg font-medium sm:mt-4 text-mbs-font-primary">
                                                            Buy & Sell USDT
                                                        </div>
                                                        <p className="text-sm leading-tight text-mbs-font-secondary">
                                                            Buy and sell USDT directly with other users in a secure and transparent way.
                                                        </p>
                                                    </Link>
                                                </NavigationMenuLink>
                                            </li>
                                        </ul>
                                    </NavigationMenuContent>
                                </NavigationMenuItem>
                                <NavigationMenuItem>
                                    <NavigationMenuLink asChild >
                                        <Link href="/page-b">P2P Trading</Link>
                                    </NavigationMenuLink>
                                </NavigationMenuItem>
                                <NavigationMenuItem>
                                    <NavigationMenuLink asChild>
                                        <Link href="https://www.mybitstore.com/referandearn">Earn</Link>
                                    </NavigationMenuLink>
                                </NavigationMenuItem><NavigationMenuItem>
                                    <NavigationMenuLink asChild>
                                        <Link href="https://www.mybitstore.com/blog">Blog</Link>
                                    </NavigationMenuLink>
                                </NavigationMenuItem>
                            </NavigationMenuList>
                        </NavigationMenu>
                    </nav>
                </div>
                <div className="hidden md:flex justify-between items-center gap-3 p-4">
                    <Button variant='ghost'>
                        <Link href="https://app.mybitstore.com/">Login</Link>
                    </Button>
                    <Button variant='default'>
                        <Link href="https://app.mybitstore.com/auth/register">Get Started</Link>
                    </Button>
                </div>
                <MobileNavMenu trigger={
                    <Button variant='ghost' className="border-none focus:border-none focus:ring-0 focus:outline-none md:hidden w-full max-w-10 h-fit p-1">
                        <TextAlignJustify className="w-10 h-10" />
                    </Button>}
                />
            </div>
        </header>
    )
}