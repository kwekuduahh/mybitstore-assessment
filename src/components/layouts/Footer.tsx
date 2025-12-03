import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import Image from "next/image";
import Link from "next/link";


export default function Footer() {
    return (
        <footer className="bg-mbs-background">
            <section className="container py-12">
                <div className="flex justify-between items-start">
                    <div className="flex flex-col items-start gap-5">
                        <Image src="/mbs-logo.c8407159_white.svg" alt="Logo" width={100} height={100} className="w-auto h-auto" loading="eager" />
                        <div className="flex gap-4 items-center justify-center">
                            <Facebook className="w-6 h-6 text-mbs-font-primary fill-white" />
                            <Instagram className="w-6 h-6 stroke-mbs-background fill-white" />
                            <Twitter className="w-6 h-6 fill-white" />
                            <Youtube className="w-6 h-6 stroke-mbs-background fill-white" />
                        </div>
                        <div className="flex items-center justify-center gap-2.5">
                            <Image src="/transparent-google-play-icon.png" alt="Google Play" width={150} height={100} className="w-32 h-auto rounded-md" loading="eager" />
                            <Image src="/app-store-icon.png" alt="App Store" width={150} height={100} className="w-32 h-auto rounded-md" loading="eager" />
                        </div>
                    </div>
                    <div className="flex flex-col items-start justify-center">
                        <h3 className="text-xl font-bold mb-4">Quick Links</h3>
                        <ul className="flex flex-col items-start gap-4">
                            <li><Link href="/" className="text-mbs-font-secondary">About Us</Link></li>
                            <li><Link href="/" className="text-mbs-font-secondary">Privacy</Link></li>
                            <li><Link href="/" className="text-mbs-font-secondary">User Terms</Link></li>
                            <li><Link href="/" className="text-mbs-font-secondary">Reward Terms</Link></li>
                        </ul>
                    </div>
                    <div className="flex flex-col items-start justify-center">
                        <h3 className="text-xl font-bold mb-4">Product</h3>
                        <ul className="flex flex-col items-start gap-4">
                            <li><Link href="/" className="text-mbs-font-secondary">Buy & Sell Bitcon</Link></li>
                            <li><Link href="/" className="text-mbs-font-secondary">Buy & Sell USDT</Link></li>
                            <li><Link href="/" className="text-mbs-font-secondary">OTC Trade</Link></li>
                            <li><Link href="/" className="text-mbs-font-secondary">Become Affiliate</Link></li>
                            <li><Link href="/" className="text-mbs-font-secondary">Exchange Gift Cards</Link></li>

                        </ul>
                    </div>
                    <div className="flex flex-col items-start justify-center">
                        <h3 className="text-xl font-bold mb-4">Help</h3>
                        <ul className="flex flex-col items-start gap-4">
                            <li><Link href="/" className="text-mbs-font-secondary">Support</Link></li>
                            <li><Link href="/" className="text-mbs-font-secondary">FAQ</Link></li>
                            <li><Link href="/" className="text-mbs-font-secondary">Blog</Link></li>
                            <li><Link href="/" className="text-mbs-font-secondary">Fees & Rates</Link></li>
                        </ul>
                    </div>
                </div>
            </section>
        </footer>
    )
}