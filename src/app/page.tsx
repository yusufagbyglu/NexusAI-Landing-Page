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
import { absoluteUrl, siteConfig } from "@/lib/site";

export default function Home() {
  const url = absoluteUrl();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${url}#org`,
              name: siteConfig.name,
              url,
              logo: absoluteUrl("/icon-512.png"),
            },
            {
              "@type": "WebSite",
              "@id": `${url}#website`,
              url,
              name: siteConfig.name,
              publisher: { "@id": `${url}#org` },
              inLanguage: siteConfig.language,
            },
            {
              "@type": "SoftwareApplication",
              name: siteConfig.name,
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
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Testimonials />
        <Pricing />
        <Faq />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
