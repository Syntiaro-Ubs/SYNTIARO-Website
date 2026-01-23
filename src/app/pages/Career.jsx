import { CareerHero } from "../components/career/CareerHero";
import { ContactForm } from "../components/career/ContactForm";
import { CurrentOpenings } from "../components/career/CurrentOpenings";
import { WhyJoinUs } from "../components/career/WhyJoinUs";

export function Career() {
  return (
    <div className="pt-16">
      <CareerHero />
      <WhyJoinUs />
      <CurrentOpenings />
      <ContactForm />
    </div>
  );
}
