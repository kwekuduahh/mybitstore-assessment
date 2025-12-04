import { z } from 'zod';

export const BuyCryptoSchema = z.object({
	buyCurrency: z.enum(['USD', 'GHS', 'NGN', 'RAND', 'ZAR'], {
		message: 'Currency is required',
	}),
	buyAmount: z
		.number()
		.min(0.01, { message: 'Amount is required' })
		.refine((val) => val > 0, { message: 'Amount must be greater than 0' }),
	receiveCurrency: z.enum(['BTC', 'ETH', 'XRP', 'USDT', 'DOGE'], {
		message: 'Currency is required',
	}),
	receiveAmount: z
		.number()
		.min(0.01, { message: 'Amount is required' })
		.refine((val) => val > 0, { message: 'Amount must be greater than 0' }),
	paymentMethod: z.enum(
		['Bank_Transfer', 'Mobile_Money', 'Vodafone_Cash', 'Ezipay_Global'],
		{
			message: 'Payment method is required',
		}
	),
});

export type BuyCryptoFormType = z.infer<typeof BuyCryptoSchema>;
