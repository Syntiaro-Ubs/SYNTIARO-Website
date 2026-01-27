import { LMSBenefits } from "../components/lms/LMSBenefits";
import { LMSCTA } from "../components/lms/LMSCTA";
import { LMSFeatures } from "../components/lms/LMSFeatures";
import { LMSHero } from "../components/lms/LMSHero";
import { LMSStats } from "../components/lms/LMSStats";
import SEO from "../components/SEO";

export function LMS() {
  return (
    <>
      <SEO
        title="Learning Management System (LMS) - SYNTIARO"
        description="Discover SYNTIARO's advanced Learning Management System. Streamline education with our comprehensive LMS featuring interactive courses, analytics, and seamless user experience."
      />
      <div className="pt-16">
        <LMSHero />
        <LMSStats />
        <LMSFeatures />
        <LMSBenefits />
        <LMSCTA />
      </div>
    </>
  );
}
