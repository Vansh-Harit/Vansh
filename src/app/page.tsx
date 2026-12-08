import { Suspense } from "react";
import { getGitHubActivity } from "@/lib/github";
import { PROFILE } from "@/lib/portfolio-data";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { OpenSourceSection } from "@/components/OpenSourceSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { GitHubActivitySection } from "@/components/GitHubActivitySection";
import { EducationAndStackSection } from "@/components/EducationAndStackSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ContactFooter } from "@/components/ContactFooter";

async function GitHubActivityLoader() {
  const activity = await getGitHubActivity();
  return <GitHubActivitySection activity={activity} />;
}

async function ProjectsLoader() {
  const activity = await getGitHubActivity();
  return <ProjectsSection repos={activity.repos} />;
}

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 space-y-20 px-4 py-8 sm:space-y-24 sm:px-6">
        <HeroSection avatarSrc={PROFILE.avatarPath} />
        <Suspense fallback={<ProjectsSection repos={[]} />}>
          <ProjectsLoader />
        </Suspense>
        <OpenSourceSection />
        <ExperienceSection />
        <Suspense
          fallback={
            <section id="activity" className="scroll-mt-24 space-y-6">
              <div className="h-8 w-44 animate-pulse rounded bg-secondary/60" />
              <div className="h-48 w-full animate-pulse rounded-2xl border border-border bg-surface/60" />
            </section>
          }
        >
          <GitHubActivityLoader />
        </Suspense>
        <EducationAndStackSection />
        <SkillsSection />
        <ContactFooter />
      </main>
    </div>
  );
}
