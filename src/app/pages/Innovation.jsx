import { Hero } from "../components/Hero";
import { InnovationForm } from "../components/InnovationForm";
import { InnovationProcess } from "../components/InnovationProcess";
import { Statistics } from "../components/Statistics";
import { SuccessStories } from "../components/SuccessStories";
import { WhyShareIdeas } from "../components/WhyShareIdeas";

export function Innovation() {
  return (
    <div className="pt-16">
      <Hero />
      <WhyShareIdeas />
      <Statistics />
      <InnovationProcess />
      <SuccessStories />
      <InnovationForm />
    </div>
  );
}
