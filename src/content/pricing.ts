/**
 * Live delivery rates.
 *
 * These are rendered as a rate table on /pricing. The section is hidden while
 * the array is empty, so the page never publishes invented fares — fill this in
 * with the real numbers before launch and the table appears automatically.
 *
 * Example shape:
 *   { name: "0 – 3 km", price: "₦1,200", detail: "Most GRA and Woji trips" }
 */
export interface RateCard {
  name: string;
  price: string;
  detail: string;
}

export const rateCards: RateCard[] = [];

/** Payment methods offered at launch. Keep in sync with the FAQ copy. */
export const paymentMethods = [
  {
    id: "payment-cash-on-delivery",
    name: "Cash on delivery",
    detail:
      "Pay the rider when the parcel is handed over. Useful when the recipient is the one paying.",
  },
  {
    id: "payment-cards",
    name: "Debit and credit cards",
    detail:
      "Pay in the app before pickup. The trip closes faster at the door because nobody is waiting for change.",
  },
  {
    id: "payment-bank-transfer",
    name: "Bank transfer",
    detail:
      "Transfer to the Ridely account and attach the confirmation to the trip. Common for business accounts.",
  },
  {
    id: "payment-mobile-money",
    name: "Mobile money",
    detail:
      "For customers who prefer a wallet to a card, including riders paying for fuel on the way.",
  },
  {
    id: "payment-business-billing",
    name: "Monthly business billing",
    detail:
      "Business accounts can consolidate every delivery into one invoice at the end of the month instead of paying per trip.",
  },
] as const;

/** What every delivery includes, regardless of price. */
export const includedInEveryTrip = [
  "A verified rider, vetted before joining the fleet",
  "Live GPS tracking from pickup to handover",
  "The full price shown before you confirm the booking",
  "A delivery record attached to your phone number",
  "Standard protection cover on declared items",
];
