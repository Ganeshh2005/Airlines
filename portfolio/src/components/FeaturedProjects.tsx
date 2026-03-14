import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
// external images used

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        id: 1,
        title: "First Class Suite",
        category: "Premium Experience • Unrivaled Luxury",
        description: "Experience the epitome of luxury at 30,000 feet. Fully enclosed suites with a flat-bed seat, personal wardrobe, and gourmet à la carte dining prepared by onboard chefs.",
        image: "https://images.unsplash.com/photo-1542296332-2e4473faf563?q=80&w=2070&auto=format&fit=crop", // placeholder until real images are added
        year: "2024",
        link: "#",
        linkLabel: "Explore Suite",
        aspect: "aspect-video",
        isMobile: false
    },
    {
        id: 2,
        title: "Business Lounge",
        category: "Productive Comfort • Lie-Flat Seats",
        description: "Designed for the modern traveler. Work or relax in complete privacy with direct aisle access, high-speed Wi-Fi, and an expansive entertainment library.",
        image: "https://images.unsplash.com/photo-1761971975886-57975f99ce99?q=80&w=1179&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        year: "2024",
        link: "#",
        linkLabel: "View Features",
        aspect: "aspect-[16/9]",
        isMobile: false
    },
    {
        id: 3,
        title: "Premium Economy",
        category: "Extra Space • Enhanced Dining",
        description: "More room to stretch out. Enjoy wider seats, extra legroom, priority boarding, and an upgraded dining experience served on fine chinaware.",
        image: "https://images.unsplash.com/photo-1718948740091-f088d16de861?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        year: "2024",
        link: "#",
        linkLabel: "Discover More",
        aspect: "aspect-[16/9]",
        isMobile: false
    }
];

export default function FeaturedProjects() {
    const sectionRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const projectsRef = useRef<HTMLDivElement>(null);
    const [showAll, setShowAll] = useState(false);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(headerRef.current,
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 1, scrollTrigger: { trigger: sectionRef.current, start: "top 80%" } }
            );

            // Re-trigger scroll animations whenever showAll changes
            ScrollTrigger.refresh();
        });
        return () => ctx.revert();
    }, [showAll]);

    const visibleProjects = showAll ? projects : projects.slice(0, 3);

    return (
        <section
            ref={sectionRef}
            className="py-32 px-6 md:px-12 lg:px-24 w-full relative z-30"
            style={{
                background: 'linear-gradient(180deg, var(--bg-dark) 0%, var(--bg-mid) 20%, var(--bg-light) 50%, var(--bg-darker) 100%)',
                borderTop: 'none',
            }}
        >
            {/* Ambient Blue Glow */}
            <div className="absolute top-0 left-0 right-0 h-[600px] pointer-events-none overflow-hidden">
                <div style={{
                    position: 'absolute',
                    top: '-300px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '100vw',
                    height: '800px',
                    background: 'radial-gradient(ellipse, rgba(14, 165, 233, 0.15) 0%, rgba(59, 130, 246, 0.05) 40%, transparent 80%)'
                }} />
            </div>

            <div ref={headerRef} className="flex flex-col md:flex-row justify-between items-end mb-24 md:mb-36 relative">
                <div className="max-w-xl">
                    <p className="uppercase tracking-[0.4em] text-xs mb-6 font-bold"
                        style={{ color: 'var(--accent-secondary)' }}>Travel in Style</p>
                    <h2 className="text-6xl md:text-[9rem] font-bold tracking-tighter leading-[0.85] mb-4"
                        style={{ fontFamily: "'Outfit', sans-serif", color: 'var(--text-light)' }}>
                        Our<br />
                        <span className="ml-12 md:ml-24" style={{ color: 'var(--accent-secondary)' }}>Cabins</span>
                    </h2>
                </div>
                {!showAll && (
                    <button
                        onClick={() => setShowAll(true)}
                        className="interactable mt-12 md:mt-0 group flex items-center gap-4 text-sm font-bold uppercase tracking-widest pb-1 transition-all duration-300"
                        style={{ color: 'var(--text-light)', borderBottom: '2px solid var(--accent-secondary)' }}
                        onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent-secondary)')}
                        onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-light)')}
                    >
                        Explore Fleet
                        <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                )}
            </div>

            <div ref={projectsRef} className="max-w-7xl mx-auto flex flex-col gap-32 md:gap-48 relative">
                {visibleProjects.map((project, index) => (
                    <div key={project.id}
                        className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-24 items-center group interactable cursor-pointer`}>

                        {/* Image Frame — Responsive sizes */}
                        <div className={`w-full ${project.isMobile ? 'lg:w-[30%]' : 'lg:w-[60%]'} overflow-hidden rounded-[2.5rem] relative ${project.aspect} max-h-[700px]`}
                            style={{
                                background: 'var(--bg-mid)',
                                boxShadow: '0 30px 90px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(59, 130, 246, 0.2)',
                                border: '4px solid rgba(255, 255, 255, 0.05)',
                            }}>
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.05]"
                            />
                        </div>

                        {/* Content block */}
                        <div className={`w-full ${project.isMobile ? 'lg:w-[50%]' : 'lg:w-[35%]'} flex flex-col pt-8`}>
                            <div className="flex items-center gap-8 mb-8 pb-4 border-b border-gray-800">
                                <span className="tracking-[0.2em] text-xs font-bold uppercase" style={{ color: 'var(--accent-secondary)' }}>{project.category}</span>
                            </div>
                            <h3 className="text-5xl md:text-6xl font-bold mb-6 leading-none tracking-tight"
                                style={{ fontFamily: "'Outfit', sans-serif", color: 'var(--text-light)' }}>
                                {project.title}
                            </h3>
                            {project.description && (
                                <p className="text-lg leading-relaxed mb-10" style={{ color: 'var(--text-body)' }}>
                                    {project.description}
                                </p>
                            )}

                            <div className="flex items-center gap-8">
                                <a
                                    href={project.link}
                                    className="interactable px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300"
                                    style={{ background: 'var(--bg-light)', color: '#fff', border: '1px solid rgba(255, 255, 255, 0.1)' }}
                                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--accent-secondary)'; }}
                                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'var(--bg-light)'; }}
                                >
                                    {project.linkLabel}
                                </a>
                                <button
                                    className="w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 shadow-xl"
                                    style={{ background: 'var(--bg-light)', color: '#fff', border: '1px solid rgba(255, 255, 255, 0.1)' }}
                                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--accent-secondary)'; (e.currentTarget as HTMLElement).style.transform = 'scale(1.1)'; }}
                                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'var(--bg-light)'; (e.currentTarget as HTMLElement).style.transform = 'scale(1)'; }}
                                >
                                    <ArrowUpRight className="w-8 h-8" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {showAll && (
                <div className="mt-24 text-center">
                    <p className="font-serif italic text-lg opacity-50" style={{ color: 'var(--text-mid)' }}>End of fleet overview</p>
                </div>
            )}
        </section>
    );
}
