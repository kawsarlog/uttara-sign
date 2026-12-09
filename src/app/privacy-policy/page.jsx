import LegalPage from "@/components/Legal/LegalPage";
import { pageMetadata, pages, site } from "@/lib/site";

export const metadata = pageMetadata(pages.privacy);

const content = {
  EN: {
    eyebrow: "Legal",
    title: "Privacy Policy",
    intro:
      "This policy explains what information Uttara Sign collects when you use our website or contact us, how we use it, and the choices you have.",
    updated: "9 December 2026",
    sections: [
      {
        heading: "Information we collect",
        body: [
          "We only collect information you choose to share with us, for example when you submit a quote request or contact form, call us, email us or message us on WhatsApp.",
        ],
        list: [
          "Contact details: your name, phone/WhatsApp number, email address and business or organisation name.",
          "Project details: project location, required signage service, approximate size, material or lighting preferences, budget range, timeline, description and any reference images or artwork you upload.",
          "Technical information: basic data your browser sends, such as pages visited, referring page and campaign (UTM) parameters, used to understand how visitors find us.",
        ],
      },
      {
        heading: "How we use your information",
        body: ["We use the information you provide to:"],
        list: [
          "Respond to your inquiry and prepare a signage quotation.",
          "Arrange consultations, site visits, measurement, production, delivery and installation.",
          "Contact you about your project by phone, WhatsApp or email.",
          "Improve our website, services and advertising.",
        ],
      },
      {
        heading: "Sharing your information",
        body: [
          "We do not sell your personal information. We share it only where needed to deliver your project (for example with installation staff or delivery partners), with service providers that help us run the website and communications, or when required by law.",
        ],
      },
      {
        heading: "Cookies and local storage",
        body: [
          "Our website stores your language and light/dark theme preference in your browser so the site remembers your choice. If we use analytics or advertising tools (such as Google Analytics or Meta Pixel), they may set cookies to measure visits and campaign performance. You can clear or block cookies in your browser settings.",
        ],
      },
      {
        heading: "Data retention and security",
        body: [
          "We keep inquiry and project records for as long as needed to serve you and to meet business and legal requirements. We take reasonable measures to protect your information, but no method of transmission over the internet is completely secure.",
        ],
      },
      {
        heading: "Your choices",
        body: [
          `You can ask us to access, correct or delete the personal information you have shared with us by contacting ${site.email} or calling ${site.phone}.`,
        ],
      },
      {
        heading: "Changes to this policy",
        body: [
          "We may update this policy from time to time. The latest version will always be available on this page with the date it was last updated.",
        ],
      },
    ],
  },
  বাংলা: {
    eyebrow: "আইনি তথ্য",
    title: "প্রাইভেসি পলিসি",
    intro:
      "আপনি আমাদের ওয়েবসাইট ব্যবহার করলে বা আমাদের সাথে যোগাযোগ করলে উত্তরা সাইন কী তথ্য সংগ্রহ করে, কীভাবে ব্যবহার করে এবং আপনার কী কী সুযোগ আছে, এই নীতিতে তা ব্যাখ্যা করা হয়েছে।",
    updated: "৯ ডিসেম্বর ২০২৬",
    sections: [
      {
        heading: "আমরা যে তথ্য সংগ্রহ করি",
        body: [
          "আপনি নিজে যে তথ্য শেয়ার করেন আমরা শুধু সেটুকুই সংগ্রহ করি; যেমন কোটেশন বা যোগাযোগ ফর্ম পূরণ করলে, ফোন, ইমেইল বা হোয়াটসঅ্যাপে যোগাযোগ করলে।",
        ],
        list: [
          "যোগাযোগের তথ্য: আপনার নাম, ফোন/হোয়াটসঅ্যাপ নম্বর, ইমেইল এবং প্রতিষ্ঠানের নাম।",
          "প্রজেক্টের তথ্য: প্রজেক্টের লোকেশন, প্রয়োজনীয় সাইনেজ সেবা, আনুমানিক সাইজ, ম্যাটেরিয়াল বা লাইটিং পছন্দ, বাজেট, সময়সীমা, বিবরণ এবং আপলোড করা রেফারেন্স ছবি বা আর্টওয়ার্ক।",
          "প্রযুক্তিগত তথ্য: ব্রাউজার যে সাধারণ তথ্য পাঠায়, যেমন কোন পেজ দেখা হয়েছে, কোন পেজ থেকে এসেছেন এবং ক্যাম্পেইন (UTM) প্যারামিটার।",
        ],
      },
      {
        heading: "তথ্য কীভাবে ব্যবহার করি",
        body: ["আপনার দেওয়া তথ্য আমরা ব্যবহার করি:"],
        list: [
          "আপনার জিজ্ঞাসার উত্তর দিতে এবং সাইনেজ কোটেশন তৈরি করতে।",
          "পরামর্শ, সাইট ভিজিট, মাপ নেওয়া, প্রোডাকশন, ডেলিভারি ও ইনস্টলেশনের ব্যবস্থা করতে।",
          "ফোন, হোয়াটসঅ্যাপ বা ইমেইলে আপনার প্রজেক্ট নিয়ে যোগাযোগ করতে।",
          "আমাদের ওয়েবসাইট, সেবা ও বিজ্ঞাপন উন্নত করতে।",
        ],
      },
      {
        heading: "তথ্য শেয়ার করা",
        body: [
          "আমরা আপনার ব্যক্তিগত তথ্য বিক্রি করি না। শুধু প্রজেক্ট সম্পন্ন করার প্রয়োজনে (যেমন ইনস্টলেশন বা ডেলিভারি টিম), ওয়েবসাইট ও যোগাযোগ পরিচালনায় সহায়ক সার্ভিস প্রোভাইডারের সাথে, অথবা আইনগতভাবে প্রয়োজন হলে তথ্য শেয়ার করা হয়।",
        ],
      },
      {
        heading: "কুকি ও লোকাল স্টোরেজ",
        body: [
          "আপনার ভাষা এবং লাইট/ডার্ক থিমের পছন্দ মনে রাখতে ওয়েবসাইট আপনার ব্রাউজারে তা সংরক্ষণ করে। আমরা যদি অ্যানালিটিক্স বা বিজ্ঞাপন টুল (যেমন Google Analytics বা Meta Pixel) ব্যবহার করি, সেগুলো ভিজিট ও ক্যাম্পেইন পরিমাপের জন্য কুকি ব্যবহার করতে পারে। ব্রাউজার সেটিংস থেকে কুকি মুছে ফেলা বা বন্ধ করা যায়।",
        ],
      },
      {
        heading: "তথ্য সংরক্ষণ ও নিরাপত্তা",
        body: [
          "সেবা দেওয়া এবং ব্যবসায়িক ও আইনি প্রয়োজন পূরণের জন্য যতদিন দরকার, ততদিন আমরা জিজ্ঞাসা ও প্রজেক্টের রেকর্ড রাখি। তথ্য সুরক্ষায় আমরা যুক্তিসংগত ব্যবস্থা নিই, তবে ইন্টারনেটে কোনো পদ্ধতিই সম্পূর্ণ নিরাপদ নয়।",
        ],
      },
      {
        heading: "আপনার অধিকার",
        body: [
          `আপনার শেয়ার করা ব্যক্তিগত তথ্য দেখতে, সংশোধন করতে বা মুছে ফেলতে ${site.email} ঠিকানায় ইমেইল করুন অথবা ${site.phone} নম্বরে কল করুন।`,
        ],
      },
      {
        heading: "এই নীতির পরিবর্তন",
        body: [
          "সময়ে সময়ে এই নীতি হালনাগাদ হতে পারে। সর্বশেষ সংস্করণ সবসময় হালনাগাদের তারিখসহ এই পাতায় পাওয়া যাবে।",
        ],
      },
    ],
  },
};

export default function PrivacyPolicyPage() {
  return <LegalPage content={content} />;
}
