import type { StaticImageData } from "next/image";
import type { FaqItem } from "@/components/FaqAccordion";

import heelKalan from "@/assets/images/heel-kalan.png";
import singhara from "@/assets/images/singhara.png";
import halelaSiyah from "@/assets/images/halela-siyah.png";
import gulESurkh from "@/assets/images/gul-e-surkh.png";
import benefitTiming from "@/assets/images/benefit-timing.jpg";
import benefitSakhti from "@/assets/images/benefit-sakhti.jpg";
import benefitVirya from "@/assets/images/benefit-virya.jpg";
import benefitStamina from "@/assets/images/benefit-stamina.jpg";

export const problems = [
  { title: "दिनभर की सुस्ती और थकान", text: "काम खत्म होने से पहले ही शरीर साथ छोड़ देता है?" },
  { title: "जोश और स्टैमिना की कमी", text: "क्या आप पहले जैसा उत्साह महसूस नहीं करते?" },
  { title: "मानसिक तनाव और भारीपन", text: "ऑफिस का स्ट्रेस पर्सनल लाइफ खराब कर रहा है?" },
  { title: "खोखलापन और कमजोरी", text: "शरीर को अंदर से खोखला कर दिया है?" },
];

export const solutions = [
  { title: "100% शुद्ध और आयुर्वेदिक", text: "बिना किसी साइड इफेक्ट के शरीर को कुदरती पोषण देता है।" },
  { title: "जड़ से सुस्ती का खात्मा", text: "यह आपकी नसों में नई जान फूंकता है और आलस को मिटाता है।" },
  { title: "फौलादी ताकत और जोश", text: "खोई हुई ताकत को वापस लाकर शरीर में नया उत्साह भरता है।" },
];

export const ingredients: { name: string; image: StaticImageData }[] = [
  { name: "Heel Kalan", image: heelKalan },
  { name: "Singhara", image: singhara },
  { name: "Halela Siyah", image: halelaSiyah },
  { name: "Gul-e-Surkh", image: gulESurkh },
];

export const benefits: { title: string; text: string; image: StaticImageData }[] = [
  { title: "भरपूर ठहराव", text: "समय की चिंता छोड़ें, अब होगा हर लम्हा आपके नाम।", image: benefitTiming },
  { title: "फौलादी मजबूती", text: "शरीर के अंग-अंग में पत्थर जैसी जान और कड़कपन।", image: benefitSakhti },
  { title: "धातु का गाढ़ापन", text: "अंदरूनी पोषण से शरीर को अंदर से फौलाद बनाता है।", image: benefitVirya },
  { title: "अथाह स्टैमिना", text: "दिन भर की थकान गायब, हर वक्त जोश और स्फूर्ति।", image: benefitStamina },
];

export const offerPoints = [
  "✨ असली स्वर्ण भस्म और ईरानी केसर",
  "✨ पूरे भारत में फ्री डिलीवरी (Free Delivery)",
  "✨ कैश ऑन डिलीवरी उपलब्ध (COD Available)",
  "✨ 100% गोपनीय और सुरक्षित डिलीवरी",
];

export const reviews: { stars: 4 | 5; title: string; text: string; author: string }[] = [
  {
    stars: 5,
    title: "भरपूर ठहराव और नया जोश",
    text: "15 दिन में ही टाइमिंग में गजब का सुधार आया है। अब शरीर थकता नहीं है और जोश बना रहता है।",
    author: "अंकित खन्ना, पंजाब",
  },
  {
    stars: 4,
    title: "असली फौलादी मजबूती",
    text: "सख्ती की समस्या के लिए इससे बेहतर कुछ नहीं। शरीर के अंग-अंग में नई जान महसूस होती है।",
    author: "इरफ़ान खान, हैदराबाद",
  },
  {
    stars: 5,
    title: "दिनभर की सुस्ती गायब",
    text: "ऑफिस की थकान अब बिल्कुल महसूस नहीं होती। पूरा दिन शरीर में एनर्जी बनी रहती है।",
    author: "संजय मेहता, मुंबई",
  },
  {
    stars: 5,
    title: "धातु का गाढ़ापन और शक्ति",
    text: "वीर्य के पतलेपन की वजह से कमजोरी थी, इसके सेवन से शरीर अंदर से फौलाद बन गया है।",
    author: "राहुल यादव, गाजीपुर",
  },
  {
    stars: 4,
    title: "उम्र में 25 वाला जोश",
    text: "45 की उम्र में भी वही पुरानी ताकत महसूस कर रहा हूँ। ये वाकई रगों में बिजली दौड़ा देता है।",
    author: "कुलदीप सिंह, चंडीगढ़",
  },
  {
    stars: 5,
    title: "दिमागी सुकून और ताकत",
    text: "स्ट्रेस की वजह से बहुत दिक्कत थी। आयुर्वेदिक बुलेट कैप्सूल ने शरीर के साथ दिमाग को भी पावरफुल बनाया है।",
    author: "आसिफ रजा, लखनऊ",
  },
  {
    stars: 5,
    title: "पैसा वसूल क्वालिटी",
    text: "रिजल्ट्स देखने के बाद कह सकता हूँ कि ये हर पैसे की कीमत वसूल है। बेहतरीन आयुर्वेदिक बुलेट कैप्सूल।",
    author: "विजय राठी, रोहतक",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "कितने दिनों में असर दिखना शुरू होगा?",
    answer:
      "आमतौर पर 7 से 10 दिनों के नियमित इस्तेमाल के बाद आपको शरीर में नई ऊर्जा और जोश महसूस होने लगेगा। पूरा कोर्स 80-90 दिनों का होता है।",
  },
  {
    question: "इसे इस्तेमाल करने का सही तरीका क्या है?",
    answer:
      "रोजाना रात को सोने से पहले एक चम्मच (लगभग 3-5 ग्राम) आयुर्वेदिक बुलेट कैप्सूल हल्के गुनगुने दूध के साथ लें। बेहतर रिजल्ट के लिए इसे खाली पेट न लें।",
  },
  {
    question: "क्या इसका कोई साइड इफेक्ट है?",
    answer:
      "आयुर्वेदिक बुलेट कैप्सूल़ पूरी तरह से शुद्ध अर्क और कुश्तों (जैसे चांदी भस्म) से तैयार किया गया है। इसमें किसी भी तरह के हानिकारक केमिकल या सिंथेटिक स्टेरॉयड का इस्तेमाल नहीं किया गया है, इसलिए यह सामन्यतः सुरक्षित है। यदि आपको इसमें शामिल किसी तत्व से एलर्जी हो तो ऐसी स्थिति में थोड़ी समस्या आ सकती है।",
  },
  {
    question: "क्या शुगर के मरीज इसे ले सकते हैं?",
    answer:
      "चूंकि इसमें शहद (Asal) का इस्तेमाल होता है, इसलिए हम शुगर के मरीजों को सलाह देते हैं कि वे इसे लेने से पहले अपने डॉक्टर से मशवरा जरूर करें।",
  },
  {
    question: "डिलीवरी में कितना समय लगता है?",
    answer:
      "ऑर्डर करने के बाद 3 से 5 वर्किंग डेज के अंदर प्रोडक्ट आपके पास पहुंच जाता है। हम पूरे भारत में फ्री होम डिलीवरी देते हैं।",
  },
];
