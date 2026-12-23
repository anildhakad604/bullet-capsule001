import type { Metadata } from "next";
import Link from "next/link";
import { Poppins } from "next/font/google";
import styles from "./thank-you.module.css";

const poppins = Poppins({ subsets: ["devanagari", "latin"], weight: ["400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  title: "Thank You | बुलेट कैप्सूल",
  robots: { index: false },
};

export default function ThankYouPage() {
  return (
    <div className={`${styles.page} ${poppins.className}`}>
      <div className={styles.topBar}>
        <h1>बुलेट कैप्सूल</h1>
      </div>

      <section className={styles.section}>
        <div className={styles.box}>
          <div className={styles.successIcon} aria-hidden="true">
            ✓
          </div>
          <h2 className={styles.heading}>Thank You!</h2>
          <h3 className={styles.subheading}>आपका ऑर्डर हमें प्राप्त हो गया है।</h3>
          <div className={styles.successBar}>ORDER SUCCESSFUL</div>
          <div className={styles.content}>
            हमारे हेल्थ एक्सपर्ट्स आपसे जल्द ही संपर्क करेंगे।
            <br />
            कृपया अपना मोबाइल नंबर चालू रखें।
          </div>
          <Link href="/" className={styles.homeBtn}>
            Go To Home
          </Link>
        </div>
      </section>
    </div>
  );
}
