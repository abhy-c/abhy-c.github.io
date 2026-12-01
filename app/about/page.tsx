import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description: "Abhyudai Chauhan’s path from law to product management, including enterprise learning at IBM and an MBA at NYU Stern.",
};

export default function AboutPage() {
  return (
    <div className="editorial-page">
      <h1>About me</h1>
      <div className="mt-5 grid items-start gap-5 sm:grid-cols-[minmax(0,1fr)_9.5rem] sm:gap-8">
        <Image
          src={siteConfig.assets.headshot}
          alt="Portrait of Abhyudai Chauhan"
          width={797}
          height={1200}
          className="h-auto w-28 rounded-md sm:col-start-2 sm:row-start-1 sm:w-full"
        />
        <div className="sm:col-start-1 sm:row-start-1">
          <p className="reading-copy">
            I’m a senior product manager based in New York. I started in law, moved into business development, and then took on product work at IBM. I earned my MBA at NYU Stern.
          </p>
          <p className="reading-copy mt-4">
            At IBM, I led an enterprise learning portfolio and built the business case for partnerships with Coursera and edX. Later, at Blackbird Labs, I used interviews, support tickets, and funnel data to help redesign a check-in experience.
          </p>
          <p className="reading-copy mt-4">
            I still use what I learned in law: be clear about the options and what could go wrong. In product, I also have to help the team decide what to ship and figure out whether it worked.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/resume" className="button-secondary">View my résumé</Link>
            <Link href="/projects" className="button-secondary">See my projects</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
