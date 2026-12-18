import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowUpRight, Github, Hand, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

import wanderstay1 from '../assets/wanderstay1.webp';
import wanderstay2 from '../assets/wanderstay2.webp';
import wanderstay3 from '../assets/wanderstay3.webp';
import wanderstay4 from '../assets/wanderstay4.webp';

import omnimeet1 from '../assets/omnimeet1.webp';
import omnimeet2 from '../assets/omnimeet2.webp';
import omnimeet3 from '../assets/omnimeet3.webp';
import omnimeet4 from '../assets/omnimeet4.webp';
import omnimeet5 from '../assets/omnimeet5.webp';
import omnimeet6 from '../assets/omnimeet6.webp';
import omnimeet7 from '../assets/omnimeet7.webp';

const projects = [
  {
    id: "wanderstay",
    title: "WanderStay — Global Home-Sharing Platform",
    tagline: "Full-Stack Rental Marketplace with AI Pricing & Maps",
    description: "A full-stack rental marketplace featuring property listings, bookings, interactive map search, AI-powered price suggestions, and containerized Docker deployment.",
    highlights: [
      "🤖 Gemini AI Pricing",
      "🗺️ Interactive Map Search",
      "🐳 Docker Containerized"
    ],
    images: [wanderstay1, wanderstay2, wanderstay3, wanderstay4],
    tags: ["Node.js", "Express.js", "MongoDB Atlas", "Docker", "Gemini API"],
    liveUrl: "https://wanderstay-project-jcnv.onrender.com",
    githubUrl: "https://github.com/brijeshrakholiya17/WanderStay-project"
  },
  {
    id: "omnimeet",
    title: "OmniMeet — Real-Time Video Conferencing Platform",
    tagline: "Low-Latency WebRTC Video & Collaboration",
    description: "A real-time video conferencing web app supporting peer-to-peer video calls, screen sharing, live chat, lobby mode, and persistent meeting history.",
    highlights: [
      "⚡ WebRTC P2P Video",
      "💬 Live Chat & Screen Share",
      "🔐 JWT Authentication"
    ],
    images: [omnimeet1, omnimeet2, omnimeet3, omnimeet4, omnimeet5, omnimeet6, omnimeet7],
    tags: ["React.js", "WebRTC", "Socket.io", "Node.js", "MongoDB"],
    liveUrl: "https://omnimeet-app.onrender.com/",
    githubUrl: "https://github.com/brijeshrakholiya17/OmniMeet-Real-Time-Video-Conferencing"
  }
];

// Constants for framer motion swiping
const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};

// Premium spring animation variants for sliding effect
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: 'spring' as const, stiffness: 300, damping: 30 },
      opacity: { duration: 0.2 }
    }
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? '100%' : '-100%',
    opacity: 0,
    scale: 0.98,
    transition: {
      x: { type: 'spring' as const, stiffness: 300, damping: 30 },
      opacity: { duration: 0.2 }
    }
  })
};

