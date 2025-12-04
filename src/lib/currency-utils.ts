/**
 * Utility functions for Ghana Cedi (GHS) currency formatting
 */

/**
 * Formats a number as Ghana Cedi currency
 * @param amount - The amount to format
 * @param options - Additional formatting options
 * @returns Formatted currency string
 */
export function formatGHSCurrency(
	amount: number,
	options: {
		minimumFractionDigits?: number;
		maximumFractionDigits?: number;
		notation?: 'standard' | 'compact';
	} = {}
): string {
	const {
		minimumFractionDigits = 2,
		maximumFractionDigits = 2,
		notation = 'standard',
	} = options;

	return new Intl.NumberFormat('en-GH', {
		style: 'currency',
		currency: 'GHS',
		minimumFractionDigits,
		maximumFractionDigits,
		notation: notation as 'standard' | 'compact',
	}).format(amount);
}

/**
 * Formats a compact Ghana Cedi currency (e.g., ₵1.2K, ₵5.4M)
 * @param amount - The amount to format
 * @returns Compact formatted currency string
 */
export function formatCompactGHS(amount: number): string {
	return formatGHSCurrency(amount, {
		notation: 'compact',
		minimumFractionDigits: 0,
		maximumFractionDigits: 1,
	});
}
