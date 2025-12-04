import { Button } from "@/components/ui/button"
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from "@/components/ui/navigation-menu"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import Link from "next/link";
import Image from "next/image";

interface MobileNavMenuProps {
    trigger: React.ReactNode;
}

export function MobileNavMenu({ trigger }: MobileNavMenuProps) {
    return (
        <Sheet>
            <SheetTrigger asChild>
                {trigger}
            </SheetTrigger>
            <SheetContent className="bg-[#212741]">
                <SheetHeader className="border-b border-mbs-font-secondary">
                    <SheetTitle className="flex flex-col items-center gap-3 p-4 w-full">
                        <Link href="/" className="w-full">
                            <Image src="/mbs-logo.c8407159_white.svg" alt="Logo" width={100} height={100} className="w-auto h-auto" loading="eager" />
                        </Link>
                        <div className="flex flex-col items-center gap-3 p-4 w-full">
                            <Button variant='outline' className="w-full rounded-xs">
                                <Link href="https://app.mybitstore.com/" className="w-full text-mbs-font-primary">Login</Link>
                            </Button>
                            <Button variant='default' className="w-full">
                                <Link href="https://app.mybitstore.com/auth/register" className="w-full">Get Started</Link>
                            </Button>
                        </div>
                    </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col items-start gap-3 p-4 w-full">
                    <nav className="flex flex-col items-center gap-3 p-4">
                        <NavigationMenu>
                            <NavigationMenuList className="flex flex-col items-start gap-3">
                                <NavigationMenuItem>
                                    <NavigationMenuLink asChild className="text-lg">
                                        <Link href="/page-b">Buy Crypto</Link>
                                    </NavigationMenuLink>
                                </NavigationMenuItem>
                                <NavigationMenuItem>
                                    <NavigationMenuLink asChild className="text-lg">
                                        <Link href="/page-b">P2P Trading</Link>
                                    </NavigationMenuLink>
                                </NavigationMenuItem>
                                <NavigationMenuItem>
                                    <NavigationMenuLink asChild className="text-lg">
                                        <Link href="https://www.mybitstore.com/referandearn">Earn</Link>
                                    </NavigationMenuLink>
                                </NavigationMenuItem><NavigationMenuItem>
                                    <NavigationMenuLink asChild className="text-lg">
                                        <Link href="https://www.mybitstore.com/blog">Blog</Link>
                                    </NavigationMenuLink>
                                </NavigationMenuItem>
                            </NavigationMenuList>
                        </NavigationMenu>
                    </nav>
                </div>
            </SheetContent>
        </Sheet>
    )
}
