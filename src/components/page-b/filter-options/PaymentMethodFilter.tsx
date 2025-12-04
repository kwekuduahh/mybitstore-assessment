import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { PaymentMethods } from "@/components/page-b/types";

interface PaymentMethodFilterProps {
    paymentMethod: PaymentMethods;
    setPaymentMethod: (paymentMethod: PaymentMethods) => void;
}

export default function PaymentMethodFilter(
    {
        paymentMethod,
        setPaymentMethod
    }
        : PaymentMethodFilterProps) {

    return (
        <div>
            {/* Payment Method Filter */}
            <Select value={paymentMethod} onValueChange={(value) => setPaymentMethod(value as PaymentMethods)}>
                <SelectTrigger className="border-white/20 bg-transparent text-white hover:bg-white/10 min-w-[150px]">
                    <SelectValue placeholder={paymentMethod} />
                </SelectTrigger>
                <SelectContent>
                    {Object.keys(PaymentMethods).map((method, index) => (
                        <SelectItem
                            key={index}
                            value={PaymentMethods[method as keyof typeof PaymentMethods]}
                        >
                            {PaymentMethods[method as keyof typeof PaymentMethods]}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    )
}