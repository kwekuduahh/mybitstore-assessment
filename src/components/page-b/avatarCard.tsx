import Image from "next/image";
import { useState } from "react";

interface AvatarCardProps {
    image_url: string;
    image_alt: string;
    name: string;
    transaction: number;
    rating: number;
    status: "online" | "offline";
}

export default function AvatarCard({ image_url, image_alt, name, transaction, rating, status }: AvatarCardProps) {
    const [imgSrc, setImgSrc] = useState(image_url);

    //Logic to replace image_url that are not found with a placeholder image
    const handleImageError = () => {
        setImgSrc('/placeholder-avatar.svg');
    };

    return (
        <div className="flex items-start gap-2">
            <div className="flex items-center gap-2 relative">
                <Image
                    src={imgSrc}
                    alt={image_alt}
                    width={32}
                    height={32}
                    className="rounded-full"
                    onError={handleImageError}
                />
                <div className={`${status === "online" ? "bg-green-500" : "bg-red-500"} w-3 h-3 rounded-full border-2 border-white absolute bottom-0 right-0`} />
            </div>
            <div className="flex flex-col">
                <p className="text-sm font-medium text-mbs-font-primary">{name}</p>
                <div className="flex items-center gap-2">
                    <p className="text-sm text-mbs-font-secondary">{`${transaction} transactions`}</p>
                    <div className="w-0.5 h-4 bg-mbs-font-secondary" />
                    <p className="text-sm text-mbs-font-secondary">{`${rating}%`}</p>
                </div>
            </div>
        </div>
    )
}