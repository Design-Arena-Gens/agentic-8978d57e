import styles from "./CampaignOutput.module.css";
import type { GeneratedCampaign } from "@/lib/creativeAgent";

type CampaignOutputProps = {
  campaign: GeneratedCampaign | null;
  isGenerating: boolean;
};

export function CampaignOutput({ campaign, isGenerating }: CampaignOutputProps) {
  if (isGenerating) {
    return (
      <div className={styles.loadingState}>
        <div className={styles.spinner} aria-hidden />
        <p>Mapping creative strategy, testing loops, and channel mix…</p>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className={styles.placeholder}>
        <h2>Intelligent creative agent at your service</h2>
        <p>
          Feed the agent context and it orchestrates positioning, hooks, and
          channel-ready creative ready for production. Provide your campaign
          details to start architecting the playbook.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.outputGrid}>
      <section className={styles.heroCard}>
        <h2>Northstar Creative Strategy</h2>
        <p className={styles.summary}>{campaign.strategySummary}</p>
        <div className={styles.heroMessaging}>
          <div>
            <span className={styles.label}>Positioning statement</span>
            <p>{campaign.positioningStatement}</p>
          </div>
          <div>
            <span className={styles.label}>Hero message</span>
            <p>{campaign.heroMessage}</p>
          </div>
        </div>
      </section>

      <section className={styles.sectionCard}>
        <header>
          <h3>Channel breakthrough concepts</h3>
          <p>
            Bring these into your ad builder as ready-to-test variants tailored
            to each platform&apos;s native language.
          </p>
        </header>
        <div className={styles.platformGrid}>
          {campaign.platformConcepts.map((concept) => (
            <article key={concept.platform} className={styles.platformCard}>
              <header>
                <span className={styles.platformLabel}>{concept.platform}</span>
                <h4>{concept.headline}</h4>
              </header>
              <p className={styles.primaryText}>{concept.primaryText}</p>
              <div className={styles.metaRow}>
                <span>{concept.hookVariation}</span>
                <span className={styles.ctaTag}>{concept.callToAction}</span>
              </div>
              <p className={styles.visualDirection}>
                Visual direction: {concept.visualDirection}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.sectionCard}>
        <header>
          <h3>Creative levers to pull</h3>
          <p>
            Mix and match these angles and audiences to build a constantly
            refreshing pipeline of production-ready assets.
          </p>
        </header>
        <div className={styles.twoColumn}>
          <div className={styles.stack}>
            <span className={styles.label}>Creative angles</span>
            {campaign.creativeAngles.map((angle) => (
              <article key={angle.name} className={styles.angleCard}>
                <h4>{angle.name}</h4>
                <p>
                  <strong>Hook</strong>: {angle.hook}
                </p>
                <p>
                  <strong>Proof</strong>: {angle.proofPoint}
                </p>
                <p>
                  <strong>Social cue</strong>: {angle.socialCue}
                </p>
              </article>
            ))}
          </div>
          <div className={styles.stack}>
            <span className={styles.label}>Targeting &amp; amplification</span>
            {campaign.targetingIdeas.map((idea) => (
              <article key={idea.label} className={styles.ideaCard}>
                <h4>{idea.label}</h4>
                <p>{idea.description}</p>
              </article>
            ))}
            <div className={styles.metaBlock}>
              <strong>Performance signals to monitor</strong>
              <ul>
                {campaign.performanceSignals.map((signal) => (
                  <li key={signal}>{signal}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.sectionCard}>
        <header>
          <h3>Funnel orchestration</h3>
          <p>
            Align creative delivery with measurement checkpoints to keep learnings
            compounding.
          </p>
        </header>
        <div className={styles.funnelGrid}>
          {campaign.funnelPlan.map((stage) => (
            <article key={stage.stage} className={styles.funnelCard}>
              <h4>{stage.stage}</h4>
              <p>{stage.content}</p>
              <span className={styles.metricBadge}>{stage.metric}</span>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.sectionCard}>
        <header>
          <h3>Testing matrix</h3>
          <p>Spin up these experiments to validate impact within the first sprint.</p>
        </header>
        <div className={styles.testingTable}>
          {campaign.testingMatrix.map((scenario, index) => (
            <article key={scenario.hypothesis} className={styles.testCard}>
              <span className={styles.badge}>Test {index + 1}</span>
              <h4>{scenario.hypothesis}</h4>
              <p>
                <strong>Variant A</strong>: {scenario.variantA}
              </p>
              <p>
                <strong>Variant B</strong>: {scenario.variantB}
              </p>
              <span className={styles.northStar}>{scenario.northStar}</span>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.sectionCard}>
        <header>
          <h3>Search &amp; social discoverability</h3>
          <p>Drop these straight into your keyword clusters and hashtag stacks.</p>
        </header>
        <div className={styles.discoveryGrid}>
          <div>
            <span className={styles.label}>Paid &amp; SEO keywords</span>
            <div className={styles.tagCloud}>
              {campaign.keywords.map((keyword) => (
                <span key={keyword} className={styles.tag}>
                  {keyword}
                </span>
              ))}
            </div>
          </div>
          <div>
            <span className={styles.label}>Social hashtags</span>
            <div className={styles.tagCloud}>
              {campaign.hashtags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.sectionCard}>
        <header>
          <h3>Video storyboard</h3>
          <p>Hand off this structure to motion or UGC creators to nail the narrative arc.</p>
        </header>
        <div className={styles.storyboard}>
          {campaign.videoStoryboard.map((frame) => (
            <article key={frame.moment} className={styles.storyboardCard}>
              <header>
                <span className={styles.badge}>{frame.moment}</span>
                <h4>{frame.onScreenText}</h4>
              </header>
              <p>{frame.description}</p>
              <p className={styles.audio}>{frame.audioCue}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.sectionCard}>
        <header>
          <h3>Email + lifecycle companion</h3>
          <p>Use these touches for launch week and evergreen nurture flows.</p>
        </header>
        <div className={styles.emailGrid}>
          {campaign.emailSequence.map((email) => (
            <article key={email.subject} className={styles.emailCard}>
              <h4>{email.subject}</h4>
              <p>{email.angle}</p>
              <span className={styles.ctaCallout}>{email.cta}</span>
            </article>
          ))}
        </div>
        <div className={styles.stack}>
          <span className={styles.label}>Organic amplifier moves</span>
          <ul>
            {campaign.organicBooster.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
