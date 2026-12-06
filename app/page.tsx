import ChatWidget from '@/components/ChatWidget';
import Header from '@/components/Header';
import RevealObserver from '@/components/RevealObserver';
import Hero from '@/components/sections/Hero';
import Impact from '@/components/sections/Impact';
import OpenSource from '@/components/sections/OpenSource';
import { AwardsSection, Contact, Footer, Journey, Skills } from '@/components/sections/Rest';
import Work from '@/components/sections/Work';
import { SITE } from '@/lib/content';

// Lets Google show the right person for a name search.
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE.name,
  jobTitle: 'SDET (Software Development Engineer in Test)',
  worksFor: { '@type': 'Organization', name: 'Bajaj Finserv Health' },
  address: { '@type': 'PostalAddress', addressLocality: 'Pune', addressCountry: 'IN' },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Shri Ramdeobaba College of Engineering and Management, Nagpur' },
    { '@type': 'EducationalOrganization', name: 'C-DAC' },
  ],
  url: `${SITE.url}/`,
  image: `${SITE.url}/assets/bhushan.webp`,
  sameAs: ['https://www.linkedin.com/in/bhushanupwanshi', SITE.github, SITE.npm],
  knowsAbout: ['Test automation', 'Playwright', 'Selenium WebDriver', 'REST Assured', 'Apache Kafka', 'AI agents', 'RAG', 'LLM evaluation'],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <Header />
      <main id="top">
        <Hero />
        <Impact />
        <Work />
        <AwardsSection />
        <OpenSource />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
      <RevealObserver />
    </>
  );
}
