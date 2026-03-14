import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { Code, Mail, Linkedin, Github } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
    const footerRef = useRef<HTMLElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(textRef.current,
                { opacity: 0, y: 100 },
                { opacity: 1, y: 0, duration: 1.5, ease: "power4.out", scrollTrigger: { trigger: footerRef.current, start: "top 80%" } }
            );
        });
        return () => ctx.revert();
    }, []);

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

    return (
        <footer
            ref={footerRef}
            className="py-24 px-6 md:px-12 lg:px-24 w-full relative z-30 overflow-hidden rounded-t-[3rem]"
            style={{
                background: 'linear-gradient(180deg, var(--bg-light) 0%, var(--bg-mid) 50%, var(--bg-dark) 100%)',
                borderTop: '1px solid rgba(59, 130, 246, 0.2)',
            }}
        >
            {/* Multi-colour horizon line at very top */}
            <div className="absolute top-0 left-0 right-0 h-[2px]"
                style={{ background: 'linear-gradient(90deg, transparent, var(--accent-secondary), var(--accent-primary), var(--accent-secondary), transparent)' }} />

            {/* Blue glow top center */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
                style={{ background: 'radial-gradient(ellipse, rgba(14, 165, 233, 0.25) 0%, transparent 70%)' }} />

            {/* CTA block */}
            <div className="flex flex-col items-center justify-center text-center mb-20 md:mb-32 relative">
                <p className="tracking-[0.25em] uppercase text-sm font-semibold mb-6"
                    style={{ color: 'var(--accent-secondary)' }}>Ready to fly?</p>
                <h2
                    ref={textRef}
                    className="text-6xl md:text-[8rem] font-bold tracking-tighter leading-none interactable cursor-pointer transition-all duration-500 uppercase"
                    style={{ fontFamily: "'Outfit', sans-serif", color: 'var(--text-light)' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent-secondary)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-light)')}
                >
                    Book Now
                </h2>
                <a
                    href="mailto:reservations@airlines.com"
                    className="mt-10 text-xl md:text-2xl font-semibold uppercase tracking-wider pb-2 transition-all duration-300 interactable"
                    style={{ color: 'var(--text-body)', borderBottom: '1px solid rgba(59, 130, 246, 0.4)' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--accent-secondary)'; (e.currentTarget as HTMLElement).style.borderBottomColor = 'var(--accent-secondary)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-body)'; (e.currentTarget as HTMLElement).style.borderBottomColor = 'rgba(59, 130, 246, 0.4)'; }}
                >
                    reservations@airlines.com
                </a>
            </div>

            {/* Developer Contact */}
            <div className="flex flex-col lg:flex-row justify-between items-center py-8 relative"
                style={{ borderTop: '1px solid rgba(59, 130, 246, 0.15)' }}>
                
                {/* Left Side: Avatar and Name */}
                <div className="flex items-center gap-5 w-full lg:w-auto justify-center lg:justify-start mb-6 lg:mb-0">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 interactable"
                         style={{ borderColor: 'var(--accent-secondary)', color: 'var(--accent-secondary)' }}
                         onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--accent-secondary)'; (e.currentTarget as HTMLElement).style.color = 'var(--bg-dark)'; }}
                         onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = 'var(--accent-secondary)'; }}>
                        <Code className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                        <h3 className="font-bold text-lg leading-tight uppercase tracking-wider" style={{ color: 'var(--accent-secondary)' }}>Developer Contact</h3>
                        <p className="text-sm font-medium mt-1" style={{ color: 'var(--text-light)' }}>Ganesh Lagad</p>
                    </div>
                </div>

                {/* Right Side: Links */}
                <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8 w-full lg:w-auto">
                    <a href="mailto:ganeshlagad2005@gmail.com" 
                       className="flex items-center gap-2 text-sm font-medium transition-colors duration-300 interactable"
                       style={{ color: 'var(--text-light)' }}
                       onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent-secondary)')}
                       onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-light)')}>
                        <Mail className="w-4 h-4" /> ganeshlagad2005@gmail.com
                    </a>
                    <a href="https://www.linkedin.com/in/ganesh-lagad/" target="_blank" rel="noopener noreferrer" 
                       className="flex items-center gap-2 text-sm font-medium transition-colors duration-300 interactable"
                       style={{ color: 'var(--text-light)' }}
                       onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent-secondary)')}
                       onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-light)')}>
                        <Linkedin className="w-4 h-4" /> LinkedIn
                    </a>
                    <a href="https://github.com/Ganeshh2005" target="_blank" rel="noopener noreferrer" 
                       className="flex items-center gap-2 text-sm font-medium transition-colors duration-300 interactable"
                       style={{ color: 'var(--text-light)' }}
                       onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent-secondary)')}
                       onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-light)')}>
                        <Github className="w-4 h-4" /> GitHub
                    </a>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="flex flex-col md:flex-row justify-between items-center pt-8 relative"
                style={{ borderTop: '1px solid rgba(59, 130, 246, 0.15)' }}>
                <div className="flex gap-8 mb-6 md:mb-0 hidden lg:flex">
                    {['Twitter', 'Instagram', 'Facebook'].map(link => (
                        <a
                            key={link}
                            href="#"
                            className="interactable text-sm font-semibold uppercase tracking-wider transition-colors duration-300"
                            style={{ color: 'var(--text-muted)' }}
                            onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent-secondary)')}
                            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                        >
                            {link}
                        </a>
                    ))}
                </div>

                <div className="flex items-center gap-8">
                    <p className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                        © {new Date().getFullYear()} Global Airlines. All rights reserved.
                    </p>
                    <button
                        onClick={scrollToTop}
                        className="interactable text-sm font-semibold uppercase tracking-wider hidden md:block transition-colors duration-300"
                        style={{ color: 'var(--text-muted)' }}
                        onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent-secondary)')}
                        onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                    >
                        Back to Top ↑
                    </button>
                </div>
            </div>
        </footer>
    );
}
