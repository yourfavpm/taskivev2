'use client';

import { useState } from 'react';

const testimonials = [
  {
    quote: "We came to Taskive with an idea and a deadline that honestly felt impossible. What stood out wasn't just the speed — it was that they actually sat with us, challenged our thinking, and helped us shape a better product than the one we originally asked for. Skeduley launched on time, and it's held up under real production load ever since.",
    who: "Daniel",
    role: "Co-founder, Skeduley",
    outcome: "Full platform · concept to production",
  },
  {
    quote: "We didn't need a contractor to execute a spec. We needed a product team that could think alongside us. Taskive put together a dedicated team that's been embedded in our roadmap for over a year now. The consistency, the quality, the direct communication — it's exactly what a scaling company needs without the overhead of building that in-house.",
    who: "Kemuko Team",
    role: "Kemuko",
    outcome: "Outsourced product team · 12+ months",
  },
  {
    quote: "Our platform had to serve thousands of users across multiple touchpoints without breaking. Taskive built it to actually perform at that scale — not just function in a demo. The multi-platform experience is seamless, and our clients notice it. We still get compliments on how the product feels.",
    who: "Opsly HR",
    role: "Opsly HR Platform",
    outcome: "Enterprise multi-platform · live in production",
  },
];

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const current = testimonials[currentIndex];
  const nextSlide = () => setCurrentIndex((index) => (index + 1) % testimonials.length);
  const prevSlide = () => setCurrentIndex((index) => (index - 1 + testimonials.length) % testimonials.length);

  return (
    <div className="testimonial-editorial" aria-roledescription="carousel" aria-label="Client testimonials">
      <div className="testimonial-editorial-main" aria-live="polite">
        <span className="testimonial-mark" aria-hidden="true">“</span>
        <blockquote className="testimonial-quote">{current.quote}</blockquote>
        <div className="testimonial-attribution">
          <div><strong>{current.who}</strong><span>{current.role}</span></div>
          <span className="testimonial-context">{current.outcome}</span>
        </div>
      </div>
      <div className="testimonial-editorial-footer">
        <p className="testimonial-current">0{currentIndex + 1} <span>/</span> 0{testimonials.length}</p>
        <div className="testimonial-controls">
          <button type="button" onClick={prevSlide} aria-label="Previous testimonial">←</button>
          <button type="button" onClick={nextSlide} aria-label="Next testimonial">→</button>
        </div>
      </div>
    </div>
  );
}
