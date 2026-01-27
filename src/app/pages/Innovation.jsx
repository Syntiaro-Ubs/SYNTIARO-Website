import { Hero } from "../components/Hero";
import { InnovationForm } from "../components/InnovationForm";
import { InnovationProcess } from "../components/InnovationProcess";
import { Statistics } from "../components/Statistics";
import { SuccessStories } from "../components/SuccessStories";
import { WhyShareIdeas } from "../components/WhyShareIdeas";
import SEO from "../components/SEO";

export function Innovation() {
  return (
    <>
      <SEO
        title="Innovation Hub - Share Your Ideas with SYNTIARO"
        description="Join SYNTIARO's innovation community. Share your groundbreaking ideas and collaborate with experts to turn concepts into reality. Discover success stories and start your innovation journey."
      />
      <div className="pt-16">
        <Hero />
        <WhyShareIdeas />
        <Statistics />
        <InnovationProcess />
        <SuccessStories />
        <InnovationForm />
      </div>
    </>
  );
}
