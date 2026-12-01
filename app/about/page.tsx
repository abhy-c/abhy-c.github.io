import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description: "Abhyudai Chauhan’s path from law to product management, including enterprise learning at IBM and an MBA at NYU Stern.",
};

export default function AboutPage() {
  return (
    <div className="editorial-page">
      <h1>About me</h1>
      <p className="reading-copy mt-5">
        I’m a senior product manager based in New York. I started in law, moved into business development, and then took on product work at IBM. I earned my MBA at NYU Stern.
      </p>
      <p className="reading-copy mt-4">
        At IBM, I led an enterprise learning portfolio and built the business case for partnerships with Coursera and edX. Later, at Blackbird Labs, I used interviews, support tickets, and funnel data to help redesign a check-in experience.
      </p>
      <p className="reading-copy mt-4">
        I still use what I learned in law: be clear about the options and what could go wrong. In product, I also have to help the team decide what to ship and figure out whether it worked.
      </p>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
        <Link href="/resume" className="reading-link">View my résumé</Link>
        <Link href="/projects" className="reading-link">See my projects</Link>
      </div>
    </div>
  );
}
