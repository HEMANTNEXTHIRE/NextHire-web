import type { Metadata } from 'next'
import Script from 'next/script'
import ReduxProvider from '@/components/ReduxProvider'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import NotificationContainer from '@/components/ui/Notification'
import PostHogProvider from '@/components/PostHogProvider'
import CalInit from '@/components/CalInit'
import FinSheet from '@/components/ui/FinSheet'
import { CANDIDATE_TIERS, tierPrice } from '@/lib/pricing'
import '@/styles/globals.css'
import '@/styles/system.css'

const SOCIAL_PROFILES = [
  'https://x.com/Nexthire_',
  'https://www.reddit.com/r/Nexthire/',
  'https://www.instagram.com/next.hire/',
  'https://www.linkedin.com/company/nexthire-technologies/',
]

const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
const BING_SITE_VERIFICATION = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
const FACEBOOK_DOMAIN_VERIFICATION = '5rzx6tkty2m3aijysw3wsneahxy40t'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.nexthireconsulting.com'),
  title: {
    default: 'NextHire | Your AI Job Search Agent. Get Hired Faster',
    template: '%s | NextHire',
  },
  description:
    'NextHire is an AI-powered job search agent. Escape apply-and-pray — AI auto-applies to hundreds of roles, builds ATS-optimized resumes, reaches hiring managers directly, and coaches you through interviews.',
  icons: {
    icon: '/Image/Nexthire.png',
    apple: '/Image/Nexthire.png',
  },
  openGraph: {
    type: 'website',
    siteName: 'NextHire',
    locale: 'en_US',
    url: 'https://www.nexthireconsulting.com',
    title: 'NextHire | Your AI Job Search Agent. Get Hired Faster',
    description:
      'AI scans millions of jobs, applies on your behalf, reaches hiring managers directly, and coaches you through interviews. 200K+ careers transformed.',
    images: [
      {
        url: '/Image/Nexthire.png',
        width: 1200,
        height: 630,
        alt: 'NextHire — AI Job Search Agent',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@nexthirehq',
    title: 'NextHire | Your AI Job Search Agent',
    description:
      'AI auto-applies to hundreds of roles, builds ATS-optimized resumes, reaches hiring managers directly, and coaches you through interviews.',
    images: ['/Image/Nexthire.png'],
  },
  alternates: {
    canonical: 'https://www.nexthireconsulting.com',
  },
  verification: {
    ...(GOOGLE_SITE_VERIFICATION ? { google: GOOGLE_SITE_VERIFICATION } : {}),
    other: {
      ...(BING_SITE_VERIFICATION ? { 'msvalidate.01': BING_SITE_VERIFICATION } : {}),
      'facebook-domain-verification': FACEBOOK_DOMAIN_VERIFICATION,
    },
  },
}

const starterUsd = tierPrice(CANDIDATE_TIERS.find(t => t.id === 'starter')!, 'US').monthly

const softwareApplicationSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'NextHire',
  url: 'https://www.nexthireconsulting.com',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description:
    'AI-powered job search agent and career growth platform. Automates job applications, builds ATS-optimized resumes, reaches hiring managers directly, and coaches candidates through interviews.',
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'USD',
    lowPrice: '0',
    highPrice: tierPrice(CANDIDATE_TIERS.find(t => t.id === 'max')!, 'US').monthly.toFixed(2),
    offerCount: CANDIDATE_TIERS.length,
    description: `Free plan available. Paid plans from $${starterUsd.toFixed(2)}/month.`,
  },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'NextHire Consulting',
  alternateName: 'NextHire',
  url: 'https://www.nexthireconsulting.com',
  logo: 'https://www.nexthireconsulting.com/Image/Nexthire.png',
  email: 'support@nexthireconsulting.com',
  description:
    'AI-powered career growth and job placement platform helping candidates get hired faster through automated applications, ATS-optimized resumes, direct recruiter outreach, and real-time interview coaching.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '2810 N Church St, STE 89560',
    addressLocality: 'Wilmington',
    addressRegion: 'DE',
    postalCode: '19802',
    addressCountry: 'US',
  },
  sameAs: SOCIAL_PROFILES,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Signed in to the app? The homepage sends you straight there, before it paints.
            The app sets nh_signed_in=1 on .nexthireconsulting.com at login (no token in it) and
            clears it at logout. A link with ?stay=1 keeps you here for the visit. The app checks the
            session first and sends you back here (with ?stay=1) if it has run out. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var q=location.search;if(/[?&]stay=1/.test(q)){sessionStorage.setItem('nh_stay','1');return}if(sessionStorage.getItem('nh_stay'))return;var p=location.pathname;if(p!=='/'&&p!=='/index.html')return;if(!/(?:^|;\\s*)nh_signed_in=1(?:;|$)/.test(document.cookie))return;location.replace('https://app.nexthireconsulting.com/?from=www'+(q?'&'+q.slice(1):''))}catch(e){}})();`,
          }}
        />
        {/* Schema.org — SoftwareApplication */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationSchema) }}
        />
        {/* Schema.org — Organization (separate node so Google Knowledge Graph picks it up cleanly) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />

        {/* DNS prefetch for analytics and third-party scripts */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://cdn.jsdelivr.net" />

        {/* Google Tag Manager */}
        <Script id="gtm-head" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-MW22WQ6Q');`}
        </Script>

        {/* Intercom Messenger (Fin) */}
        <Script id="intercom-messenger" strategy="lazyOnload">
          {`window.intercomSettings={api_base:'https://api-iam.intercom.io',app_id:'r3424s28'};
          (function(){var w=window,ic=w.Intercom;if(typeof ic==='function'){ic('reattach_activator');ic('update',w.intercomSettings);}else{
          var d=document,i=function(){i.c(arguments);};i.q=[];i.c=function(a){i.q.push(a);};w.Intercom=i;
          var s=d.createElement('script');s.type='text/javascript';s.async=true;s.src='https://widget.intercom.io/widget/r3424s28';
          var x=d.getElementsByTagName('script')[0];x.parentNode.insertBefore(s,x);}})();`}
        </Script>

        {/* Finsweet Cookie Consent */}
        <Script
          src="https://cdn.jsdelivr.net/npm/@finsweet/cookie-consent@1/fs-cc.js"
          strategy="afterInteractive"
          data-fs-cc-mode="opt-in"
          data-fs-cc-debug="false"
        />

        {/* Google Fonts: Inter, with its optical-size axis so large text uses the display cut */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,300..900;1,14..32,300..900&display=swap"
          rel="stylesheet"
        />

        {/* Webflow base CSS (loaded directly to avoid PostCSS parsing of minified file) */}
        <link rel="stylesheet" href="/styles/e25-algotale.min.css" />

        {/* Finsweet components config */}
        <Script
          src="https://cdn.prod.website-files.com/660dcc7f45ad8881324199b5%2F6544eda5f000985a163a8687%2F67854ef87ab319a37d086746%2Ffinsweetcomponentsconfig-1.0.7.js"
          type="module"
          strategy="afterInteractive"
          data-site-id="660dcc7f45ad8881324199b5"
          data-finsweet="components"
        />
      </head>
      <body className="andl-body">
        {/* GTM noscript */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MW22WQ6Q"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>

        <CalInit />
        <FinSheet />
        <PostHogProvider>
          <ReduxProvider>
            <Header />
            <main>{children}</main>
            <Footer />
            <NotificationContainer />
          </ReduxProvider>
        </PostHogProvider>
      </body>
    </html>
  )
}
