import type { Metadata } from 'next';
import './globals.css';
import StickyCall from './components/StickyCall';

export const metadata: Metadata = {
  metadataBase: new URL('https://jimenezjunkremoval.com'),
  title: {
    default: 'Jimenez Junk Removal | Same-Day Junk Removal in Pasadena & Houston TX',
    template: '%s | Jimenez Junk Removal',
  },
  description:
    'Pasadena TX junk removal service available 24/7. Same-day furniture disposal, construction debris cleanup, foreclosure cleanouts, and light demolition across Houston, Baytown, Pearland & more. Call (281) 924-7955 for a free estimate.',
  openGraph: {
    title: 'Jimenez Junk Removal | Same-Day Junk Hauling in Pasadena & Houston TX',
    description:
      '24/7 junk removal, furniture disposal, construction debris cleanup, and property cleanouts in Pasadena, Houston, Baytown, Pearland, and surrounding cities. Free estimates — call (281) 924-7955.',
    url: 'https://jimenezjunkremoval.com',
    siteName: 'Jimenez Junk Removal',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/images/logo_no_bg.png',
        width: 1200,
        height: 630,
        alt: 'Jimenez Junk Removal — Professional Junk Hauling in Pasadena and Houston TX',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jimenez Junk Removal | Pasadena & Houston TX',
    description: 'Same-day junk removal, cleanouts, and light demolition. 24/7 availability. Call (281) 924-7955.',
    images: ['/images/logo_no_bg.png'],
  },
  icons: {
    icon: '/images/logo_no_bg.png',
    shortcut: '/images/logo_no_bg.png',
    apple: '/images/logo_no_bg.png',
  },
  alternates: {
    canonical: 'https://jimenezjunkremoval.com',
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://jimenezjunkremoval.com',
  name: 'Jimenez Junk Removal',
  url: 'https://jimenezjunkremoval.com',
  telephone: '+12819247955',
  email: 'info@jimenezjunkremoval.com',
  description:
    'Professional junk removal service in Pasadena TX serving the Greater Houston area. Same-day pickup, 24/7 availability, furniture disposal, construction debris cleanup, foreclosure cleanouts, and light demolition.',
  image: 'https://jimenezjunkremoval.com/images/logo_no_bg.png',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Pasadena',
    addressRegion: 'TX',
    postalCode: '77501',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 29.6911,
    longitude: -95.2091,
  },
  areaServed: [
    { '@type': 'City', name: 'Pasadena', containedInPlace: { '@type': 'State', name: 'Texas' } },
    { '@type': 'City', name: 'Houston', containedInPlace: { '@type': 'State', name: 'Texas' } },
    { '@type': 'City', name: 'Baytown', containedInPlace: { '@type': 'State', name: 'Texas' } },
    { '@type': 'City', name: 'Alvin', containedInPlace: { '@type': 'State', name: 'Texas' } },
    { '@type': 'City', name: 'Pearland', containedInPlace: { '@type': 'State', name: 'Texas' } },
    { '@type': 'City', name: 'Friendswood', containedInPlace: { '@type': 'State', name: 'Texas' } },
    { '@type': 'City', name: 'League City', containedInPlace: { '@type': 'State', name: 'Texas' } },
    { '@type': 'City', name: 'Clear Lake', containedInPlace: { '@type': 'State', name: 'Texas' } },
  ],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  priceRange: '$$',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Junk Removal Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Residential Junk Removal', description: 'Full-service residential haul-offs in Pasadena and Houston TX. Garage cleanouts, yard debris, and whole-home clearing.' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Furniture Disposal', description: 'Same-day furniture and mattress removal in the Greater Houston area. Sofas, beds, recliners, and bulky items.' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Construction Debris Cleanup', description: 'Post-renovation and construction debris hauling. Wood, drywall, tile, and remodeling waste removal.' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Foreclosure & Property Cleanouts', description: 'Complete property cleanout services for landlords, realtors, and property managers in Houston and Pasadena.' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Appliance Recycling', description: 'Eco-friendly appliance removal and recycling. Washers, dryers, refrigerators, dishwashers, and more.' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Light Demolition', description: 'Shed removal, hot tub demolition, playset teardown, and small structure demolition in the Houston area.' } },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="antialiased">
        {children}
        <StickyCall />
      </body>
    </html>
  );
}
