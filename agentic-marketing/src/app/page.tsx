"use client";

import { useState } from "react";
import styles from "./page.module.css";
import {
  generateCampaign,
  type CampaignInput,
  type GeneratedCampaign,
} from "@/lib/creativeAgent";
import { CampaignForm } from "@/components/CampaignForm";
import { CampaignOutput } from "@/components/CampaignOutput";

export default function Home() {
  const [campaign, setCampaign] = useState<GeneratedCampaign | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  function handleGenerate(input: CampaignInput) {
    setIsGenerating(true);
    window.setTimeout(() => {
      const result = generateCampaign(input);
      setCampaign(result);
      setIsGenerating(false);
    }, 420);
  }

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div>
          <span className={styles.badge}>Marketing agent</span>
          <h1>
            Your campaign architect for high-velocity ad creatives and channel
            orchestration.
          </h1>
          <p>
            Upload a single brief, receive a full-funnel creative roadmap built
            for media buyers, lifecycle teams, and growth leads who demand
            iteration speed. Deploy platform-native hooks, testing matrices, and
            production-ready storyboards in one pass.
          </p>
        </div>
        <div className={styles.gradientOrb} aria-hidden />
      </section>

      <section className={styles.grid}>
        <div className={styles.left}>
          <CampaignForm onGenerate={handleGenerate} isGenerating={isGenerating} />
        </div>
        <div className={styles.right}>
          <CampaignOutput campaign={campaign} isGenerating={isGenerating} />
        </div>
      </section>
    </main>
  );
}
