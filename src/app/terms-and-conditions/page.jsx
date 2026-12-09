import LegalPage from "@/components/Legal/LegalPage";
import { pageMetadata, pages } from "@/lib/site";

export const metadata = pageMetadata(pages.terms);

const content = {
  EN: {
    eyebrow: "Legal",
    title: "Terms & Conditions",
    intro:
      "These terms apply when you use the Uttara Sign website or request a signage quotation from us. Please read them before submitting an inquiry.",
    updated: "9 December 2026",
    sections: [
      {
        heading: "Using this website",
        body: [
          "The content on this website is provided for general information about our signage services. You agree not to misuse the website, submit false information or attempt to interfere with its operation.",
        ],
      },
      {
        heading: "Quotations",
        body: [
          "Submitting a quote request does not create an order or a contract. Prices depend on design, size, materials, lighting, location and installation requirements, and are confirmed only in a written quotation from Uttara Sign.",
          "Each quotation states its own validity period, scope, payment terms and timeline. Those terms apply to the project once you accept the quotation.",
        ],
      },
      {
        heading: "Site visits, delivery and installation",
        body: [
          "We accept inquiries from across Bangladesh. Site visits and installation are focused on Dhaka; delivery and installation outside Dhaka are confirmed project by project.",
        ],
      },
      {
        heading: "Designs and artwork",
        body: [
          "You confirm that you have the right to use any logo, brand name or artwork you send us for your signage. Design proposals prepared by Uttara Sign remain our property until the related project is confirmed under the agreed quotation terms.",
        ],
      },
      {
        heading: "Images on this website",
        body: [
          "Some images on this website are illustrative examples used to show signage categories and styles. Unless a project is clearly identified as completed Uttara Sign work, images should not be read as our client projects.",
        ],
      },
      {
        heading: "Limitation of liability",
        body: [
          "We work to keep website information accurate and up to date, but it may change without notice. Uttara Sign is not liable for losses arising from reliance on general website content; the terms of your accepted quotation govern your project.",
        ],
      },
      {
        heading: "Governing law",
        body: [
          "These terms are governed by the laws of Bangladesh. We may update them from time to time; the latest version will always be published on this page.",
        ],
      },
    ],
  },
  বাংলা: {
    eyebrow: "আইনি তথ্য",
    title: "শর্তাবলি",
    intro:
      "উত্তরা সাইনের ওয়েবসাইট ব্যবহার বা সাইনেজ কোটেশন চাওয়ার ক্ষেত্রে এই শর্তাবলি প্রযোজ্য। জিজ্ঞাসা পাঠানোর আগে অনুগ্রহ করে পড়ে নিন।",
    updated: "৯ ডিসেম্বর ২০২৬",
    sections: [
      {
        heading: "ওয়েবসাইট ব্যবহার",
        body: [
          "এই ওয়েবসাইটের কনটেন্ট আমাদের সাইনেজ সেবা সম্পর্কে সাধারণ তথ্যের জন্য। ওয়েবসাইটের অপব্যবহার, ভুল তথ্য প্রদান বা এর কার্যক্রমে বাধা দেওয়ার চেষ্টা না করতে আপনি সম্মত হচ্ছেন।",
        ],
      },
      {
        heading: "কোটেশন",
        body: [
          "কোটেশনের অনুরোধ পাঠালেই কোনো অর্ডার বা চুক্তি তৈরি হয় না। মূল্য নির্ভর করে ডিজাইন, সাইজ, ম্যাটেরিয়াল, লাইটিং, লোকেশন ও ইনস্টলেশনের প্রয়োজনের উপর, এবং শুধু উত্তরা সাইনের লিখিত কোটেশনে তা নিশ্চিত করা হয়।",
          "প্রতিটি কোটেশনে তার মেয়াদ, কাজের পরিধি, পেমেন্টের শর্ত ও সময়সীমা উল্লেখ থাকে। কোটেশন গ্রহণ করলে সেই শর্তগুলোই প্রজেক্টে প্রযোজ্য হবে।",
        ],
      },
      {
        heading: "সাইট ভিজিট, ডেলিভারি ও ইনস্টলেশন",
        body: [
          "আমরা সারা বাংলাদেশ থেকে জিজ্ঞাসা গ্রহণ করি। সাইট ভিজিট ও ইনস্টলেশন ঢাকা-কেন্দ্রিক; ঢাকার বাইরে ডেলিভারি ও ইনস্টলেশন প্রজেক্ট অনুযায়ী নিশ্চিত করা হয়।",
        ],
      },
      {
        heading: "ডিজাইন ও আর্টওয়ার্ক",
        body: [
          "সাইনেজের জন্য যে লোগো, ব্র্যান্ড নাম বা আর্টওয়ার্ক পাঠাবেন, তা ব্যবহারের অধিকার আপনার আছে বলে আপনি নিশ্চিত করছেন। সংশ্লিষ্ট প্রজেক্ট কোটেশনের শর্ত অনুযায়ী নিশ্চিত না হওয়া পর্যন্ত উত্তরা সাইনের তৈরি ডিজাইন প্রস্তাব আমাদের সম্পত্তি থাকবে।",
        ],
      },
      {
        heading: "ওয়েবসাইটের ছবি",
        body: [
          "ওয়েবসাইটের কিছু ছবি সাইনেজের ধরন ও স্টাইল বোঝাতে উদাহরণ হিসেবে ব্যবহৃত। কোনো প্রজেক্ট স্পষ্টভাবে উত্তরা সাইনের সম্পন্ন কাজ হিসেবে উল্লেখ না থাকলে, সেই ছবিকে আমাদের ক্লায়েন্ট প্রজেক্ট হিসেবে গণ্য করা যাবে না।",
        ],
      },
      {
        heading: "দায় সীমাবদ্ধতা",
        body: [
          "ওয়েবসাইটের তথ্য সঠিক ও হালনাগাদ রাখতে আমরা চেষ্টা করি, তবে তা পূর্ব নোটিশ ছাড়াই পরিবর্তন হতে পারে। ওয়েবসাইটের সাধারণ তথ্যের উপর নির্ভর করে কোনো ক্ষতির দায় উত্তরা সাইন নেবে না; আপনার প্রজেক্ট গৃহীত কোটেশনের শর্ত অনুযায়ী পরিচালিত হবে।",
        ],
      },
      {
        heading: "প্রযোজ্য আইন",
        body: [
          "এই শর্তাবলি বাংলাদেশের আইন দ্বারা পরিচালিত। সময়ে সময়ে এগুলো হালনাগাদ হতে পারে; সর্বশেষ সংস্করণ সবসময় এই পাতায় প্রকাশ করা হবে।",
        ],
      },
    ],
  },
};

export default function TermsPage() {
  return <LegalPage content={content} />;
}
