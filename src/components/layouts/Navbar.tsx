"use client";

import Link from "next/link";
import Image from "next/image";
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink } from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";

export default function Navbar() {
    return (
        <header className="container">
            <div className="flex justify-between items-center p-4">
                <div className="flex items-center p-4">
                    <Link href="/">
                        <Image src="/mbs-logo.c8407159_white.svg" alt="Logo" width={100} height={100} className="w-auto h-auto" loading="eager" />
                    </Link>
                    <nav className="flex justify-between items-center p-4">
                        <NavigationMenu>
                            <NavigationMenuList className="flex-wrap">
                                <NavigationMenuItem>
                                    <NavigationMenuTrigger>Buy Crypto</NavigationMenuTrigger>
                                    <NavigationMenuContent>
                                        <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                                            <li className="row-span-3">
                                                <NavigationMenuLink asChild>
                                                    <Link
                                                        className="from-muted/50 to-muted flex h-full w-full flex-col justify-end rounded-md bg-linear-to-b p-4 no-underline outline-hidden transition-all duration-200 select-none focus:shadow-md md:p-6"
                                                        href="/"
                                                    >
                                                        <div className="mb-2 text-lg font-medium sm:mt-4 text-black">
                                                            shadcn/ui
                                                        </div>
                                                        <p className="text-sm leading-tight text-mbs-font-secondary">
                                                            Beautifully designed components built with Tailwind CSS.
                                                        </p>
                                                    </Link>
                                                </NavigationMenuLink>
                                            </li>
                                            <li className="row-span-3">
                                                <NavigationMenuLink asChild>
                                                    <Link
                                                        className="from-muted/50 to-muted flex h-full w-full flex-col justify-end rounded-md bg-linear-to-b p-4 no-underline outline-hidden transition-all duration-200 select-none focus:shadow-md md:p-6"
                                                        href="/"
                                                    >
                                                        <div className="mb-2 text-lg font-medium sm:mt-4 text-black">
                                                            shadcn/ui
                                                        </div>
                                                        <p className="text-sm leading-tight text-mbs-font-secondary">
                                                            Beautifully designed components built with Tailwind CSS.
                                                        </p>
                                                    </Link>
                                                </NavigationMenuLink>
                                            </li>
                                        </ul>
                                    </NavigationMenuContent>
                                </NavigationMenuItem>
                                <NavigationMenuItem>
                                    <NavigationMenuLink asChild >
                                        <Link href="https://www.mybitstore.com/p2pads">P2P Trading</Link>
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
                <div className="flex justify-between items-center gap-3 p-4">
                    <Button variant='ghost'>
                        <Link href="https://app.mybitstore.com/">Login</Link>
                    </Button>
                    <Button variant='default'>
                        <Link href="https://app.mybitstore.com/auth/register">Get Started</Link>
                    </Button>
                </div>
            </div>
        </header>
    )
}