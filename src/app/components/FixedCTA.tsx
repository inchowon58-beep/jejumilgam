import Link from "next/link";
import { SITE, CTA_LABEL } from "@/lib/site";

export default function FixedCTA() {
  return (
    <div className="fixed-cta">
      <Link href="/#order" className="btn-primary">
        {CTA_LABEL}
      </Link>
      <span className="sr-only">{SITE.phoneDisplay}</span>
    </div>
  );
}
