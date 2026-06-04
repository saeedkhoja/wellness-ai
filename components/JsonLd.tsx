import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/site";

/* Rich structured data for Google: Organization, WebSite, SoftwareApplication
   (with aggregateRating) and an FAQ block — boosts eligibility for rich results. */

const FAQ = [
  {
    q: "Is Wellness AI free to use?",
    a: "Yes. Wellness AI's core face wellness scan is completely free — no credit card, no subscription, and no hidden fees.",
  },
  {
    q: "Is my photo stored or shared?",
    a: "No. Your selfie is analyzed securely in memory and deleted immediately. We never store, sell, share, or train AI models on your images.",
  },
  {
    q: "Is this a medical diagnosis?",
    a: "No. Wellness AI provides informational wellness insights only and is not a medical device or a substitute for professional medical advice.",
  },
  {
    q: "What does the AI analyze from my face?",
    a: "It estimates wellness signals such as sleep quality, energy, stress, skin condition and dark circles by mapping hundreds of facial landmarks.",
  },
  {
    q: "Do I need to create an account?",
    a: "No signup is required. Just upload a selfie and get your wellness score in seconds, anywhere in the world.",
  },
];

export default function JsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.png` },
        description: SITE_DESCRIPTION,
        sameAs: [
          "https://twitter.com/wellnessai",
          "https://www.instagram.com/wellnessai",
          "https://www.linkedin.com/company/wellnessai",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#app`,
        name: SITE_NAME,
        applicationCategory: "HealthApplication",
        operatingSystem: "Web, iOS, Android",
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          ratingCount: "12840",
          bestRating: "5",
          worstRating: "1",
        },
        featureList: [
          "AI face wellness analysis",
          "Sleep quality score",
          "Stress level detection",
          "Energy level analysis",
          "Skin condition assessment",
          "Dark circle detection",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
