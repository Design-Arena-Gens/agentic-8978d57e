import { FormEvent, useState } from "react";
import styles from "./CampaignForm.module.css";
import type { CampaignInput } from "@/lib/creativeAgent";

const PLATFORM_OPTIONS = [
  "Meta",
  "Google Display",
  "LinkedIn",
  "TikTok",
  "YouTube",
  "Pinterest",
];

type CampaignFormProps = {
  onGenerate: (input: CampaignInput) => void;
  isGenerating: boolean;
};

export function CampaignForm({ onGenerate, isGenerating }: CampaignFormProps) {
  const [brandName, setBrandName] = useState("Northstar Labs");
  const [product, setProduct] = useState("Northstar Creative OS");
  const [audience, setAudience] = useState(
    "performance marketing teams scaling paid social"
  );
  const [tone, setTone] = useState<CampaignInput["tone"]>("Bold");
  const [objective, setObjective] =
    useState<CampaignInput["objective"]>("conversion");
  const [budgetRange, setBudgetRange] =
    useState<CampaignInput["budgetRange"]>("balanced");
  const [platformSelections, setPlatformSelections] = useState<string[]>([
    "Meta",
    "LinkedIn",
    "TikTok",
  ]);
  const [differentiator, setDifferentiator] = useState(
    "high-velocity creative insights that translate into predictable wins"
  );
  const [ctaPreference, setCtaPreference] = useState("Drive trial signups");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (platformSelections.length === 0) {
      return;
    }

    onGenerate({
      brandName: brandName.trim(),
      product: product.trim(),
      audience: audience.trim(),
      tone,
      objective,
      budgetRange,
      platforms: platformSelections,
      differentiator: differentiator.trim(),
      ctaPreference: ctaPreference.trim(),
    });
  }

  function togglePlatform(platform: string) {
    setPlatformSelections((prev) =>
    prev.includes(platform)
        ? prev.filter((item) => item !== platform)
        : [...prev, platform]);
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.fieldGroup}>
        <label htmlFor="brandName">Brand / Company</label>
        <input
          id="brandName"
          autoComplete="off"
          value={brandName}
          onChange={(event) => setBrandName(event.target.value)}
        />
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="product">Hero offer or product</label>
        <input
          id="product"
          autoComplete="off"
          value={product}
          onChange={(event) => setProduct(event.target.value)}
        />
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="audience">Primary audience</label>
        <textarea
          id="audience"
          rows={2}
          value={audience}
          onChange={(event) => setAudience(event.target.value)}
        />
      </div>

      <div className={styles.splitRow}>
        <div className={styles.fieldGroup}>
          <label htmlFor="tone">Tone</label>
          <select
            id="tone"
            value={tone}
            onChange={(event) =>
              setTone(event.target.value as CampaignInput["tone"])
            }
          >
            <option value="Bold">Bold</option>
            <option value="Playful">Playful</option>
            <option value="Trusted">Trusted</option>
          </select>
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor="objective">Primary objective</label>
          <select
            id="objective"
            value={objective}
            onChange={(event) =>
              setObjective(
                event.target.value as CampaignInput["objective"]
              )
            }
          >
            <option value="awareness">Awareness</option>
            <option value="consideration">Consideration</option>
            <option value="conversion">Conversion</option>
          </select>
        </div>
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="differentiator">Differentiator</label>
        <textarea
          id="differentiator"
          rows={2}
          value={differentiator}
          onChange={(event) => setDifferentiator(event.target.value)}
        />
      </div>

      <div className={styles.fieldGroup}>
        <fieldset className={styles.fieldset}>
          <legend>Media budget posture</legend>
          <div className={styles.radioRow}>
            <label>
              <input
                type="radio"
                name="budgetRange"
                value="lean"
                checked={budgetRange === "lean"}
                onChange={() => setBudgetRange("lean")}
              />
              Lean
            </label>
            <label>
              <input
                type="radio"
                name="budgetRange"
                value="balanced"
                checked={budgetRange === "balanced"}
                onChange={() => setBudgetRange("balanced")}
              />
              Balanced
            </label>
            <label>
              <input
                type="radio"
                name="budgetRange"
                value="scale"
                checked={budgetRange === "scale"}
                onChange={() => setBudgetRange("scale")}
              />
              Scale
            </label>
          </div>
        </fieldset>
      </div>

      <div className={styles.fieldGroup}>
        <span className={styles.label}>Channels to activate</span>
        <div className={styles.platformGrid}>
          {PLATFORM_OPTIONS.map((platform) => (
            <button
              type="button"
              key={platform}
              onClick={() => togglePlatform(platform)}
              className={
                platformSelections.includes(platform)
                  ? styles.platformSelected
                  : styles.platformButton
              }
            >
              {platform}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="ctaPreference">Desired CTA or offer</label>
        <input
          id="ctaPreference"
          autoComplete="off"
          value={ctaPreference}
          onChange={(event) => setCtaPreference(event.target.value)}
        />
      </div>

      <button
        type="submit"
        className={styles.submitButton}
        disabled={isGenerating || platformSelections.length === 0}
      >
        {isGenerating ? "Synthesizing playbook…" : "Generate marketing agent plan"}
      </button>
    </form>
  );
}
