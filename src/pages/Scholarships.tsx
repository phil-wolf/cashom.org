import Seo from '@/components/Seo';
import Header from '@/components/Header';
import ScholarshipSection from '@/components/ScholarshipSection';
import Footer from '@/components/Footer';

const Scholarships = () => (
  <div className="min-h-screen">
    <Seo
      title="CashoM Scholarships"
      description="Scholarships for people harmed by cannabis prohibition and Native People displaced from their homelands."
      path="/scholarships"
    />
    <Header />
    <main>
      <ScholarshipSection />
    </main>
    <Footer />
  </div>
);

export default Scholarships;
