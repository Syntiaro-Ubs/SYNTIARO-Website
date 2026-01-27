import { CareerHero } from "../components/career/CareerHero";
import { ContactForm } from "../components/career/ContactForm";
import { CurrentOpenings } from "../components/career/CurrentOpenings";
import { WhyJoinUs } from "../components/career/WhyJoinUs";
import SEO from "../components/SEO";

export function Career() {
  return (
    <>
      <SEO
        title="Careers at SYNTIARO - Join Our Innovative Team"
        description="Explore career opportunities at SYNTIARO. Join a team of innovators working on cutting-edge technology solutions. View current openings and apply to shape the future of digital transformation."
      />
      <div className="pt-16">
        <CareerHero />
        <WhyJoinUs />
        <CurrentOpenings />
        <ContactForm />
      </div>
    </>
  );
}
