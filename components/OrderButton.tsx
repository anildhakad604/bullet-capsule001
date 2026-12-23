import { LEAD_FORM_ID } from "@/lib/offer";

/** "Order Now" button that scrolls down to the order form. */
export default function OrderButton({ variant = "primary" }: { variant?: "primary" | "plain" }) {
  return (
    <div className="modal-buy-now">
      <a href={`#${LEAD_FORM_ID}`} className={variant === "primary" ? "sk-buy-btn" : "call-now-btn"}>
        Order Now
      </a>
    </div>
  );
}
