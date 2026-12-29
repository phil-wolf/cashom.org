import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Reciprocity = () => (
  <div className="min-h-screen">
    <Seo
      title="Reciprocity at CashoM"
      description="How CashoM gives back, invests in impact and offers scholarships."
      path="/reciprocity"
    />
    <Header />
    <main className="py-16 md:py-24 bg-parchment border-t border-ink-brown/10">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-ink-brown mb-5">
              Reciprocity
            </h1>
            <p className="text-lg text-ink-brown/70 leading-relaxed">
              Reciprocity is the first thing we teach, so we build it into how we run our business. As CashoM grows, 10% of our annual net profit goes back into the world: 5% given away and 5% invested.
            </p>
          </div>

          <div className="space-y-10 text-base text-ink-brown/70 leading-relaxed">
            <section aria-labelledby="giveback-heading" className="space-y-4">
              <h2 id="giveback-heading" className="text-2xl font-serif font-bold text-ink-brown">Giveback</h2>
              <p>CashoM commits 5% of its annual net profit to nonprofits working on:</p>
              <ul className="list-disc pl-6 space-y-3">
                <li>Cannabis prisoners: getting people out of prison for cannabis and supporting them when they come home.</li>
                <li>Environmental preservation: protecting land, water and native plants.</li>
              </ul>
              <p>This is a gift. It is never paid back.</p>
            </section>

            <section aria-labelledby="investments-heading" className="space-y-4">
              <h2 id="investments-heading" className="text-2xl font-serif font-bold text-ink-brown">Impact Investments</h2>
              <p>We know what it's like to have a vision and not be supported by traditional investors, and we want to change that. CashoM commits another 5% of its annual net profit to projects and movements we believe can make an impact in our world.</p>
              <h3 className="text-xl font-serif font-bold text-ink-brown">What we look for</h3>
              <ul className="list-disc pl-6 space-y-3">
                <li>Impact: it does real good for people or the planet.</li>
                <li>Staying power: it has a believable way to be long lasting.</li>
                <li>People: we trust the people leading it to follow through.</li>
              </ul>
              <p>Terms are set case by case. When a project makes money, we expect a fair return, and everything that comes back goes into the next investment. Some projects may never pay us back, and we accept that risk.</p>
            </section>

            <section aria-labelledby="reciprocity-scholarships-heading" className="space-y-4">
              <h2 id="reciprocity-scholarships-heading" className="text-2xl font-serif font-bold text-ink-brown">Scholarships</h2>
              <p>We offer scholarships for people harmed by cannabis prohibition and Native People displaced from their homelands.</p>
              <Link
                to="/scholarships"
                className="inline-flex items-center justify-center rounded-full bg-rust px-8 py-4 text-base font-sans font-semibold text-white transition-colors hover:bg-rust/90"
              >
                Learn About Scholarships
              </Link>
            </section>

            <section aria-labelledby="transparency-heading" className="space-y-4">
              <h2 id="transparency-heading" className="text-2xl font-serif font-bold text-ink-brown">How We Stay Transparent</h2>
              <p>Net profit means what is left after all business expenses, and before income tax. Donations are made within 90 days of year-end. In a year without a profit, no donation or investment is due. Each year, we publish what we gave, what we invested in and why. If Philip Wolf or anyone on the team has a personal stake in a project, we say so.</p>
              <p className="text-sm text-ink-brown/60">We are not accepting investment proposals yet.</p>
            </section>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default Reciprocity;