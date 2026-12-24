import { ApproachShowcase, WhyShowcase } from "./WhyApproach";

export default function OutcomeSections({ ctaHref }: { ctaHref: string }) {
  return (
    <>
      <ApproachShowcase ctaHref={ctaHref} />
      <WhyShowcase />
    </>
  );
}
