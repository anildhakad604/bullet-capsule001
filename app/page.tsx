import type { ReactNode } from "react";
import Image from "next/image";
import CountdownTimer from "@/components/CountdownTimer";
import FaqAccordion from "@/components/FaqAccordion";
import LeadForm from "@/components/LeadForm";
import OrderButton from "@/components/OrderButton";
import StickyOrderBar from "@/components/StickyOrderBar";
import { MRP, PRICE, SAVINGS, formatINR } from "@/lib/offer";
import {
  benefits,
  faqs,
  ingredients,
  offerPoints,
  problems,
  reviews,
  solutions,
} from "@/lib/content";

import productHero from "@/assets/images/product-hero.png";
import productSolution from "@/assets/images/product-solution.png";
import bull from "@/assets/images/bull.png";

function Stars({ count }: { count: 4 | 5 }) {
  return (
    <div className="item-stars" aria-label={`${count} out of 5 stars`}>
      {"★".repeat(count)}
      {count < 5 && <span>★</span>}
    </div>
  );
}

/** Wraps a section in the reference page's container/row/col grid. */
function Section({ className, children }: { className: string; children: ReactNode }) {
  return (
    <div className={`${className} jaam-section`}>
      <div className="container">
        <div className="row">
          <div className="col">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const price = formatINR(PRICE);
  const mrp = formatINR(MRP);
  const savings = formatINR(SAVINGS);

  return (
    <>
      <main>
        {/* Hero heading */}
        <Section className="jaam-header-combined">
          <h2 className="main-title">सांड जैसा</h2>
          <h3 className="gold-text-heading">दम और जोश</h3>
        </Section>

        {/* Product */}
        <div className="jaam-product-info jaam-section">
          <div className="container">
            <div className="row">
              <div className="col">
                <div className="product-img-box">
                  <Image
                    src={productHero}
                    alt="आयुर्वेदिक बुलेट कैप्सूल"
                    sizes="(max-width: 900px) 100vw, 868px"
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
              </div>
              <div className="col">
                <div className="product-text-box">
                  <h4 className="bengali-hakim-tag">
                    बंगाली हकीम की पारंपरिक विधि वाला खास आयुर्वेदिक बुलेट कैप्सूल
                  </h4>
                  <p className="hindi-description-text">
                    आयुर्वेदिक जड़ी-बूटियों का वह शक्तिशाली संगम, जो आपकी सुस्ती को मिटाकर शरीर में
                    फौलादी ताकत और नई ऊर्जा भरता है।
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Price row */}
        <div className="jaam-price-final jaam-section">
          <div className="container new-cont">
            <div className="row">
              <div className="col">
                <div className="compact-price-row">
                  <div className="price-side-box">
                    <span className="label-text">M.R.P.</span>
                    <span className="mrp-amt-bold">{mrp}</span>
                  </div>
                  <div className="price-center-box">
                    <div className="main-price-wrapper">
                      <span className="best-value-tag">BEST VALUE</span>
                      <span className="selling-price-hero">{price}</span>
                    </div>
                  </div>
                  <div className="price-side-box">
                    <span className="label-text">बचत</span>
                    <div className="savings-badge-premium">{savings} OFF</div>
                  </div>
                </div>

                <OrderButton />

                <div className="jaam-trust-row-mega">
                  <div className="trust-wrap-tight">
                    <div className="trust-block">
                      <svg className="mega-icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"
                          fill="#630000"
                        />
                      </svg>
                      <span className="mega-text">
                        Free
                        <br />
                        Delivery
                      </span>
                    </div>
                    <div className="trust-block">
                      <div className="mega-rupee-icon" aria-hidden="true">
                        ₹
                      </div>
                      <span className="mega-text">
                        COD
                        <br />
                        Available
                      </span>
                    </div>
                    <div className="trust-block">
                      <svg className="mega-icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"
                          fill="#630000"
                        />
                      </svg>
                      <span className="mega-text">
                        GMP &amp; ISO
                        <br />
                        Certified
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <CountdownTimer />

        {/* Problems */}
        <Section className="jaam-problem-perfect">
          <div className="problem-content-wrap">
            <h2 className="massive-h2">क्या आप भी इन समस्याओं से जूझ रहे हैं?</h2>
            <div className="perfect-gold-bar" />
            <div className="problem-massive-list">
              {problems.map((p) => (
                <div className="p-massive-row" key={p.title}>
                  <div className="p-dot" />
                  <div className="p-massive-text">
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="massive-conclusion-box">
              अगर जवाब <strong>&quot;हाँ&quot;</strong> है, तो आपको ज़रूरत है एक असली और फौलादी समाधान की।
            </div>
          </div>
        </Section>

        {/* Solution */}
        <Section className="jaam-solution-perfect">
          <div className="sol-content-wrap">
            <h2 className="sol-massive-h2">
              पेश है इसका असली समाधान:<span>आयुर्वेदिक बुलेट कैप्सूल</span>
            </h2>
            <div className="sol-gold-bar" />
            <div className="jaam-gif-box">
              <Image
                src={productSolution}
                alt="आयुर्वेदिक बुलेट कैप्सूल – असली समाधान"
                className="sol-gif"
                sizes="(max-width: 560px) 100vw, 504px"
              />
            </div>
            <div className="sol-massive-list">
              {solutions.map((s) => (
                <div className="sol-massive-row" key={s.title}>
                  <div className="sol-tick">✔</div>
                  <div className="sol-massive-text">
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="sol-conclusion-footer">
              &quot;आयुर्वेदिक बुलेट कैप्सूल सिर्फ एक आयुर्वेदिक बुलेट कैप्सूल नहीं, आपकी नई पहचान है।&quot;
            </div>
          </div>
        </Section>

        {/* Bull power */}
        <Section className="jaam-interactive-bull">
          <div className="bull-power-wrap">
            <div className="bull-motion-box">
              <Image src={bull} alt="Unstoppable Power" sizes="(max-width: 540px) 100vw, 500px" />
            </div>
            <div className="bull-dynamic-content">
              <h2 className="dynamic-h2 ing-massive-h2">
                सांड जैसी<span>शक्ति और जोश</span>
              </h2>
              <div className="power-bar-container">
                <div className="power-bar-fill" />
              </div>
              <p className="dynamic-p">
                आयुर्वेदिक बुलेट कैप्सूल केवल औषधि नहीं, यह आपकी नसों में वह{" "}
                <strong>फौलादी करंट</strong> है जो आपको कभी थकने नहीं देगा।
              </p>
              <OrderButton />
            </div>
          </div>
        </Section>

        {/* Ingredients */}
        <Section className="jaam-ingredients-perfect">
          <div className="ing-content-wrap">
            <h2 className="ing-massive-h2">
              शक्तिशाली<span>आयुर्वेदिक</span>जड़ी-बूटियों का संगम
            </h2>
            <div className="ing-gold-bar" />
            <div className="ing-massive-grid">
              {ingredients.map((ing) => (
                <div className="ing-card-heavy" key={ing.name}>
                  <Image src={ing.image} alt={ing.name} sizes="(max-width: 900px) 50vw, 420px" />
                  <h3>{ing.name}</h3>
                </div>
              ))}
            </div>
            <div className="ing-massive-info-box">
              <h4 className="ing-sub-header">विशेष पारंपरिक मिश्रण:</h4>
              <p className="ing-names-list">
                हील कलां, सिंघाड़ा, हलेला सियाह, गुल-ए-सुर्ख, शतावरी, आंवला, किशनीज़, गोखरू, अज़राक़ी
                मुदब्बर, चना, असल, कुश्ता-ए-नुक़रा.
              </p>
            </div>
            <div className="ing-final-punchline">&quot;हकीमी तजुर्बा और आयुर्वेद की शक्ति का बेजोड़ मेल&quot;</div>
          </div>
        </Section>

        {/* Benefits */}
        <Section className="jaam-ben-readable">
          <div className="ben-main-wrap">
            <h2 className="ben-h2-new">
              आयुर्वेदिक बुलेट कैप्सूल के<span>4 फौलादी फायदे</span>
            </h2>
            <div className="gold-divider-new" />
            <div className="ben-grid-new">
              {benefits.map((b) => (
                <div className="ben-card-new" key={b.title}>
                  <Image src={b.image} alt={b.title} sizes="(max-width: 900px) 50vw, 440px" />
                  <div className="ben-body-content">
                    <h3>{b.title}</h3>
                    <p>{b.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="ben-footer-box-new">&quot;खोई हुई ताकत वापस पाने का एकमात्र असली रास्ता&quot;</div>
          </div>
        </Section>

        {/* Boxed price */}
        <div className="jaam-boxed-price">
          <div className="price-master-container">
            <div className="sales-box-royal">
              <div className="boxed-header-label">
                <h2 className="massive-box-h2 ing-sub-header">
                  काम का है तभी<span>इतने दाम का है</span>
                </h2>
              </div>
              <div className="price-body">
                <div className="price-header-small">Limited Time Special Offer</div>
                <div className="massive-amount-display">{price}</div>
                <div className="price-mrp-tag">
                  MRP: {mrp} (You Save {savings})
                </div>
                <div className="trust-footer-list">
                  {offerPoints.map((point) => (
                    <div className="t-item" key={point}>
                      {point}
                    </div>
                  ))}
                </div>
                <OrderButton variant="plain" />
              </div>
            </div>
            <p className="sales-final-punch">
              <strong>ध्यान दें:</strong> यह कोई साधारण प्रोडक्ट नहीं, आपकी{" "}
              <strong>नई फौलादी पहचान</strong> है।
            </p>
          </div>
        </div>

        {/* Expert + reviews */}
        <Section className="jaam-clean-reviews">
          <div className="clean-wrap">
            <div className="simple-expert-section">
              <h2 className="massive-h2-title">हकीमी मशवरा</h2>
              <p className="expert-p-text">
                &quot;आयुर्वेदिक बुलेट कैप्सूल नसों की कमजोरी को जड़ से मिटाने का एक सफल नुस्खा है। यह शरीर को
                अंदरूनी फौलादी मजबूती देता है।&quot;
              </p>
            </div>
            <div className="overall-rating-summary">
              <span className="big-rating-num">4.9/5</span>
              <div className="big-stars">★★★★★</div>
              <p className="verified-count">2,840+ संतुष्ट ग्राहकों का भरोसा</p>
            </div>
            <h2 className="massive-h2-title maroon-text">ग्राहकों का सच्चा अनुभव</h2>
            <div className="clean-reviews-list">
              {reviews.map((r) => (
                <div className="clean-rev-item" key={r.author}>
                  <Stars count={r.stars} />
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                  <span className="user-info">{r.author}</span>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* How to use */}
        <Section className="jaam-usage-section">
          <div className="usage-container">
            <h2 className="usage-title">
              इस्तेमाल करने का <span>सही तरीका</span>
            </h2>
            <div className="usage-gold-line" />
            <div className="usage-steps-stack">
              <div className="usage-step">
                <div className="step-num">01</div>
                <p>
                  एक चम्मच में <strong>3-5 ग्राम</strong> आयुर्वेदिक बुलेट कैप्सूल लें।
                </p>
              </div>
              <div className="usage-step">
                <div className="step-num">02</div>
                <p>
                  इसे एक कप <strong>गुनगुने दूध</strong> में अच्छी तरह मिला लें।
                </p>
              </div>
              <div className="usage-step">
                <div className="step-num">03</div>
                <p>
                  दिन में एक बार <strong>सुबह या शाम</strong> को इसका सेवन करें।
                </p>
              </div>
            </div>
            <p className="usage-note">&quot;बेहतर रिजल्ट के लिए नियमित इस्तेमाल करें&quot;</p>
          </div>
        </Section>

        {/* FAQ */}
        <Section className="jaam-faq-section">
          <div className="faq-container">
            <h2 className="faq-main-title">
              अक्सर पूछे जाने वाले <span>सवाल</span>
            </h2>
            <div className="faq-gold-line" />
            <FaqAccordion items={faqs} />
          </div>
        </Section>
      </main>

      <StickyOrderBar priceLabel={price} />
      <LeadForm />
    </>
  );
}
