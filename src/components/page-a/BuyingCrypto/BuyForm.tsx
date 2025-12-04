"use client";
import { BuyCryptoFormType, BuyCryptoSchema } from "@/forms/BuyCryptoSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form, FormField, FormItem, FormControl } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Currency, PaymentService } from "@/components/page-a/types";
import Image from "next/image";
import { Activity, useCallback, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";



export default function BuyForm() {

    const receiveCurrencies: Currency[] = [
        {
            option: 'USDT',
            value: 'USD',
            icon: '/usdt-com.svg',
        },
        {
            option: 'BTC',
            value: 'BTC',
            icon: '/bitcoin-com.svg',
        },
        {
            option: 'ETH',
            value: 'ETH',
            icon: '/eth-com.svg',
        }
    ]

    const buyCurrencies: Currency[] = [
        {
            option: 'USD',
            value: 'USD',
            icon: '/dollar-com.svg',
        },
        {
            option: 'GHS',
            value: 'GHS',
            icon: '',
        },
        {
            option: 'NGN',
            value: 'NGN',
            icon: '',
        },
        {
            option: 'RAND',
            value: 'RAND',
            icon: '',
        },
    ]

    const paymentServices: PaymentService[] = [
        {
            name: 'Ezipay Global Wallet',
            icon: '/ezipay-image.png',
            value: 'Ezipay_Global',
        },
        {
            name: 'MTM MOMO',
            icon: '/mtn-momo.png',
            value: 'Mobile_Money',
        },
        {
            name: 'Vodafone Cash',
            icon: '/telecel-image.png',
            value: 'Vodafone_Cash',
        },
        {
            name: 'Bank Transfer',
            icon: '/bank-transfer.png',
            value: 'Bank_Transfer',
        },
    ]
    const form = useForm<BuyCryptoFormType>({
        resolver: zodResolver(BuyCryptoSchema),
        defaultValues: {
            buyCurrency: 'USD',
            buyAmount: 0.00,
            receiveCurrency: 'BTC',
            receiveAmount: 0.00,
        },
        mode: 'onChange',
    })

    // eslint-disable-next-line react-hooks/incompatible-library
    const receiveCurrency = form.watch('receiveCurrency');
    const buyCurrency = form.watch('buyCurrency');
    const buyAmount = Number(form.watch('buyAmount'))

    const SubmitForm = (data: BuyCryptoFormType) => {
        console.log('data: ', data);
    };

    const getReceiveBaseRate = useCallback((receiveCurrency: string, buyCurrency: string) => {
        switch (receiveCurrency) {
            case 'USDT':
                if (buyCurrency === 'USD') {
                    return 1;
                } else if (buyCurrency === 'GHS') {
                    return 11.5;
                } else if (buyCurrency === 'NGN') {
                    return 25.05;
                } else if (buyCurrency === 'RAND') {
                    return 30.6;
                }
                return 11.4;
            case 'BTC':
                if (buyCurrency === 'USD') {
                    return 97000;
                } else if (buyCurrency === 'GHS') {
                    return 390000;
                } else if (buyCurrency === 'NGN') {
                    return 487500;
                } else if (buyCurrency === 'RAND') {
                    return 585000;
                }
                return 0.00001;
            case 'ETH':
                if (buyCurrency === 'USD') {
                    return 3720;
                } else if (buyCurrency === 'GHS') {
                    return 15000;
                } else if (buyCurrency === 'NGN') {
                    return 18600;
                } else if (buyCurrency === 'RAND') {
                    return 22200;
                }
                return 0.00001;
            default:
                return 0.00001;
        }
    }, []);

    const getReceiveAmount = (receiveCurrency: string, buyCurrency: string, buyAmount: number) => {
        return Number((buyAmount / getReceiveBaseRate(receiveCurrency, buyCurrency)).toFixed(4));
    };

    useEffect(() => {
        getReceiveBaseRate(receiveCurrency, buyCurrency);
    }, [receiveCurrency, buyCurrency, buyAmount, getReceiveBaseRate]);


    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(SubmitForm)}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-12 px-10 border border-mbs-font-secondary rounded-lg bg-[#212741]">
                    <div className="col-span-1">
                        <div className="flex flex-col gap-2">
                            <Label>I want to buy</Label>
                            <div className="border border-mbs-font-secondary rounded-lg p-2 flex items-center justify-start gap-2">
                                <FormField
                                    control={form.control}
                                    name="buyCurrency"
                                    render={({ field }) => (
                                        <FormItem>
                                            <Select onValueChange={field.onChange} value={field.value}>
                                                <SelectTrigger className="border-none">
                                                    <FormControl>
                                                        <SelectValue placeholder={field.value} />
                                                    </FormControl>
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {
                                                        buyCurrencies.map((currency, index) => (
                                                            <SelectItem key={index} value={currency.option}>
                                                                <div className="flex items-center gap-2">
                                                                    <Image src={currency.icon !== '' ? currency.icon : '/placeholder-avatar.svg'} alt={currency.option !== '' ? currency.option : 'placeholder'} width={20} height={20} className="rounded-full" />
                                                                    {currency.option}
                                                                </div>
                                                            </SelectItem>
                                                        ))
                                                    }
                                                </SelectContent>
                                            </Select>

                                        </FormItem>

                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="buyAmount"
                                    render={({ field }) => (
                                        <FormItem className="w-full">
                                            <FormControl>
                                                <Input
                                                    type="number"
                                                    className="border-none w-full focus:ring-0 focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 text-mbs-font-secondary"
                                                    placeholder='0.00'
                                                    value={field.value}
                                                    onChange={(e) => {
                                                        field.onChange(Number(e.target.value))
                                                        form.setValue('receiveAmount', getReceiveAmount(receiveCurrency, buyCurrency, Number(e.target.value)));
                                                    }}
                                                    disabled={form.formState.isSubmitting}
                                                />
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <Activity mode={form.formState.errors.buyAmount ? 'hidden' : 'visible'}>
                                <span className="text-mbs-font-primary/70 text-sm">{`200 - 29,500 ${form.watch('buyCurrency')}`}</span>
                            </Activity>
                            <Activity mode={form.formState.errors.buyAmount ? 'visible' : 'hidden'}>
                                <span className=" text-sm text-red-500">{form.formState.errors.buyAmount?.message}</span>
                            </Activity>
                        </div>
                    </div>
                    <div className="col-span-1">
                        <div className="flex flex-col gap-2">
                            <Label>I will receive</Label>
                            <div className="border border-mbs-font-secondary rounded-lg p-2 flex items-center justify-start gap-2">
                                <FormField
                                    control={form.control}
                                    name="receiveCurrency"
                                    render={({ field }) => (
                                        <FormItem>
                                            <Select onValueChange={field.onChange} value={field.value}>
                                                <SelectTrigger className="border-none">
                                                    <FormControl>
                                                        <SelectValue placeholder={field.value} />
                                                    </FormControl>
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {
                                                        receiveCurrencies.map((currency, index) => (
                                                            <SelectItem key={index} value={currency.option}>
                                                                <div className="flex items-center gap-2">
                                                                    <Image src={currency.icon !== '' ? currency.icon : '/placeholder-avatar.svg'} alt={currency.option !== '' ? currency.option : 'placeholder'} width={20} height={20} className="rounded-full" />
                                                                    {currency.option}
                                                                </div>
                                                            </SelectItem>
                                                        ))
                                                    }
                                                </SelectContent>
                                            </Select>
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="receiveAmount"
                                    render={({ field }) => (
                                        <FormItem className="w-full">
                                            <FormControl>
                                                <Input
                                                    type="number"
                                                    className="border-none w-full focus:ring-0 focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 text-mbs-font-secondary"
                                                    placeholder='0.00'
                                                    value={Number(getReceiveAmount(receiveCurrency, buyCurrency, buyAmount)?.toFixed(2))}
                                                    onChange={(e) => field.onChange(Number(e.target.value))}
                                                    disabled={form.formState.isSubmitting}
                                                />
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <span className="text-mbs-font-primary/70 text-sm">{`1 ${receiveCurrency} ≈ ${getReceiveBaseRate(receiveCurrency, buyCurrency)} ${buyCurrency}`}</span>
                        </div>
                    </div>

                    <div className="col-span-1 md:col-span-2 space-y-3">
                        <p className="text-mbs-font-primary/70 text-sm">Payment Services</p>
                        <FormField
                            control={form.control}
                            name="paymentMethod"
                            render={({ field }) => (
                                <FormItem>
                                    <RadioGroup onValueChange={field.onChange} value={field.value}>
                                        <div className="flex items-center justify-between w-full flex-wrap gap-4">
                                            {
                                                paymentServices.map((service, index) => (
                                                    <Label key={index} htmlFor={service.name} className={`text-mbs-font-primary/70 text-sm border-2 rounded-lg px-3 py-5 ${field.value === service.value ? 'text-mbs-font-primary border-mbs-primary' : 'text-mbs-font-primary/70 border-mbs-font-secondary'} cursor-pointer`}>
                                                        <RadioGroupItem id={service.name} value={service.value} className="sr-only" />
                                                        <Image src={service.icon !== '' ? service.icon : '/placeholder-avatar.svg'} alt={service.name !== '' ? service.name : 'placeholder'} width={25} height={20} className="rounded-full w-6 h-6 object-cover" />
                                                        {service.name}
                                                    </Label>
                                                ))
                                            }
                                        </div>
                                    </RadioGroup>
                                </FormItem>
                            )}
                        />
                    </div>
                </div>
                <div className="mt-4">
                    <Button type="submit" disabled={form.formState.isSubmitting || !form.formState.isValid} variant={'default'} size={'lg'} className="md:max-w-40 w-full h-20 rounded-xs disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer text-lg md:text-md">Buy</Button>
                </div>

                {/* <pre>{JSON.stringify(form.watch(), null, 2)}</pre> */}
            </form>
        </Form>
    );
}