import { AstPreviewCell } from "./AstPreview";
import { assetItems } from "../pages/foundations/assets.data";

// Credit Card: accepted payment marks (Visa, Mastercard, Amex, Stripe, UnionPay, PayPal).
export function AstCreditCardExample() {
  return (
    <>
      {assetItems("credit-card").map((item) => (
        <AstPreviewCell key={item.label} item={item} />
      ))}
    </>
  );
}
