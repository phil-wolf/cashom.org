import { Link } from 'react-router-dom';

const ScholarshipTeaser = () => (
  <section aria-labelledby="scholarship-teaser-heading" className="py-12 bg-parchment border-t border-ink-brown/10">
    <div className="container mx-auto px-4">
      <div className="max-w-3xl">
        <h2 id="scholarship-teaser-heading" className="text-3xl md:text-4xl font-serif font-bold text-ink-brown mb-4">
          CashoM Scholarships
        </h2>
        <p className="text-base md:text-lg text-ink-brown/70 leading-relaxed">
          Reciprocity is the first thing we teach. We offer scholarships at every level for people harmed by cannabis prohibition and Native People displaced from their original lands. We're a small organization and these aren't yet where we want them to be. We'll make them stronger as we grow.
        </p>
        <Link
          to="/scholarships"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-rust px-6 py-3 text-sm font-sans font-semibold text-white transition-colors hover:bg-rust/90"
        >
          Learn About Scholarships
        </Link>
      </div>
    </div>
  </section>
);

export default ScholarshipTeaser;
