import { POSBenefits } from "../components/pos/POSBenefits";
import { POSCTA } from "../components/pos/POSCTA";
import { POSFeatures } from "../components/pos/POSFeatures";
import { POSHero } from "../components/pos/POSHero";
import SEO from "../components/SEO";

export function POS() {
  return (
    <>
      <SEO
        title="Point of Sale (POS) System - SYNTIARO"
        description="Experience SYNTIARO's cutting-edge Point of Sale system. Enhance retail operations with our intuitive POS featuring inventory management, sales tracking, and seamless integrations."
      />
      <div className="pt-16">
        <POSHero />
        <POSFeatures />
        <POSBenefits />
        <POSCTA />
      </div>
    </>
  );
}
