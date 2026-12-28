import { courses, CASHOM_PRICE } from '@/data/courses';

const priceFor = (slug: string) => courses.find((course) => course.slug === slug)?.price ?? '';

const scholarshipRows = [
  {
    program: 'Certified Server of Cannabis',
    regular: priceFor('certified-server-of-cannabis'),
    scholarship: '$74.50',
  },
  {
    program: 'Certified Steward of Cannabis',
    regular: priceFor('certified-steward-of-cannabis'),
    scholarship: '$299.50',
  },
  {
    program: 'The CashoM Initiation',
    regular: CASHOM_PRICE,
    scholarship: '$3,000, $1,500 or full tuition covered',
  },
];

const ScholarshipSection = () => (
  <section aria-labelledby="scholarship-heading" className="py-24 bg-parchment border-t border-ink-brown/10">
    <div className="container mx-auto px-4">
      <div className="max-w-3xl mb-12">
        <h2 id="scholarship-heading" className="text-4xl md:text-5xl font-serif font-bold text-ink-brown mb-5">
          CashoM Scholarships
        </h2>
        <p className="text-lg text-ink-brown/70 leading-relaxed">
          Reciprocity is the first thing we teach. Cannabis has given us a great deal, and many people
          have paid a heavy price for it. We also live and work on land that Native People were displaced
          from. These scholarships are one way we give back to people harmed by cannabis prohibition and
          to Native People displaced from their original lands. We're a small organization and our scholarships
          aren't yet where we want them to be. We'll make them stronger as we grow.
        </p>
      </div>

      <div className="max-w-4xl space-y-10">
        <div>
          <h3 className="text-2xl font-serif font-bold text-ink-brown mb-4">What it costs</h3>
          <div className="overflow-x-auto rounded-2xl border border-ink-brown/10 bg-background shadow-sm">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="border-b border-ink-brown/10">
                  <th className="text-left font-serif font-bold text-ink-brown p-4 md:p-5 min-w-[210px]">
                    Program
                  </th>
                  <th className="text-left font-serif font-bold text-ink-brown/60 p-4 md:p-5 w-32">
                    Regular price
                  </th>
                  <th className="text-left font-serif font-bold text-ink-brown p-4 md:p-5">
                    With a scholarship
                  </th>
                </tr>
              </thead>
              <tbody>
                {scholarshipRows.map((row) => (
                  <tr key={row.program} className="border-t border-ink-brown/[0.07] first:border-t-0">
                    <td className="p-4 md:p-5 text-ink-brown leading-snug">{row.program}</td>
                    <td className="p-4 md:p-5 text-ink-brown/70 leading-snug">{row.regular}</td>
                    <td className="p-4 md:p-5 text-ink-brown leading-snug">{row.scholarship}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-ink-brown/50 md:hidden">Swipe to see all columns</p>
          <p className="mt-4 text-base text-ink-brown/70 leading-relaxed">
            Initiation recipients pay $100 for the Boulder retreat, which goes toward food. Full-tuition
            recipients also pay a $300 deposit, returned when they finish. Travel, lodging and the
            optional Vegas training are not covered.
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-serif font-bold text-ink-brown mb-4">How it works</h3>
          <p className="text-base text-ink-brown/70 leading-relaxed">
            We're a small school, and full-price students make these scholarships possible. Right now,
            one scholarship opens for every three full-price seats sold. In the Initiation, the first
            covers 75% of tuition, the next two cover 50%, and the fourth covers it all. If you're
            approved and a seat doesn't open in time, you get first consideration for the next class or
            cohort.
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-serif font-bold text-ink-brown mb-4">Where we're headed</h3>
          <p className="text-base text-ink-brown/70 leading-relaxed">
            As our courses grow, our goal is to offer a set number of scholarships from the start, no
            matter how many seats sell.
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-serif font-bold text-ink-brown mb-4">What we ask in return</h3>
          <p className="text-base text-ink-brown/70 leading-relaxed">
            Show up and finish. Initiation recipients also give back by teaching one session to their
            community or writing one article for the CashoM Substack.
          </p>
          <p className="mt-4 text-base text-ink-brown/70 leading-relaxed">
            Applications for the founding Initiation cohort close January 22, 2027.
          </p>
        </div>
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
