import Image from "next/image";
import Link from "next/link";
import { cmsData, getCmsRecords } from '@/lib/admin/content';
import type { CaseStudy } from '@/lib/case-studies';

const projects = [
  {
    name: "Skeduley",
    focus: "Scheduling · Payments · Vertical SaaS",
    description: "A platform for service businesses to manage bookings, payments, schedules and customer relationships.",
    status: "Live in production",
    href: "/work/skeduley",
    image: "/images/skeduley-product.png",
    alt: "Screenshot of the Skeduley product website",
    layout: "featured",
  },
  {
    name: "Opsly HR",
    focus: "HR technology · Talent operations",
    description: "An HR technology and talent operations platform for growing businesses.",
    status: "Live in production",
    href: "/work/opsly-hr",
    image: "/images/opslyhr-product.png",
    alt: "Screenshot of the Opsly HR product website",
    layout: "support",
  },
  {
    name: "EduPlan360",
    focus: "Education · Student portal",
    description: "A study-abroad platform for exploring destinations and managing the student journey.",
    status: "Live in production",
    href: "/work/eduplan360",
    image: "/images/eduplan360-product.png",
    alt: "Screenshot of the EduPlan360 product website",
    layout: "support",
  },
  {
    name: "Kongila",
    focus: "Talent operations · Product engineering",
    description: "A live talent operations platform built around flexible ways to build and manage teams.",
    status: "Live in production",
    href: "/work/kongila",
    image: "/images/kongila-product.png",
    alt: "Kongila talent operations product interface",
    layout: "wide",
  },
];

export default async function FeaturedWorkSection() {
  const managed = (await getCmsRecords<CaseStudy & {featuredImage?:string;imageAlt?:string}>('case_study')).filter((row) => !['kemuko', 'kongila'].includes(row.slug));
  const bySlug = new Map(managed.map((row)=>[row.slug,row]));
  const currentProjects = projects.flatMap((project)=>{
    const slug=project.href.split('/').pop()??'';const row=bySlug.get(slug);
    if(!row)return [project];
    const data=cmsData(row,undefined);if(!data)return [];
    return [{...project,name:data.title,focus:data.industry,description:data.subtitle,status:data.status,image:data.featuredImage??project.image,alt:data.imageAlt??project.alt}];
  });
  for(const row of managed.filter((item)=>!projects.some((p)=>p.href.endsWith(`/${item.slug}`)))){
    const data=cmsData(row,undefined);if(data)currentProjects.push({name:data.title,focus:data.industry,description:data.subtitle,status:data.status,href:`/work/${data.slug}`,image:data.featuredImage??'/images/website-assets/daniil-komov-7lzjMwexxnU-unsplash.jpg',alt:data.imageAlt??`${data.title} product interface`,layout:'wide'});
  }
  return (
    <section id="work" className="home-work">
      <div className="wrap">
        <div className="section-head row reveal">
          <div className="section-head-copy">
            <p className="eyebrow">Selected work</p>
            <h2>Products built around real operating needs.</h2>
            <p>Explore a selection of products and platforms, with each project’s current status shown clearly.</p>
          </div>
          <Link href="/work" className="btn btn-ghost">View all case studies <span aria-hidden="true">→</span></Link>
        </div>
        <div className="home-work-grid">
          {currentProjects.map((project, index) => (
            <article className={`home-work-card home-work-${project.layout} reveal`} key={project.name}>
              <Link href={project.href} className="home-work-image" aria-label={`View ${project.name} case study`}>
                <Image src={project.image} alt={project.alt} fill sizes={project.layout === "featured" ? "(max-width: 760px) 100vw, 58vw" : "(max-width: 760px) 100vw, 38vw"} priority={index === 0} />
                
              </Link>
              <div className="home-work-copy">
                <div className="home-work-meta"><span>{project.focus}</span><span className="home-work-status">{project.status}</span></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <Link className="home-work-link" href={project.href}>Explore project <span aria-hidden="true">↗</span></Link>
              </div>
            </article>
          ))}
        </div>
        <p className="home-work-footnote">Project details are presented according to their current sharing status.</p>
      </div>
    </section>
  );
}
