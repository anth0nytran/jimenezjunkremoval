import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustSignals from './components/TrustSignals';
import BentoServices from './components/BentoServices';
import HowItWorks from './components/HowItWorks';
import ServiceAreas from './components/ServiceAreas';
import QuoteForm from './components/QuoteForm';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const faqStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Do you offer same-day junk removal in Pasadena and Houston?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Same-day junk removal service is available throughout Pasadena, Houston, and surrounding cities based on crew availability. Call us early in the day for the best chance at same-day pickup.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are you available after normal business hours?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We provide 24/7 junk removal availability, including after-hours and weekend appointments to fit your schedule.',
      },
    },
    {
      '@type': 'Question',
      name: 'What areas do you serve for junk removal?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We serve Pasadena, Houston, Baytown, Alvin, Pearland, Friendswood, League City, Clear Lake, and the entire Greater Houston area.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you handle heavy items like hot tubs and sheds?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We specialize in light demolition and heavy hauling in the Houston area. Our crew has the equipment to safely remove hot tubs, sheds, playsets, and other large structures.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much does junk removal cost in Pasadena TX?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pricing is based on volume — how much space your items take up in our truck. We provide upfront, transparent quotes with no hidden fees. Call (281) 924-7955 for a free estimate.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you offer free estimates for junk removal?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We provide free, no-obligation estimates for all junk removal jobs. You can call us at (281) 924-7955 or text us a photo of what you need removed for a quick quote.',
      },
    },
  ],
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <TrustSignals />
        <BentoServices />
        <HowItWorks />
        <ServiceAreas />
        <QuoteForm />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
