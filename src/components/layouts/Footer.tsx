import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import Image from "next/image";
import Link from "next/link";


export default function Footer() {
    return (
        <footer className="bg-[#212741]">
            <section className="section-box py-12 px-6">
                <div className="flex flex-row justify-between items-start px-6 md:px-0 w-full flex-wrap gap-4 mb-6">
                    <div className="flex flex-col items-start gap-5">
                        <Image src="/mbs-logo.c8407159_white.svg" alt="Logo" width={100} height={100} className="w-auto h-auto" loading="eager" />
                        <div className="flex gap-4 items-center justify-center">
                            <Facebook className="w-6 h-6 text-mbs-font-primary fill-white" />
                            <Instagram className="w-6 h-6 stroke-mbs-background fill-white" />
                            <Twitter className="w-6 h-6 fill-white" />
                            <Youtube className="w-6 h-6 stroke-mbs-background fill-white" />
                        </div>
                        <div className="flex items-center justify-center gap-2.5">
                            <Link href="/">
                                <Image src="/transparent-google-play-icon.png" alt="Google Play" width={150} height={100} className="w-32 h-auto rounded-md" loading="eager" />
                            </Link>
                            <Link href="/">
                                <Image src="/app-store-icon.png" alt="App Store" width={150} height={100} className="w-32 h-auto rounded-md" loading="eager" />
                            </Link>
                        </div>
                    </div>
                    <div className="flex flex-col items-start justify-center min-w-[150px]">
                        <h3 className="text-lg font-bold mb-4">Company</h3>
                        <ul className="flex flex-col items-start gap-4">
                            <li><Link href="/" className="text-mbs-font-secondary text-sm">About Us</Link></li>
                            <li><Link href="/" className="text-mbs-font-secondary text-sm">Privacy</Link></li>
                            <li><Link href="/" className="text-mbs-font-secondary text-sm">User Terms</Link></li>
                            <li><Link href="/" className="text-mbs-font-secondary text-sm">Reward Terms</Link></li>
                        </ul>
                    </div>
                    <div className="flex flex-col items-start justify-center min-w-[150px]">
                        <h3 className="text-lg font-bold mb-4">Product</h3>
                        <ul className="flex flex-col items-start gap-4">
                            <li><Link href="/" className="text-mbs-font-secondary text-sm">Buy & Sell Bitcon</Link></li>
                            <li><Link href="/" className="text-mbs-font-secondary text-sm">Buy & Sell USDT</Link></li>
                            <li><Link href="/" className="text-mbs-font-secondary text-sm">OTC Trade</Link></li>
                            <li><Link href="/" className="text-mbs-font-secondary text-sm">Become Affiliate</Link></li>
                            <li><Link href="/" className="text-mbs-font-secondary text-sm">Exchange Gift Cards</Link></li>

                        </ul>
                    </div>
                    <div className="flex flex-col items-start justify-center min-w-[150px]">
                        <h3 className="text-lg font-bold mb-4">Help</h3>
                        <ul className="flex flex-col items-start gap-4">
                            <li><Link href="/" className="text-mbs-font-secondary text-sm">Support</Link></li>
                            <li><Link href="/" className="text-mbs-font-secondary text-sm">FAQ</Link></li>
                            <li><Link href="/" className="text-mbs-font-secondary text-sm">Blog</Link></li>
                            <li><Link href="/" className="text-mbs-font-secondary text-sm">Fees & Rates</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="w-full h-px bg-gray-50/10" />
                <div className="flex flex-row justify-center items-center px-6 md:px-0 w-full flex-wrap gap-4">
                    <p className="text-mbs-font-secondary text-md md:text-lg py-4">© 2022 Mybitstore, Inc. All rights reserved.</p>
                </div>
            </section>
        </footer>
    )
}