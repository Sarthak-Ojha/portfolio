import { useEffect, useRef, useState } from 'react';
import { gsap } from '../lib/gsap';
import { Github, ChevronDown, ExternalLink } from 'lucide-react';
import { techIcons } from '../assets/techIcons';

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Cards animation
      const cards = cardsRef.current?.querySelectorAll('.project-item');
      if (cards) {
        cards.forEach((card: any, index: number) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              delay: index * 0.1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const projects: {
    title: string;
    category: string;
    description: string;
    tags: string[];
    links: { demo?: string; github: string };
    mockupType: 'mobile' | 'web';
    mockupSubtitle: string;
    mockupHighlights: string[];
  }[] = [
    {
      title: 'GyanYatra (1st Runner-Up Hackathon)',
      category: 'Mobile Development',
      description: 'Award-winning educational app for young learners featuring gamification, interactive lessons, offline SQLite support, and Stripe integration. Secured 1st Runner-Up.',
      tags: ['Flutter', 'Firebase', 'SQLite', 'Stripe'],
      links: { github: 'https://github.com/Sarthak-Ojha' },
      mockupType: 'mobile',
      mockupSubtitle: 'Interactive Learning & Gamification',
      mockupHighlights: ['Offline SQLite Lessons', 'XP & Streak Rewards', 'Stripe Checkout'],
    },
    {
      title: 'Quiz App',
      category: 'Mobile Development',
      description: 'A Flutter-based quiz application featuring category-based questions, timed challenges, score tracking, and Firebase-powered leaderboards.',
      tags: ['Flutter', 'Firebase'],
      links: { github: 'https://github.com/Sarthak-Ojha' },
      mockupType: 'mobile',
      mockupSubtitle: 'Timed Challenges & Leaderboards',
      mockupHighlights: ['Category Selection', 'Real-time Timer', 'Firebase Leaderboard'],
    },
    {
      title: 'Tourism Portal',
      category: 'Web Development',
      description: 'A tourism web platform that helps users explore destinations, discover travel packages, and manage bookings through an intuitive interface.',
      tags: ['React', 'Node.js', 'Maps API'],
      links: { github: 'https://github.com/Sarthak-Ojha' },
      mockupType: 'web',
      mockupSubtitle: 'Destination Explorer & Bookings',
      mockupHighlights: ['Interactive Maps API', 'Curated Travel Packages', 'Booking Management'],
    },
    {
      title: 'Car Rental System',
      category: 'Full Stack',
      description: 'A full-stack rental management platform featuring vehicle listings, reservation tracking, customer management, and secure payment processing.',
      tags: ['CSS3', 'Stripe'],
      links: { github: 'https://github.com/Sarthak-Ojha' },
      mockupType: 'web',
      mockupSubtitle: 'Fleet Listings & Reservations',
      mockupHighlights: ['Vehicle Availability', 'Reservation Tracking', 'Stripe Payments'],
    },
  ];

  return (
    <section id="projects" ref={sectionRef}
      className="projects-section relative w-full py-20 border-t border-gray-200 dark:border-[#2a2a2a] bg-transparent"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-12 w-full">
        {/* Section Header */}
        <div ref={headerRef} className="mb-16">
          <h2
            className="text-4xl font-extrabold text-[#0a0a0a] dark:text-[#fafafa] mb-8 tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Projects
          </h2>
        </div>

        {/* Projects List */}
        <div
          ref={cardsRef}
          className="flex flex-col space-y-2"
        >
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-item group border-b border-gray-200 dark:border-[#2a2a2a] py-5 cursor-pointer"
              onClick={() => toggleAccordion(index)}
            >
              <div
                className="w-full flex items-center justify-between text-left group"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleAccordion(index);
                  }
                }}
                onClick={() => toggleAccordion(index)}
                aria-expanded={expandedIndex === index}
                aria-controls={`project-details-${index}`}
                id={`project-trigger-${index}`}
              >
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between w-full pr-4">
                  <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4">
                    <h3
                      className="text-xl font-bold text-[#0a0a0a] dark:text-[#fafafa] group-hover:text-[#525252] transition-colors"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {project.title}
                    </h3>
                  </div>
                  <span
                    className="text-sm font-medium text-[#404040] dark:text-[#d4d4d4] mt-1 md:mt-0"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {project.category}
                  </span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#404040] dark:text-[#d4d4d4] flex-shrink-0 transition-transform duration-300 ${expandedIndex === index ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </div>
              
              <div
                id={`project-details-${index}`}
                role="region"
                aria-labelledby={`project-trigger-${index}`}
                className={`grid transition-all duration-300 ease-in-out ${expandedIndex === index ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0 mt-0'}`}
              >
                <div className="overflow-hidden">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-2">
                    <div className="md:col-span-7">
                      <p
                        className="text-base text-[#262626] dark:text-[#d4d4d4] leading-relaxed max-w-3xl mb-6"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {project.description}
                      </p>

                      {/* Tech Tags with Icons */}
                      <div className="flex flex-wrap gap-3 mb-6">
                        {project.tags.map((tag, ti) => (
                          <div key={ti} className="flex items-center gap-1.5">
                            {tag === 'Stripe' ? (
                              <svg
                                className="w-5 h-5 dark:invert"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                              >
                                <path
                                  d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .968-.742 1.534-2.102 1.534-1.935 0-4.996-.947-6.992-2.139l-.9 5.555C5.175 22.99 8.384 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.661-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.591-7.305z"
                                  fill="#635BFF"
                                />
                              </svg>
                            ) : techIcons[tag] ? (
                              <img
                                src={techIcons[tag]}
                                alt={tag}
                                className={`w-5 h-5 object-contain ${
                                  tag === 'Next.js' ? 'dark:invert' : ''
                                }`}
                                loading="lazy"
                                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                              />
                            ) : null}
                            <span
                              className="text-sm text-[#262626] dark:text-[#d4d4d4]"
                              style={{ fontFamily: "'Inter', sans-serif" }}
                            >
                              {tag}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Links */}
                      <div className="flex gap-6">
                        {project.links.demo && project.links.demo !== '#' && (
                          <a
                            href={project.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center gap-2 text-sm font-semibold text-[#0a0a0a] dark:text-[#fafafa] hover:text-[#262626] dark:hover:text-[#d4d4d4] transition-colors"
                            style={{ fontFamily: "'Inter', sans-serif" }}
                            aria-label={`View live demo for ${project.title}`}
                          >
                            <ExternalLink className="w-4 h-4" aria-hidden="true" />
                            Live Demo
                          </a>
                        )}
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-2 text-sm font-semibold text-[#0a0a0a] dark:text-[#fafafa] hover:text-[#262626] dark:hover:text-[#d4d4d4] transition-colors"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                          aria-label={`View source code for ${project.title} on GitHub`}
                        >
                          <Github className="w-4 h-4" aria-hidden="true" />
                          Source Code
                        </a>
                      </div>
                    </div>

                    {/* Visual Mockup Frame */}
                    <div className="md:col-span-5" onClick={(e) => e.stopPropagation()}>
                      {project.mockupType === 'mobile' ? (
                        <div className="mx-auto w-56 rounded-[1.75rem] border-2 border-gray-300 dark:border-[#333333] bg-white dark:bg-[#141414] p-3 shadow-sm">
                          <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-gray-200 dark:bg-[#2a2a2a]" />
                          <div className="rounded-xl bg-gray-50 dark:bg-[#1c1c1c] p-3.5 border border-gray-100 dark:border-[#262626]">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#a3a3a3] mb-1">
                              {project.category}
                            </p>
                            <p
                              className="text-sm font-bold text-[#0a0a0a] dark:text-[#fafafa] mb-3"
                              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                            >
                              {project.mockupSubtitle}
                            </p>
                            <div className="space-y-2">
                              {project.mockupHighlights.map((item, hi) => (
                                <div
                                  key={hi}
                                  className="flex items-center gap-2 rounded-lg bg-white dark:bg-[#141414] px-2.5 py-1.5 text-xs text-[#262626] dark:text-[#d4d4d4] border border-gray-100 dark:border-[#2a2a2a]"
                                >
                                  <span className="h-1.5 w-1.5 rounded-full bg-[#0a0a0a] dark:bg-[#fafafa] flex-shrink-0" />
                                  <span>{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-xl border border-gray-300 dark:border-[#333333] bg-white dark:bg-[#141414] overflow-hidden shadow-sm">
                          <div className="flex items-center gap-1.5 px-3 py-2 border-b border-gray-200 dark:border-[#262626] bg-gray-50 dark:bg-[#1a1a1a]">
                            <span className="h-2.5 w-2.5 rounded-full bg-gray-300 dark:bg-[#404040]" />
                            <span className="h-2.5 w-2.5 rounded-full bg-gray-300 dark:bg-[#404040]" />
                            <span className="h-2.5 w-2.5 rounded-full bg-gray-300 dark:bg-[#404040]" />
                            <span className="ml-2 text-[11px] text-[#737373] dark:text-[#a3a3a3] truncate">
                              {project.title.toLowerCase().replace(/\s+/g, '-')}.app
                            </span>
                          </div>
                          <div className="p-4 bg-gray-50/60 dark:bg-[#141414]">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-[#a3a3a3] mb-1">
                              {project.category}
                            </p>
                            <p
                              className="text-sm font-bold text-[#0a0a0a] dark:text-[#fafafa] mb-3"
                              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                            >
                              {project.mockupSubtitle}
                            </p>
                            <div className="grid grid-cols-1 gap-2">
                              {project.mockupHighlights.map((item, hi) => (
                                <div
                                  key={hi}
                                  className="flex items-center gap-2 rounded-lg bg-white dark:bg-[#1c1c1c] px-3 py-2 text-xs text-[#262626] dark:text-[#d4d4d4] border border-gray-200/70 dark:border-[#2a2a2a]"
                                >
                                  <span className="h-1.5 w-1.5 rounded-full bg-[#0a0a0a] dark:bg-[#fafafa] flex-shrink-0" />
                                  <span>{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
