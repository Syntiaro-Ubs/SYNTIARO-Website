import { LMSBenefits } from "../components/lms/LMSBenefits";
import { LMSCTA } from "../components/lms/LMSCTA";
import { LMSFeatures } from "../components/lms/LMSFeatures";
import { LMSHero } from "../components/lms/LMSHero";
import { LMSStats } from "../components/lms/LMSStats";

export function LMS() {
  return (
    <div className="pt-16">
      <LMSHero />
      <LMSStats />
      <LMSFeatures />
      <LMSBenefits />
      <LMSCTA />
    </div>
  );
}
