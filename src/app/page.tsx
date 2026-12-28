import Header from "@/components/shared/header";
import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Testimonials } from "@/components/sections/testimonials";
import Pricing from "@/components/sections/pricing";
import Faq from "@/components/sections/faq";
import CallToAction from "@/components/sections/CallToAction";
import Footer from "@/components/shared/footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqItems } from "@/lib/faq";
import { siteConfig } from "@/lib/site";

export default function Home() {
  const url = "";
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${url}/#org`,
              name: "NexusAI",
              url,
              logo: `${url}/icon.png`,
              // sameAs: [
              //   "https://github.com/app_name",
              //   "https://linkedin.com/company/app_name",
              //   "https://twitter.com/app_name",
              // ],
            },
            {
              "@type": "WebSite",
              "@id": `${url}/#website`,
              url,
              name: "NexusAI",
              publisher: { "@id": `${url}/#org` },
              inLanguage: "en",
            },
            {
              "@type": "SoftwareApplication",
              name: "NexusAI",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              description: siteConfig.description,
            },
            {
              "@type": "FAQPage",
              mainEntity: faqItems.map(({ question, answer }) => ({
                "@type": "Question",
                name: question,
                acceptedAnswer: { "@type": "Answer", text: answer },
              })),
            },
          ],
        }}
      />

      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <Faq />
      <CallToAction />
      <Footer />
    </>
  );
}
