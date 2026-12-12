"use client";

import { useEffect } from "react";
import type { Project } from "@/lib/projects";
import { initPortfolio } from "@/lib/portfolio-motion";
import Dock from "./Dock";
import Hero from "./Hero";
import FolderCards from "./FolderCards";
import StoryStage from "./StoryStage";
import AfterSection from "./AfterSection";
import WhySection from "./WhySection";
import KalamniSection from "./KalamniSection";
import ContactSection from "./ContactSection";

/** الصفحة كلها: نفس ترتيب النسخة المعتمدة، والحركة بتتظبط بعد التحميل. */
export default function Portfolio({ projects }: { projects: Project[] }) {
  useEffect(() => {
    return initPortfolio();
  }, []);

  return (
    <>
      <Dock />
      <Hero />
      <FolderCards projects={projects} />
      <StoryStage />
      <AfterSection />
      <WhySection />
      <KalamniSection />
      <ContactSection />
    </>
  );
}
