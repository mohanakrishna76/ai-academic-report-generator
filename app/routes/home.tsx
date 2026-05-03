import type { Route } from "./+types/home";
import styles from "./home.module.css";
import {
  IconArrowRight,
  IconBolt,
  IconBrandGithub,
  IconCheck,
  IconCode,
  IconShield,
  IconSparkles,
  IconStar,
  IconUsers,
  IconZoomCode,
} from "@tabler/icons-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Launchpad — Ship Faster" },
    { name: "description", content: "The modern platform to build and ship your next big idea." },
  ];
}

const FEATURES = [
  {
    icon: IconBolt,
    title: "Blazing Fast",
    description: "Optimised for performance out of the box. No configuration needed, just ship.",
  },
  {
    icon: IconShield,
    title: "Secure by Default",
    description: "Enterprise-grade security baked in. Auth, permissions, and encryption ready to go.",
  },
  {
    icon: IconCode,
    title: "Developer First",
    description: "Built for teams who love clean code, great DX, and modern toolchains.",
  },
  {
    icon: IconSparkles,
    title: "AI-Powered",
    description: "Intelligent automation that learns your workflow and removes the grind.",
  },
  {
    icon: IconUsers,
    title: "Team Collaboration",
    description: "Real-time multiplayer editing, comments, and review flows in one place.",
  },
  {
    icon: IconZoomCode,
    title: "Full Observability",
    description: "Deep insights into your app with logs, traces, and analytics built in.",
  },
];

const PLANS = [
  {
    name: "Starter",
    price: "Free",
    description: "Perfect for side projects and experiments.",
    cta: "Get Started",
    featured: false,
    perks: ["3 projects", "5 team members", "1 GB storage", "Community support"],
  },
  {
    name: "Pro",
    price: "$29",
    description: "Everything you need to launch and grow.",
    cta: "Start Free Trial",
    featured: true,
    perks: ["Unlimited projects", "25 team members", "100 GB storage", "Priority support", "Advanced analytics", "Custom domains"],
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Tailored for large teams with complex needs.",
    cta: "Contact Sales",
    featured: false,
    perks: ["Everything in Pro", "Unlimited members", "SSO & SAML", "SLA guarantee", "Dedicated account manager"],
  },
];

const TESTIMONIALS = [
  {
    name: "Amara Osei",
    role: "CTO @ Flowstate",
    avatar: "AO",
    quote: "We cut our deployment time by 70% in the first week. The DX is genuinely best-in-class.",
  },
  {
    name: "Lucas Ferreira",
    role: "Lead Engineer @ Nomad",
    avatar: "LF",
    quote: "Finally a platform that feels like it was built by engineers, for engineers. Absolutely love it.",
  },
  {
    name: "Priya Nair",
    role: "Founder @ Orbit Labs",
    avatar: "PN",
    quote: "Went from idea to production in a weekend. The starter templates are incredible.",
  },
];

function FeatureCard({ icon: Icon, title, description }: (typeof FEATURES)[0]) {
  return (
    <div className={styles.featureCard}>
      <div className={styles.featureIcon}>
        <Icon size={22} stroke={1.75} />
      </div>
      <h3 className={styles.featureTitle}>{title}</h3>
      <p className={styles.featureDesc}>{description}</p>
    </div>
  );
}

function PlanCard({ name, price, description, cta, featured, perks }: (typeof PLANS)[0]) {
  return (
    <div className={`${styles.planCard} ${featured ? styles.planFeatured : ""}`}>
      {featured && <span className={styles.planBadge}>Most Popular</span>}
      <p className={styles.planName}>{name}</p>
      <div className={styles.planPrice}>
        <span className={styles.planAmount}>{price}</span>
        {price !== "Free" && price !== "Custom" && <span className={styles.planPer}>/mo</span>}
      </div>
      <p className={styles.planDesc}>{description}</p>
      <ul className={styles.planPerks}>
        {perks.map((p) => (
          <li key={p} className={styles.planPerk}>
            <IconCheck size={15} stroke={2.5} className={styles.checkIcon} />
            {p}
          </li>
        ))}
      </ul>
      <button className={`${styles.btn} ${featured ? styles.btnPrimary : styles.btnOutline}`}>{cta}</button>
    </div>
  );
}

function TestimonialCard({ name, role, avatar, quote }: (typeof TESTIMONIALS)[0]) {
  return (
    <div className={styles.testimonialCard}>
      <div className={styles.testimonialStars}>
        {Array.from({ length: 5 }).map((_, i) => (
          <IconStar key={i} size={14} fill="currentColor" stroke={0} />
        ))}
      </div>
      <p className={styles.testimonialQuote}>&ldquo;{quote}&rdquo;</p>
      <div className={styles.testimonialAuthor}>
        <div className={styles.testimonialAvatar}>{avatar}</div>
        <div>
          <p className={styles.testimonialName}>{name}</p>
          <p className={styles.testimonialRole}>{role}</p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className={styles.home}>
      {/* Nav */}
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <div className={styles.logo}>
            <IconBolt size={20} stroke={2} />
            Launchpad
          </div>
          <div className={styles.navLinks}>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#testimonials">Reviews</a>
          </div>
          <div className={styles.navActions}>
            <button className={`${styles.btn} ${styles.btnGhost}`}>Log In</button>
            <button className={`${styles.btn} ${styles.btnPrimary}`}>Get Started</button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBadge}>
          <IconSparkles size={14} />
          Introducing v2.0 — Now with AI
        </div>
        <h1 className={styles.heroTitle}>
          Build faster.<br />
          Ship with confidence.
        </h1>
        <p className={styles.heroSub}>
          Launchpad gives your team the tools to go from zero to production without the infrastructure headache.
        </p>
        <div className={styles.heroCtas}>
          <button className={`${styles.btn} ${styles.btnPrimary} ${styles.btnLg}`}>
            Start for free <IconArrowRight size={18} />
          </button>
          <button className={`${styles.btn} ${styles.btnGhost} ${styles.btnLg}`}>
            <IconBrandGithub size={18} /> View on GitHub
          </button>
        </div>
        <p className={styles.heroNote}>No credit card required &nbsp;·&nbsp; Free forever plan available</p>
      </section>

      {/* Features */}
      <section id="features" className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>Features</span>
          <h2 className={styles.sectionTitle}>Everything you need, nothing you don't</h2>
          <p className={styles.sectionSub}>A focused set of powerful primitives that work together seamlessly.</p>
        </div>
        <div className={styles.featuresGrid}>
          {FEATURES.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>Reviews</span>
          <h2 className={styles.sectionTitle}>Loved by engineering teams</h2>
        </div>
        <div className={styles.testimonialsGrid}>
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>Pricing</span>
          <h2 className={styles.sectionTitle}>Simple, transparent pricing</h2>
          <p className={styles.sectionSub}>Start free. Scale when you're ready.</p>
        </div>
        <div className={styles.plansGrid}>
          {PLANS.map((p) => (
            <PlanCard key={p.name} {...p} />
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className={styles.ctaBanner}>
        <h2 className={styles.ctaTitle}>Ready to launch?</h2>
        <p className={styles.ctaSub}>Join thousands of teams already building on Launchpad.</p>
        <button className={`${styles.btn} ${styles.btnPrimary} ${styles.btnLg}`}>
          Get Started Free <IconArrowRight size={18} />
        </button>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.logo}>
            <IconBolt size={18} stroke={2} />
            Launchpad
          </div>
          <p className={styles.footerCopy}>© 2026 Launchpad, Inc. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
