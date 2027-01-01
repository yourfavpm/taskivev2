export type BillingAccount = {
  currency: 'USD' | 'NGN'; account_name: string; bank_name: string; account_number: string;
  bank_address: string; routing_number: string; swift_code: string; iban: string; payment_instructions: string;
};

export function billingPaymentLines(account: Partial<BillingAccount> | null | undefined): string[] {
  if (!account?.account_name || !account.bank_name || !account.account_number) return ['Please contact Taskive for payment details.'];
  const networkDetails = [
    account.routing_number ? `Routing / bank code: ${account.routing_number}` : '',
    account.swift_code ? `SWIFT / BIC: ${account.swift_code}` : '',
    account.iban ? `IBAN: ${account.iban}` : '',
  ].filter(Boolean).join(' · ');
  return [
    `Account name: ${account.account_name}`,
    `Bank: ${account.bank_name}`,
    `Account number: ${account.account_number}`,
    networkDetails,
    account.bank_address ? `Bank address: ${account.bank_address}` : '',
    account.payment_instructions ? `Instructions: ${account.payment_instructions}` : '',
  ].filter(Boolean);
}
