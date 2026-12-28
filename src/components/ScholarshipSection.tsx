const ScholarshipSection = () => (
  <section aria-labelledby="scholarship-heading" className="py-24 bg-parchment border-t border-ink-brown/10">
    <div className="container mx-auto px-4">
      <div className="max-w-3xl mb-12">
        <h2 id="scholarship-heading" className="text-4xl md:text-5xl font-serif font-bold text-ink-brown mb-5">
          CashoM Scholarships
        </h2>
        <p className="text-lg text-ink-brown/70 leading-relaxed">
          Reciprocity is the first thing we teach, so we practice it here. We offer scholarships at every level for people harmed by cannabis prohibition and Native People displaced from their homelands. Seats are limited and open as each class or cohort fills.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <article className="bg-background rounded-2xl border border-ink-brown/10 shadow-sm p-8">
          <h3 className="text-2xl font-serif font-bold text-ink-brown mb-4">Server and Steward</h3>
          <p className="text-base text-ink-brown/70 leading-relaxed">
            50% off. All we ask is that you show up and finish. Those who do get first consideration for a scholarship at the next level.
          </p>
        </article>
        <article className="bg-background rounded-2xl border border-ink-brown/10 shadow-sm p-8">
          <h3 className="text-2xl font-serif font-bold text-ink-brown mb-4">The CashoM Initiation</h3>
          <p className="text-base text-ink-brown/70 leading-relaxed">
            Up to four scholarships per cohort, from 50% off to full tuition, added on top of our 12 full-tuition seats. Recipients pay $100 for the Boulder retreat, which goes toward food. Travel, lodging and the optional Vegas training are separate.
          </p>
          <h4 className="mt-6 mb-3 text-lg font-serif font-semibold text-ink-brown">What we ask in return</h4>
          <ul className="list-disc pl-5 space-y-2 text-base text-ink-brown/70 leading-relaxed marker:text-rust">
            <li>Start strong: complete the Server and Steward courses.</li>
            <li>Show up: attend at least 80% of classes live each quarter, plus one in-person training.</li>
            <li>Give back: teach one session to your community, or write one article for the CashoM Substack.</li>
            <li>Finish strong: complete your practice, assignments and final demonstration.</li>
          </ul>
          <p className="mt-6 text-base text-ink-brown/70 leading-relaxed">
            Applications for the founding cohort close January 22, 2027.
          </p>
        </article>
      </div>

      <div className="mt-12 text-center">
        <a
          href="https://forms.gle/efj6Bu4pLWHbyYqB9"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-rust px-8 py-4 text-base font-sans font-semibold text-white transition-colors hover:bg-rust/90"
        >
          Apply for a Scholarship
        </a>
        <p className="mt-4 text-sm text-ink-brown/60">
          Want to sponsor a seat?{' '}
          <a href="#contact" className="text-rust underline hover:no-underline">
            Contact us
          </a>.
        </p>
      </div>
    </div>
  </section>
);

export default ScholarshipSection;