export default function Projects() {
  const [carouselState, setCarouselState] = useState(
    projects.map(() => ({ index: 0, direction: 0 }))
  );
  const [aspectRatios, setAspectRatios] = useState<Record<string, string>>({});

  const handleImageLoad = (
    projectId: string,
    imageIndex: number,
    e: React.SyntheticEvent<HTMLImageElement>
  ) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    if (naturalWidth && naturalHeight) {
      setAspectRatios((prev) => ({
        ...prev,
        [`${projectId}-${imageIndex}`]: `${naturalWidth} / ${naturalHeight}`,
      }));
    }
  };

  const switchImage = (projectIndex: number, newDirection: 'next' | 'prev') => {
    setCarouselState(prev => {
      const newState = [...prev];
      const current = newState[projectIndex].index;
      const total = projects[projectIndex].images.length;
      const dir = newDirection === 'next' ? 1 : -1;
      const nextIndex = newDirection === 'next'
        ? (current + 1) % total
        : (current - 1 + total) % total;

      newState[projectIndex] = { index: nextIndex, direction: dir };
      return newState;
    });
  };

  const jumpToImage = (projectIndex: number, imageIndex: number) => {
    setCarouselState(prev => {
      const newState = [...prev];
      const current = newState[projectIndex].index;
      if (current === imageIndex) return newState;

      const dir = imageIndex > current ? 1 : -1;
      newState[projectIndex] = { index: imageIndex, direction: dir };
      return newState;
    });
  };

  return (
    <section id="projects" className="py-16 md:py-32 relative bg-white text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/5 border border-black/10 text-xs font-semibold uppercase tracking-widest text-gray-700 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>Featured Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-heading font-bold uppercase max-w-5xl mx-auto leading-none tracking-tight">
            Here's a glimpse of <br className="hidden md:block" /> some exciting <span className="inline-block px-2">👨‍💻</span> projects I've built
          </h2>
        </motion.div>

        <div className="flex flex-col gap-10 md:gap-12 lg:gap-24 mb-12 md:mb-16">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i % 2 * 0.1 }}
              className={`flex flex-col ${i % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-6 md:gap-8 lg:gap-16 items-center group bg-gray-50/70 lg:bg-transparent border border-black/5 lg:border-none rounded-3xl md:rounded-[2.5rem] lg:rounded-none overflow-hidden lg:overflow-visible transition-all duration-500 hover:shadow-2xl hover:shadow-black/5 lg:hover:shadow-none`}
            >
              {/* Carousel Container */}
              <div className="w-full lg:w-1/2 relative">
                <div
                  style={{
                    aspectRatio:
                      aspectRatios[`${project.id}-${carouselState[i].index}`] || '16 / 9',
                  }}
                  className="relative w-full overflow-hidden border-b lg:border border-black/10 shadow-lg md:shadow-2xl bg-[#0f172a] touch-pan-y transition-[aspect-ratio] duration-300 ease-out"
                >
                  <AnimatePresence initial={false} custom={carouselState[i].direction}>
                    <motion.div
                      key={carouselState[i].index}
                      custom={carouselState[i].direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={1}
                      onDragEnd={(_, { offset, velocity }) => {
                        const swipe = swipePower(offset.x, velocity.x);
                        if (swipe < -swipeConfidenceThreshold) {
                          switchImage(i, 'next');
                        } else if (swipe > swipeConfidenceThreshold) {
                          switchImage(i, 'prev');
                        }
                      }}
                      className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing z-0 flex items-center justify-center"
                    >
                      <img
                        src={project.images[carouselState[i].index]}
                        alt={`${project.title} screenshot`}
                        loading="lazy"
                        decoding="async"
                        onLoad={(e) => handleImageLoad(project.id, carouselState[i].index, e)}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out md:hover:scale-105 pointer-events-none"
                      />
                    </motion.div>
                  </AnimatePresence>

                  <div className="absolute inset-x-0 bottom-0 h-24 md:h-32 bg-linear-to-t from-black/30 to-transparent pointer-events-none z-10" />

                  {/* Slide Counter Badge */}
                  {project.images.length > 1 && (
                    <div className="hidden md:inline-flex absolute top-5 left-5 items-center gap-2 rounded-full bg-black/40 px-3.5 py-1.5 text-xs uppercase tracking-widest text-white border border-white/10 backdrop-blur-xl shadow-xl z-20 font-semibold">
                      <span>Preview</span>
                      <span className="text-white/60">·</span>
                      <span>{carouselState[i].index + 1}/{project.images.length}</span>
                    </div>
                  )}

                  {/* Mobile Swipe Indicator */}
                  {project.images.length > 1 && (
                    <div className="md:hidden absolute top-4 right-4 flex items-center gap-1.5 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full z-20 text-white shadow-xl pointer-events-none animate-pulse">
                      <Hand className="w-3.5 h-3.5" />
                      <span className="text-[9px] uppercase tracking-wider font-bold">Swipe</span>
                    </div>
                  )}

                  {/* Controls */}
                  {project.images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => switchImage(i, 'prev')}
                        className="hidden lg:inline-flex absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-black/40 border border-white/10 text-white shadow-xl transition hover:bg-black hover:border-white z-20"
                        aria-label="Previous image"
                      >
                        <ArrowRight className="w-4 h-4 -rotate-180" />
                      </button>

                      <button
                        type="button"
                        onClick={() => switchImage(i, 'next')}
                        className="hidden lg:inline-flex absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-black/40 border border-white/10 text-white shadow-xl transition hover:bg-black hover:border-white z-20"
                        aria-label="Next image"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <div className="absolute left-1/2 bottom-3 md:bottom-5 -translate-x-1/2 flex items-center gap-2 z-20">
                        {project.images.map((_, imageIndex) => (
                          <button
                            key={imageIndex}
                            type="button"
                            onClick={() => jumpToImage(i, imageIndex)}
                            className={`h-2 md:h-2.5 w-2 md:w-2.5 rounded-full transition-all duration-300 ${carouselState[i].index === imageIndex ? 'bg-white scale-125' : 'bg-white/40 hover:bg-white/70'}`}
                            aria-label={`Show image ${imageIndex + 1}`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Info Container */}
              <div className="w-full lg:w-1/2 flex flex-col items-start p-5 sm:p-6 md:p-8 lg:p-0 h-auto">
                <span className="text-xs font-bold uppercase tracking-widest text-primary mb-1">
                  {project.tagline}
                </span>

                <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-heading font-bold mb-3 text-black group-hover:text-primary transition-colors leading-tight">
                  {project.title}
                </h3>

                <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4 max-w-xl">
                  {project.description}
                </p>

                {/* Key Highlights Pills */}
                <div className="flex flex-wrap gap-1.5 mb-5 w-full">
                  {project.highlights.map(h => (
                    <span key={h} className="px-2.5 py-1 rounded-md text-xs font-medium text-gray-800 bg-black/5 border border-black/10">
                      {h}
                    </span>
                  ))}
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 md:gap-2 mb-6 md:mb-8">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-full border border-black/10 text-[10px] md:text-xs font-semibold text-gray-700 bg-white lg:bg-gray-50 uppercase tracking-wide shadow-xs">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-black/10 w-full mt-auto">
                  <Link
                    to={`/projects#${project.id}`}
                    className="group/btn inline-flex items-center gap-2 font-bold text-black hover:text-accent transition-colors"
                  >
                    <span className="text-xs sm:text-sm uppercase tracking-wide">View Project Details</span>
                    <div className="w-7 h-7 md:w-9 md:h-9 rounded-full border border-black/20 flex items-center justify-center group-hover/btn:bg-primary group-hover/btn:border-primary group-hover/btn:text-black transition-all shadow-xs">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </Link>

                  <div className="flex items-center gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full border border-black/20 hover:bg-black hover:text-white transition-all"
                        title="View GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* More Projects Callout */}
        <div className="flex justify-center mt-8 md:mt-16">
          <Link to="/projects">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="group relative inline-flex items-center gap-2 md:gap-3 px-6 py-3.5 md:px-8 md:py-4 bg-primary text-black rounded-full font-bold text-xs md:text-sm uppercase tracking-wider overflow-hidden hover:scale-105 transition-transform duration-300 shadow-xl"
            >
              <span className="relative z-10">More Projects</span>
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
            </motion.div>
          </Link>
        </div>
      </div>
    </section>
  );
}