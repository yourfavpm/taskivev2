'use client';
import { useState, useEffect, useRef } from 'react';

/**
 * A figure that counts up, without ever publishing a placeholder.
 *
 * CONTENT-BLUEPRINT 1.3: "Do not publish placeholder values such as 0+".
 * This used to start at 0, so the server-rendered HTML, the pre-hydration
 * paint and every visitor without JavaScript all showed "0+" where a real
 * metric belongs.
 *
 * Now the real figure is what renders. The count-up runs only when the
 * section begins below the fold, where nobody has read the final value yet,
 * and is skipped entirely when the viewer asks for reduced motion.
 */
function CountUp({ end, suffix = '', duration = 2000 }: { end: number, suffix?: string, duration?: number }) {
  const [count, setCount] = useState(end);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Already on screen: the figure has been read, so leave it alone.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setCount(0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let startTime: number;
    let animationFrame: number;

    const update = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);

      const easeOut = percentage === 1 ? 1 : 1 - Math.pow(2, -10 * percentage);

      setCount(Math.floor(end * easeOut));

      if (progress < duration) {
        animationFrame = requestAnimationFrame(update);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, end, duration]);

  return (
    <div ref={ref} className="stat-num">
      {count.toLocaleString()}{suffix}
    </div>
  );
}

export default function AnimatedStats() {
  return (
    <section className="proof tight reveal">
      <div className="wrap proof-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
        <div>
          <CountUp end={30} suffix="+" />
          <div className="stat-label">Businesses served</div>
        </div>
        <div>
          <CountUp end={400000} suffix="+" />
          <div className="stat-label">Users served through platforms we&apos;ve built</div>
        </div>
        <div>
          <CountUp end={10} suffix="+" />
          <div className="stat-label">Years building software</div>
        </div>
        <div>
          <CountUp end={85} suffix="%" />
          <div className="stat-label">Client retention / repeat engagements</div>
        </div>
        <div>
          <div className="stat-num" style={{ fontSize: 'clamp(22px, 2.8vw, 30px)' }}>Full-lifecycle</div>
          <div className="stat-label">Strategy → build → production ownership, not point solutions</div>
        </div>
      </div>
    </section>
  );
}
