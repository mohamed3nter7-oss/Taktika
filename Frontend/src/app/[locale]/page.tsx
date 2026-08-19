import { RedirectWhenSignedIn } from "@/components/auth/RedirectWhenSignedIn";
import {
  Hero,
  HowItWorks,
  ProblemSolution,
  ProfilePreview,
  RolesComing,
  SiteFooter,
  SiteHeader,
} from "@/components/landing/Sections";

/**
 * The landing page.
 *
 * Statically rendered — it is the only surface a crawler sees in v1, and the
 * first paint most visitors ever get. Every section is a server component; the
 * only client code on the page is the language toggle and the signed-in
 * redirect, neither of which gates the content.
 */
export default function LandingPage() {
  return (
    <>
      <RedirectWhenSignedIn />
      <SiteHeader />
      <main id="main" className="flex flex-1 flex-col">
        <Hero />
        <ProblemSolution />
        <HowItWorks />
        <ProfilePreview />
        <RolesComing />
      </main>
      <SiteFooter />
    </>
  );
}
