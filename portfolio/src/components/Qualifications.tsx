import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { Award, BookOpen, Hexagon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const qualifications = [
    {
        id: 1,
        title: "IATA Operational Safety",
        institution: "IOSA Registry",
        year: "2024",
        description: "Certified for maintaining the highest global standard for airline operational safety management.",
        icon: <Award className="w-6 h-6" />
    },
    {
        id: 2,
        title: "Advanced Fleet Maintenance",
        institution: "Federal Aviation Administration",
        year: "2023",
        description: "Highest tier certification for rigorous, regular fleet maintenance and structural integrity testing.",
        icon: <Hexagon className="w-6 h-6" />
    },
    {
        id: 3,
        title: "Zero Carbon Initiative",
        institution: "Global Aviation Sustainability",
        year: "2023",
        description: "Recognized for pioneering sustainable aviation fuel usage and advancing carbon-neutral operations.",
        icon: <BookOpen className="w-6 h-6" />
    }
];

export default function Qualifications() {
    const sectionRef = useRef<HTMLElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(".qual-header",
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 1, scrollTrigger: { trigger: sectionRef.current, start: "top 80%" } }
            );
            if (cardsRef.current) {
                gsap.fromTo(cardsRef.current.children,
                    { opacity: 0, y: 50, scale: 0.95 },
                    { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.2, ease: "power2.out", scrollTrigger: { trigger: cardsRef.current, start: "top 75%" } }
                );
            }
        });
        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="py-24 px-6 md:px-12 lg:px-24 w-full relative z-30 overflow-hidden"
            style={{ background: 'linear-gradient(180deg, var(--bg-dark) 0%, var(--bg-mid) 50%, var(--bg-light) 100%)', borderTop: '1px solid rgba(59, 130, 246, 0.1)' }}
        >
            {/* Blue glow center */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div style={{
                    width: '700px', height: '400px',
                    background: 'radial-gradient(ellipse, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
                    borderRadius: '50%'
                }} />
            </div>

            <div className="text-center mb-16 md:mb-24 qual-header relative">
                <p className="uppercase tracking-[0.25em] text-sm mb-4 font-semibold"
                    style={{ color: 'var(--accent-secondary)' }}>Safety &amp; Compliance</p>
                <h2 className="text-5xl md:text-6xl font-bold tracking-tighter"
                    style={{ fontFamily: "'Outfit', sans-serif", color: 'var(--text-light)' }}>
                    Our <span style={{ color: 'var(--accent-secondary)' }}>Standards</span>
                </h2>
                <div className="mt-6 mx-auto w-28 h-px"
                    style={{ background: 'linear-gradient(90deg, transparent, var(--accent-secondary), var(--accent-primary), transparent)' }} />
            </div>

            <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
                {qualifications.map((item) => (
                    <div
                        key={item.id}
                        className="interactable p-8 rounded-2xl relative overflow-hidden group cursor-pointer transition-all duration-500"
                        style={{
                            background: 'var(--bg-dark)',
                            border: '1px solid rgba(59, 130, 246, 0.15)',
                            boxShadow: '0 4px 24px rgba(0, 0, 0, 0.2)',
                        }}
                        onMouseEnter={e => {
                            (e.currentTarget as HTMLElement).style.borderColor = 'rgba(59, 130, 246, 0.5)';
                            (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 48px rgba(59, 130, 246, 0.15)';
                            (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
                        }}
                        onMouseLeave={e => {
                            (e.currentTarget as HTMLElement).style.borderColor = 'rgba(59, 130, 246, 0.15)';
                            (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 24px rgba(0, 0, 0, 0.2)';
                            (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                        }}
                    >
                        {/* Blue shimmer top-right */}
                        <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-30 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none"
                            style={{ background: 'radial-gradient(circle, var(--accent-pale) 0%, transparent 70%)' }} />

                        {/* Icon ring */}
                        <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6 relative"
                            style={{ background: 'linear-gradient(135deg, var(--bg-light), var(--bg-mid))', border: '1px solid rgba(59, 130, 246, 0.3)', color: 'var(--accent-secondary)' }}>
                            {item.icon}
                        </div>

                        <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--text-light)' }}>{item.title}</h3>

                        <div className="flex justify-between items-center mb-4 text-sm font-semibold tracking-wider uppercase">
                            <span style={{ color: 'var(--accent-secondary)' }}>{item.institution}</span>
                            <span style={{ color: 'var(--text-muted)' }}>{item.year}</span>
                        </div>

                        <div className="w-full h-px mb-4"
                            style={{ background: 'linear-gradient(90deg, rgba(59, 130, 246, 0.3), transparent)' }} />

                        <p className="leading-relaxed text-sm" style={{ color: 'var(--text-body)' }}>
                            {item.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
