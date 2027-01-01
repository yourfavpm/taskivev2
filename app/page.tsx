import TestimonialCarousel from "./components/TestimonialCarousel";
import HomeHero from "./components/heroes/HomeHero";
import HomeHeroServices from "./components/HomeHeroServices";
import LifecycleSection from "./components/home/LifecycleSection";
import ServicesOverviewSection from "./components/home/ServicesOverviewSection";
import EngagementModelsSection from "./components/home/EngagementModelsSection";
import FeaturedWorkSection from "./components/home/FeaturedWorkSection";
import IndustriesSection from "./components/home/IndustriesSection";
import DeliveryProcessSection from "./components/home/DeliveryProcessSection";
import DifferentiatorsSection from "./components/home/DifferentiatorsSection";
import CTASection from "./components/CTASection";
import AnimatedStats from "./components/AnimatedStats";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <div id="scroll-progress"></div>

      <div className="dotnav">
        <a href="#hero" data-label="Top"></a>
        <a href="#services" data-label="Services"></a>
        <a href="#work" data-label="Work"></a>
        <a href="#industries" data-label="Industries"></a>
        <a href="#process" data-label="Process"></a>
        <a href="#about" data-label="Why Taskive"></a>
        <a href="#testimonials" data-label="Clients"></a>
      </div>

      {/* TASK-027. Copy from CONTENT-BLUEPRINT 1.1, which SPEC-MAP makes the
          authority on wording. Eyebrow and supporting line from UIUX PAGE 1 1.
          Secondary CTA is "Build an Outsourced Team": the blueprint names it
          twice, as the page-level secondary CTA and in the hero's own CTA
          list, and it sends the visitor down the second engagement route
          rather than off to browse. */}
      <HomeHero
        heading="The technical team behind your next platform."
        intro="We design, build and improve software products and business systems for growing and enterprise companies."
        primary={{ label: "Start an Engagement", href: "/start-an-engagement" }}
        secondary={{ label: "Explore a Product Team Partnership", href: "/dedicated-product-teams" }}
        visual={<HomeHeroServices />}
      />

      <section className="trust-strip reveal">
        <div className="wrap">
          <div className="trust-strip-content">
            <div className="trust-stat">
              <span className="stat-number">10+</span>
              <span className="stat-label">Years IT Experience</span>
            </div>
            <div className="trust-divider"></div>
            <div className="trust-rating">
              <div className="stars" aria-hidden="true">⭐⭐⭐⭐⭐</div>
              <span className="rating-text"><strong>Rated 4.9/5</strong> by enterprise clients</span>
            </div>
            <div className="trust-divider"></div>
            <div className="trust-industries">
              <span className="industries-label">Trusted across:</span>
              <div className="industries-list">
                <span className="industry-item">Fintech<span className="industry-dot">&middot;</span></span>
                <span className="industry-item">Logistics<span className="industry-dot">&middot;</span></span>
                <span className="industry-item">Healthtech<span className="industry-dot">&middot;</span></span>
                <span className="industry-item">SaaS</span>
              </div>
            </div>
            <div className="trust-divider"></div>
            <div className="trust-logos" aria-label="Client logos">
              <Image className="trust-logo" src="/img/skeduleylogo.png" alt="Skeduley logo" width={140} height={40} style={{ width: "auto", height: "28px" }} />
              <Image className="trust-logo" src="/img/opslylogo.png" alt="Opsly HR logo" width={140} height={40} style={{ width: "auto", height: "28px" }} />
              <Image className="trust-logo" src="/img/eduplan360logo.png" alt="EduPlan360 logo" width={140} height={40} style={{ width: "auto", height: "28px" }} />
              <Image className="trust-logo" src="/img/kongilalogo.png" alt="Kongila logo" width={140} height={40} style={{ width: "auto", height: "28px" }} />
            </div>
          </div>
        </div>
      </section>

      <AnimatedStats />

      {/* TASK-028. Introduces the business, the organisations it serves and
          the consulting role. Positioning from CONTENT-BLUEPRINT 2.2, markets
          from 2.3 and 2.4. No staffing or recruitment language anywhere in
          it, which is the task's own acceptance criterion and the reason the
          outsourced-team route is described as an embedded engineering team
          rather than as hiring. */}
      <section id="introduction" className="intro-section">
        <div className="wrap intro-grid reveal">
          <div className="intro-lede">
            <p className="eyebrow"><span className="dot" aria-hidden="true" />Who we are</p>
            <h2 className="intro-heading">
              A software engineering partner for businesses that depend on the system working.
            </h2>
          </div>

          <div className="intro-body">
            <p className="intro-para">
              Taskive is a software consulting and product engineering firm. We take technical
              responsibility for the platforms businesses run on, from the first architecture
              decision through to the system operating in production.
            </p>
            <p className="intro-para">
              Whether you are building a new product, modernising a platform that has become
              difficult to extend, or adding engineering capacity to an existing roadmap, we work
              as the technical team inside the business rather than a vendor outside it.
            </p>

            <dl className="intro-serves">
              <div>
                <dt>Who we work with</dt>
                <dd>
                  Founders and operators at growing businesses, CTOs and heads of product at
                  established companies, and enterprise organisations modernising systems their
                  operations already depend on.
                </dd>
              </div>
              <div>
                <dt>Where we work</dt>
                <dd>
                  Nigeria and across Africa, North America, and with international technology
                  companies. Our teams are based in Lagos and Winnipeg and work across time zones.
                </dd>
              </div>
              <div>
                <dt>How we engage</dt>
                <dd>
                  A full-scope engagement where Taskive owns delivery end to end, or a dedicated
                  product team embedded in your roadmap for the long term.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <LifecycleSection />
      <ServicesOverviewSection />
      <EngagementModelsSection />

      <FeaturedWorkSection />

      <IndustriesSection />

      <DeliveryProcessSection />

      <DifferentiatorsSection />

      <section id="testimonials" className="home-testimonials">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow">Client perspective</p>
            <h2>What the partnership feels like in practice.</h2>
            <p>Feedback from people who have worked with Taskive, connected to the kind of engagement they experienced.</p>
          </div>
          <div className="testimonial-wrap reveal"><TestimonialCarousel /></div>
        </div>
      </section>

      <div id="start">
        <CTASection
          eyebrow="Start a conversation"
          heading="Have a product or technology challenge to solve?"
          description="Tell us what you are trying to build, improve or scale. We will help determine the right next step."
          primary={{ label: "Start an Engagement", href: "/start-an-engagement" }}
          secondary={{ label: "Explore a Product Team Partnership", href: "/dedicated-product-teams" }}
          background="cut"
        />
      </div>
    </>
  );
}
