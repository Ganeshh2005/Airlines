import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
    {
        id: 1,
        role: "Next-Gen Fleet Integration",
        company: "Global Expansion",
        period: "2024 - Present",
        description: "Incorporated the latest fuel-efficient wide-body aircraft into our international fleet, reducing turnaround times and lowering emissions across all long-haul routes.",
    },
    {
        id: 2,
        role: "Launch of 'SkySuite' Cabins",
        company: "Premium Offerings",
        period: "2022 - 2024",
        description: "Revolutionized the premier travel experience with fully enclosed suites, introducing high-speed satellite Wi-Fi and curated inflight dining collaborations.",
    },
    {
        id: 3,
        role: "Inaugural Transatlantic Routings",
        company: "Network Milestones",
        period: "2018 - 2022",
        description: "Expanded our flight map to connect three major continents directly. Established award-winning ground lounges reflecting the sophistication of our brand.",
    }
];

export default function Experiences() {
    const sectionRef = useRef<HTMLElement>(null);
    const listRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(".exp-header",
                { opacity: 0, x: -50 },
                { opacity: 1, x: 0, duration: 1, scrollTrigger: { trigger: sectionRef.current, start: "top 80%" } }
            );
            if (listRef.current) {
                gsap.fromTo(listRef.current.children,
                    { opacity: 0, y: 30 },
                    { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, scrollTrigger: { trigger: listRef.current, start: "top 75%" } }
                );
            }
        });
        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="py-24 px-6 md:px-12 lg:px-24 w-full relative z-30 overflow-hidden"
            style={{ background: 'linear-gradient(180deg, var(--bg-light) 0%, var(--bg-mid) 60%, var(--bg-dark) 100%)', borderTop: '1px solid rgba(59, 130, 246, 0.1)' }}
        >
            {/* Cool blue glow left */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-72 h-72 pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(14, 165, 233, 0.15) 0%, transparent 70%)', transform: 'translate(-30%, -50%)' }} />

            <div className="flex flex-col lg:flex-row gap-16 md:gap-24 relative">

                {/* Left header */}
                <div className="w-full lg:w-1/3 exp-header">
                    <p className="uppercase tracking-[0.25em] text-sm mb-4 font-semibold"
                        style={{ color: 'var(--accent-secondary)' }}>Legacy</p>
                    <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-none tracking-tighter"
                        style={{ fontFamily: "'Outfit', sans-serif", color: 'var(--text-light)' }}>
                        Our<br />
                        <span style={{ color: 'var(--accent-secondary)' }}>Journey</span>
                    </h2>
                    {/* Blue gradient bar */}
                    <div className="w-16 h-1 rounded-full mb-8"
                        style={{ background: 'linear-gradient(90deg, var(--accent-secondary), var(--accent-primary))' }} />
                    <p className="leading-relaxed text-lg max-w-sm" style={{ color: 'var(--text-body)' }}>
                        A timeline of our continued pursuit of aviation excellence, charting new routes and elevating passenger experiences around the globe.
                    </p>
                </div>

                <div ref={listRef} className="w-full lg:w-2/3 flex flex-col pt-8">
                    {experiences.map((exp, index) => (
                        <div
                            key={exp.id}
                            className="flex flex-col md:flex-row gap-4 md:gap-12 py-10 interactable group cursor-pointer transition-all duration-300"
                            style={index !== experiences.length - 1 ? { borderBottom: '1px solid rgba(59, 130, 246, 0.2)' } : {}}
                        >
                            <div className="md:w-1/4 pt-1">
                                <span className="font-semibold tracking-wider uppercase text-lg" style={{ color: 'var(--text-muted)' }}>{exp.period}</span>
                            </div>
                            <div className="md:w-3/4">
                                <h3 className="text-3xl font-bold mb-2 transition-colors duration-300"
                                    style={{ color: 'var(--text-light)' }}
                                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent-secondary)')}
                                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-light)')}
                                >
                                    {exp.role}
                                </h3>
                                <h4 className="text-xl mb-6 font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-secondary)' }}>{exp.company}</h4>
                                <p className="leading-relaxed max-w-2xl" style={{ color: 'var(--text-body)' }}>
                                    {exp.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
