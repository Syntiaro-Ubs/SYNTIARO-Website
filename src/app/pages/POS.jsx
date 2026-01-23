import { POSBenefits } from "../components/pos/POSBenefits";
import { POSCTA } from "../components/pos/POSCTA";
import { POSFeatures } from "../components/pos/POSFeatures";
import { POSHero } from "../components/pos/POSHero";

export function POS() {
  return (
    <div className="pt-16">
      <POSHero />
      <POSFeatures />
      <POSBenefits />
      <POSCTA />
    </div>
  );
}
