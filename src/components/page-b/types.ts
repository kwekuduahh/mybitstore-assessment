export interface Advertiser {
	tradeType: TradeType;
	image_url: string;
	image_alt: string;
	name: string;
	transaction: number;
	rating: number;
	price: number;
	available: number;
	limit: number;
	payment: ('MTN Mobile Money' | 'Vodafone Cash' | 'Airtel Money')[];
	trade: string;
	status: 'online' | 'offline';
	cryptocurrency: CryptocurrencyType;
}

export enum Currency {
	GHS = 'GH¢',
	USD = 'USD',
}
export enum Cryptocurrency {
	USDT = 'USDT',
	BTC = 'BTC',
	ETH = 'ETH',
}
export enum PaymentMethods {
	ALL_PAYMENTS = 'All Payments',
	MTN_MOBILE_MONEY = 'MTN Mobile Money',
	VODAFONE_CASH = 'Vodafone Cash',
	AIRTEL_MONEY = 'Airtel Money',
}
export enum TradeTypes {
	BUY = 'Buy',
	SELL = 'Sell',
}
export type CryptocurrencyType = keyof typeof Cryptocurrency;

export type TradeType = keyof typeof TradeTypes;
