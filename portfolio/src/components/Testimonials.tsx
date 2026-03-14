import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
    {
        id: 1,
        quote: "Truly the best flying experience I've ever had. The First Class suite was impeccably clean and the service was world-class from start to finish.",
        author: "Sarah Jenkins",
        role: "Frequent Flyer, Platinum Tier"
    },
    {
        id: 2,
        quote: "The redesigned Business Lounge made my 12-hour layover fly by. High-speed Wi-Fi, comfortable sleeping pods, and fantastic dining options.",
        author: "Michael Chang",
        role: "Global Business Traveler"
    },
    {
        id: 3,
        quote: "Traveling with my family was incredibly smooth. The staff was attentive and accommodating to all our needs, making our vacation start the moment we boarded.",
        author: "Elena Rodriguez",
        role: "Leisure Traveler"
    }
];

export default function Testimonials() {
    const sectionRef = useRef<HTMLElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(".test-header",
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 1, scrollTrigger: { trigger: sectionRef.current, start: "top 80%" } }
            );
            if (containerRef.current) {
                gsap.fromTo(containerRef.current.children,
                    { opacity: 0, scale: 0.9 },
                    { opacity: 1, scale: 1, duration: 0.8, stagger: 0.2, ease: "power2.out", scrollTrigger: { trigger: containerRef.current, start: "top 75%" } }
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
            {/* Big blue bloom center-bottom */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
                style={{ background: 'radial-gradient(ellipse, rgba(59, 130, 246, 0.14) 0%, transparent 70%)' }} />

            <div className="flex flex-col items-center text-center mb-16 md:mb-24 test-header relative">
                <p className="uppercase tracking-[0.25em] text-sm mb-4 font-semibold"
                    style={{ color: 'var(--accent-secondary)' }}>Passenger Feedback</p>
                <h2 className="text-5xl md:text-7xl font-bold tracking-tighter max-w-3xl"
                    style={{ fontFamily: "'Outfit', sans-serif", color: 'var(--text-light)' }}>
                    What people <span style={{ color: 'var(--accent-secondary)' }}>say</span>
                </h2>
                {/* Blue divider */}
                <div className="mt-6 w-28 h-px"
                    style={{ background: 'linear-gradient(90deg, transparent, var(--accent-secondary), var(--accent-primary), transparent)' }} />
            </div>

            <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                {testimonials.map((test) => (
                    <div
                        key={test.id}
                        className="interactable p-10 rounded-[2rem] relative overflow-hidden group transition-all duration-500"
                        style={{
                            background: 'var(--bg-darker)',
                            border: '1px solid rgba(59, 130, 246, 0.2)',
                            boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)',
                        }}
                        onMouseEnter={e => {
                            (e.currentTarget as HTMLElement).style.borderColor = 'rgba(59, 130, 246, 0.45)';
                            (e.currentTarget as HTMLElement).style.boxShadow = '0 16px 50px rgba(59, 130, 246, 0.15)';
                            (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px)';
                        }}
                        onMouseLeave={e => {
                            (e.currentTarget as HTMLElement).style.borderColor = 'rgba(59, 130, 246, 0.2)';
                            (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
                            (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                        }}
                    >
                        {/* Blue top corner */}
                        <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full pointer-events-none opacity-40 group-hover:opacity-70 transition-opacity duration-500"
                            style={{ background: 'radial-gradient(circle, var(--accent-pale) 0%, transparent 70%)' }} />

                        {/* Quote mark blue */}
                        <svg className="w-10 h-10 mb-6" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true"
                            style={{ color: 'var(--accent-secondary)' }}>
                            <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                        </svg>

                        <p className="text-lg font-medium leading-relaxed mb-10"
                            style={{ color: 'var(--text-body)' }}>
                            "{test.quote}"
                        </p>

                        <div className="w-full h-px mb-6"
                            style={{ background: 'linear-gradient(90deg, rgba(59, 130, 246, 0.3), transparent)' }} />

                        <div>
                            <p className="font-bold text-lg tracking-wide uppercase" style={{ color: 'var(--text-light)' }}>{test.author}</p>
                            <p className="text-sm mt-1 uppercase tracking-wider font-semibold" style={{ color: 'var(--accent-secondary)' }}>{test.role}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
