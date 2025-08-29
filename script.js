const { useState, useEffect, useRef } = React;

// A custom hook for scroll-reveal animations
const useRevealOnScroll = () => {
    const ref = useRef(null);
    useEffect(() => {
        const currentRef = ref.current;
        if (!currentRef) return;
        
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    currentRef.classList.add('visible');
                    // Optional: unobserve after revealing to save resources
                    // observer.unobserve(currentRef);
                }
            },
            {
                threshold: 0.1,
            }
        );

        observer.observe(currentRef);

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, []);
    
    return ref;
};

// Sub-components for better organization
const CustomCursor = () => {
    const dotRef = useRef(null);
    const outlineRef = useRef(null);
    const requestRef = useRef();
    const previousTimeRef = useRef();
    
    const mousePos = useRef({ x: 0, y: 0 });
    const dotPos = useRef({ x: 0, y: 0 });
    const outlinePos = useRef({ x: 0, y: 0 });
    
    useEffect(() => {
        const handleMouseMove = (event) => {
            mousePos.current = { x: event.clientX, y: event.clientY };
        };

        const animate = time => {
            if (previousTimeRef.current !== undefined) {
                // Dot (moves faster)
                dotPos.current.x += (mousePos.current.x - dotPos.current.x) * 0.9;
                dotPos.current.y += (mousePos.current.y - dotPos.current.y) * 0.9;
                if(dotRef.current) {
                    dotRef.current.style.transform = `translate(${dotPos.current.x - 4}px, ${dotPos.current.y - 4}px)`;
                }

                // Outline (moves slower for a trailing effect)
                outlinePos.current.x += (mousePos.current.x - outlinePos.current.x) * 0.35;
                outlinePos.current.y += (mousePos.current.y - outlinePos.current.y) * 0.35;
                if(outlineRef.current) {
                    outlineRef.current.style.transform = `translate(${outlinePos.current.x - 20}px, ${outlinePos.current.y - 20}px)`;
                }
            }
            previousTimeRef.current = time;
            requestRef.current = requestAnimationFrame(animate);
        };

        window.addEventListener('mousemove', handleMouseMove);
        requestRef.current = requestAnimationFrame(animate);

        const addInteractableListeners = () => {
            document.querySelectorAll('a, button').forEach((el) => {
                el.addEventListener('mouseover', () => outlineRef.current?.classList.add('cursor-interact'));
                el.addEventListener('mouseleave', () => outlineRef.current?.classList.remove('cursor-interact'));
            });
        };
        addInteractableListeners();

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(requestRef.current);
        };
    }, []);

    return (
        <>
            <div ref={dotRef} className="cursor-dot"></div>
            <div ref={outlineRef} className="cursor-outline"></div>
        </>
    );
};

const Starfield = () => {
    useEffect(() => {
        const container = document.getElementById('star-container');
        if (!container) return;
        
        container.innerHTML = '';

        // Generate twinkling stars
        for (let i = 0; i < 150; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            const size = Math.random() * 2 + 1;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.top = `${Math.random() * 100}%`;
            star.style.left = `${Math.random() * 100}%`;
            star.style.animationDelay = `${Math.random() * 5}s`;
            star.style.animationDuration = `${Math.random() * 3 + 2}s`;
            container.appendChild(star);
        }

        // Generate shooting stars
        for (let i = 0; i < 3; i++) {
            const shootingStar = document.createElement('div');
            shootingStar.className = 'shooting-star';
            shootingStar.style.left = `${Math.random() * 100}%`;
            shootingStar.style.animationDelay = `${Math.random() * 10}s`;
            shootingStar.style.animationDuration = `${Math.random() * 2 + 3}s`;
            container.appendChild(shootingStar);
        }

    }, []);

    return <div id="star-container"></div>;
};


const Header = ({ mainRef }) => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const mainEl = mainRef.current;
        if (!mainEl) return;

        const handleScroll = () => {
            setScrolled(mainEl.scrollTop > 50);
        };
        mainEl.addEventListener('scroll', handleScroll);
        return () => mainEl.removeEventListener('scroll', handleScroll);
    }, [mainRef]);

    return (
        <header id="navbar" className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 lg:px-16 py-5 transition-all duration-300 ${scrolled ? 'bg-gray-950/80 backdrop-blur-sm shadow-lg' : ''}`}>
            <div className="container mx-auto flex justify-between items-center">
                <a href="#home" className="flex items-center">
                   <svg width="45" height="28" viewBox="0 0 45 28" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-300 ease-in-out hover:scale-110">
                        <title>PM Logo</title>
                        <path d="M0 0 V28 H7 V14 H18 V0 H0Z" fill="white"/>
                        <path d="M25 28 V0 H31 L38 14 L45 0 V28 H39 L38 8 L32 28 H25 Z" fill="#38bdf8"/>
                    </svg>
                </a>
                <nav className="hidden md:flex space-x-12 text-lg font-medium text-gray-400">
                    <a href="#skills">Skills</a>
                    <a href="#projects">Projects</a>
                    <a href="#experience">Experience</a>
                    <a href="#certifications">Certifications</a>
                    <a href="#about">About</a>
                    <a href="#contact">Contact</a>
                </nav>
            </div>
        </header>
    );
};

const Section = ({ id, children }) => {
    const revealRef = useRevealOnScroll();
    return (
      <section id={id} className="full-section" ref={revealRef}>
           {children}
      </section>
    );
}

const HeroSection = () => {
    const imgRef = useRevealOnScroll();
    const h1Ref = useRevealOnScroll();
    const rotatorRef = useRevealOnScroll();

    const [currentIndex, setCurrentIndex] = useState(0);
    const roles = ["Piyush.", "a Software Engineer.", "a UI Designer.", "a Frontend Engineer.", "an AI Engineer."];

    useEffect(() => {
        const intervalId = setInterval(() => {
            setCurrentIndex(prevIndex => (prevIndex + 1) % roles.length);
        }, 2500);

        return () => clearInterval(intervalId);
    }, [roles.length]);

    return(
        <section id="home" className="full-section h-screen text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
                 <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-sky-500 rounded-full filter blur-3xl"></div>
                 <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-indigo-500 rounded-full filter blur-3xl"></div>
            </div>
            <div className="relative z-10 flex flex-col items-center">
                <div ref={imgRef} className="mb-8 hero-image">
                    <img 
                        src="https://i.postimg.cc/CKQcBKNJ/image-1.png" 
                        alt="Piyush Majhi profile" 
                        className="rounded-full w-56 h-56 md:w-64 md:h-64 object-cover"
                        width="256"
                        height="256"
                        fetchpriority="high"
                    />
                </div>

                <h1 ref={h1Ref} className="text-5xl md:text-7xl font-black tracking-tighter reveal" style={{transitionDelay: '100ms'}}>I'M</h1>
                <div ref={rotatorRef} className="text-5xl md:text-7xl font-black tracking-tighter mb-4 reveal" style={{transitionDelay: '200ms'}}>
                    <div className="text-rotator-container">
                        <div 
                            className="text-rotator-inner"
                            style={{ transform: `translateY(-${currentIndex * (100 / roles.length)}%)` }}
                        >
                            {roles.map((role, index) => (
                                <span key={index} className="text-rotator-item">{role}</span>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
                <a href="#skills" className="animate-bounce">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </a>
            </div>
        </section>
    );
};

const AboutSection = () => {
    const headerRef = useRevealOnScroll();
    const contentRef = useRevealOnScroll();

    return (
        <Section id="about">
            <div className="container mx-auto text-center">
                <h2 ref={headerRef} className="section-header reveal">About Me<span>.</span></h2>
                <div ref={contentRef} className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center reveal text-left" style={{transitionDelay: '200ms'}}>
                    <div className="md:col-span-1 flex justify-center">
                        <img 
                            src="https://i.postimg.cc/GpkWvG4z/image.png" 
                            alt="Piyush Majhi" 
                            className="rounded-full w-48 h-48 md:w-64 md:h-64 object-cover border-4 border-gray-800"
                            loading="lazy"
                            decoding="async"
                            width="256"
                            height="256"
                        />
                    </div>
                    <div className="md:col-span-2 space-y-4 text-gray-300 text-lg">
                        <p>
                            Hey there! I'm Piyush, a curious mind who loves turning ideas into reality through code. When I'm not buried in my ECE books at NIT Delhi, you'll find me building cool web apps, automating boring stuff with Python scripts, or solving puzzles on LeetCode. I believe the best solutions come from understanding people as much as understanding code, and that curiosity paired with a lot of trial-and-error leads to real breakthroughs. I'm all about building things that matter, one line of code at a time!
                        </p>
                    </div>
                </div>
            </div>
        </Section>
    );
};

const SkillsSection = () => {
    const headerRef = useRevealOnScroll();
    const gridRef = useRevealOnScroll();
    const toolbeltRef = useRevealOnScroll();

    const skills = [
        { title: "Languages", content: "C, C++, Python, Java, JavaScript, SQL" },
        { title: "Core CS", content: "Data Structures & Algorithms, System Design, Operating Systems, DBMS, Computer Networks" },
        { title: "Web Tech", content: "HTML, CSS, JavaScript, ReactJS" },
        { title: "UI/UX & Design", content: "Figma, Canva, Adobe XD, Design Systems, Usability Testing, Mobile-First & Responsive Design" },
        { title: "AI Tools & Prompt", content: "ChatGPT, Prompt Engineering, Copy.ai, Canva AI, Gamma AI" },
        { title: "Tools", content: "Git, GitHub, VS Code, GitHub Actions" }
    ];

    const tools = [
        { name: "Git", icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12"><path d="M22.848 10.472l-8.32-8.32a3 3 0 00-4.242 0l-8.32 8.32a3 3 0 000 4.242l8.32 8.32a3 3 0 004.242 0l8.32-8.32a3 3 0 000-4.242zM12 20.25a.75.75 0 110-1.5.75.75 0 010 1.5zm0-5.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5zM8.25 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm6-3.75a.75.75 0 100-1.5.75.75 0 000 1.5z"></path></svg> },
        { name: "GitHub", icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.168 6.838 9.49.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.031-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.03 1.595 1.03 2.688 0 3.848-2.338 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.003 10.003 0 0022 12c0-5.523-4.477-10-10-10z" clipRule="evenodd"></path></svg> },
        { name: "VS Code", icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12"><path d="M23.12.833H18.23l-3.38 3.38-3.75-3.75L7.72.083l-6.9 6.9L4.2 10.333l-3.37 3.38v4.88l3.37 3.38 3.38-3.38 3.75 3.75 3.38 3.38 6.9-6.9-3.38-3.37 3.38-3.38v-4.88zM17.5 17.5L12.08 12l5.42-5.42v10.84z"></path></svg> },
        { name: "Figma", icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12"><path d="M15 9a3 3 0 11-6 0 3 3 0 016 0zm-3 8a3 3 0 100-6 3 3 0 000 6zm0-11a3 3 0 100-6 3 3 0 000 6zm-5 8a3 3 0 11-6 0 3 3 0 016 0zm-3 5a3 3 0 100-6 3 3 0 000 6z"></path></svg> },
        { name: "Canva", icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.32 12.39c-.19.29-.53.46-.88.46h-1.5c-.32 0-.61-.13-.82-.36l-1.6-1.72c-.1-.1-.23-.23-.39-.39-.12.16-.25.3-.39.46l-1.6 1.62c-.22.22-.51.35-.82.35h-1.5c-.35 0-.69-.17-.88-.46-.19-.29-.22-.65-.08-1l3.75-9.15c.18-.45.62-.74 1.1-.74h.02c.48 0 .92.29 1.1.74l3.75 9.15c.14.35.11.71-.08 1z"></path></svg> },
        { name: "React", icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-3.5-9.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5-1.5.67-1.5 1.5.67 1.5 1.5 1.5zm7 0c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5-1.5.67-1.5 1.5.67 1.5 1.5 1.5zM12 16.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"></path></svg> },
        { name: "Python", icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12"><path d="M20.3 13.08c-.37-.08-1.04-.1-1.3-.1-.53 0-1.2.1-1.53.18-.2.05-.5.13-.67.2-1.12.44-2.09 1.2-2.85 2.1-1 .73-1.88 2.37-1.88 2.37s.02-.02.04-.04c.16-.2.3-.4.43-.58.74-1.03 1.1-2.2.98-3.4-.11-1.08-.6-2.07-1.3-2.85-.8-.85-1.8-1.4-2.88-1.6-.3-.06-.6-.08-.9-.08-1.3 0-2.4.4-3.3 1.1-.9.7-1.5 1.8-1.5 3s.6 2.3 1.5 3c.9.7 2 1.1 3.3 1.1.3 0 .6-.02.9-.08.16-.03.3-.08.45-.13.2-.07.4-.15.58-.25.1-.05.18-.1.25-.15.02-.02.05-.03.07-.05l-2.1-2.1H12v-1.5h4.5l2.1 2.1s-.02.02-.04.04c-.16.2-.3.4-.43.58-.74-1.03-1.1 2.2-.98 3.4.11 1.08.6 2.07 1.3 2.85.8.85 1.8 1.4 2.88 1.6.3.06.6.08.9.08 1.3 0 2.4-.4 3.3-1.1s1.5-1.8 1.5-3-.6-2.3-1.5-3c-.9-.7-2.03-1.1-3.4-1.1z"></path></svg> },
        { name: "Selenium", icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16zm-4-8a4 4 0 118 0 4 4 0 01-8 0z"></path></svg> },
    ];
    const toolLogos = [...tools, ...tools];

    return (
        <Section id="skills">
            <div className="container mx-auto text-center">
                <h2 ref={headerRef} className="section-header reveal">My Skillset<span>.</span></h2>
                <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto reveal" style={{transitionDelay: '200ms'}}>
                    {skills.map(skill => (
                        <div key={skill.title} className="bg-gray-900 p-6 rounded-lg border border-gray-800 skill-card">
                            <h3 className="text-2xl font-bold mb-4 text-sky-400">{skill.title}</h3>
                            <p className="text-gray-300">{skill.content}</p>
                        </div>
                    ))}
                </div>
                <div ref={toolbeltRef} className="w-full overflow-hidden mt-16 reveal tool-slider-container" style={{transitionDelay: '400ms'}}>
                    <h3 className="text-3xl font-bold mb-8">My Toolbelt</h3>
                    <div className="flex">
                        <div className="flex-shrink-0 flex items-center justify-around w-max tool-slider">
                            {toolLogos.map((tool, index) => (
                                <div key={index} title={tool.name} className="flex items-center space-x-12 mx-6 text-gray-500 hover:text-white transition-colors duration-300">
                                    {tool.icon}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};

const ProjectCard = ({ project, index }) => {
    const cardRef = useRevealOnScroll();
    const isEven = index % 2 === 0;

    return (
        <div ref={cardRef} className="reveal grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className={`relative group ${isEven ? 'md:order-1' : 'md:order-2'}`}>
                <div className="absolute -inset-1 bg-gradient-to-r from-sky-500 to-indigo-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
                <img src={project.imageUrl} alt={project.title} className="rounded-lg relative z-10 w-full shadow-lg" loading="lazy" decoding="async" />
            </div>
            <div className={`text-left ${isEven ? 'md:order-2' : 'md:order-1'}`}>
                <h3 className="text-3xl font-bold mb-2">{project.title}</h3>
                <p className="text-sky-400 font-medium mb-4">{project.tags}</p>
                <p className="text-gray-300 leading-relaxed mb-6">{project.description}</p>
                <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-sky-600 hover:bg-sky-700 transition"
                >
                    View on GitHub
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                </a>
            </div>
        </div>
    );
};


const ProjectsSection = () => {
    const headerRef = useRevealOnScroll();
    
    const projects = [
        {
            title: "Trip Spark: Flight Booking App",
            tags: "ReactJS, CSS, JavaScript",
            description: "Developed an interactive frontend featuring real-time flight search, dynamic booking forms, and a graphical seat-selection interface. Achieved a 100% Lighthouse performance score and ensured full accessibility compliance.",
            imageUrl: "https://i.postimg.cc/L8Yw4QGg/Screenshot-2025-08-30-010116.png",
            githubUrl: "https://github.com/piyushmj0/TripSpark"
        },
        {
            title: "Automated E-commerce Testing",
            tags: "Selenium, Python, JavaScript",
            description: "Engineered a robust testing framework to automate key e-commerce flows. Designed reusable Selenium scripts with clear logging, validating both UI and API responses.",
            imageUrl: "https://i.postimg.cc/HxQjbcbj/image-2.png",
            githubUrl: "#"
        },
        {
            title: "E-commerce & Streaming UI Clones",
            tags: "HTML, CSS, Cypress",
            description: "Built high-fidelity, responsive clones of major platforms like Netflix and Amazon. Implemented core features from browsing to checkout and integrated end-to-end testing with Cypress.",
            imageUrl: "https://i.postimg.cc/kMhDkBCM/Screenshot-2025-08-30-012926.png",
            githubUrl: "https://github.com/piyushmj0?tab=repositories"
        }
    ];

    return (
        <Section id="projects">
            <div className="container mx-auto">
                <h2 ref={headerRef} className="section-header reveal">Featured Projects<span>.</span></h2>
                <div className="space-y-24 max-w-5xl mx-auto">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>
            </div>
        </Section>
    );
};

const ExperienceSection = () => {
    const headerRef = useRevealOnScroll();
    const exp1Ref = useRevealOnScroll();
    const exp2Ref = useRevealOnScroll();
    return (
        <Section id="experience">
            <div className="container mx-auto">
                <h2 ref={headerRef} className="section-header reveal">My Experience<span>.</span></h2>
                <div className="relative max-w-3xl mx-auto pl-8">
                    <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gray-700"></div>
                    <div ref={exp1Ref} className="mb-12 relative reveal">
                        <div className="absolute -left-[34px] top-1 w-4 h-4 bg-sky-400 rounded-full border-4 border-gray-950"></div>
                        <p className="text-gray-400 font-medium mb-1">Jun 2025 – Jul 2025</p>
                        <h3 className="text-2xl font-bold text-sky-300">Frontend + Test Automation Intern</h3>
                        <h4 className="text-xl font-semibold text-gray-200 mb-3">Codtech IT Solutions, Hyderabad</h4>
                        <ul className="list-disc pl-5 space-y-1 text-gray-300">
                            <li>Built reusable ReactJS UI components and improved responsiveness.</li>
                            <li>Implemented Python scripts to automate testing of UI components.</li>
                            <li>Collaborated using Git and participated in CI/CD workflows.</li>
                        </ul>
                    </div>
                    <div ref={exp2Ref} className="relative reveal" style={{transitionDelay: '200ms'}}>
                         <div className="absolute -left-[34px] top-1 w-4 h-4 bg-sky-400 rounded-full border-4 border-gray-950"></div>
                        <p className="text-gray-400 font-medium mb-1">Jun 2025</p>
                        <h3 className="text-2xl font-bold text-sky-300">SQL Using AI Bootcamp</h3>
                        <h4 className="text-xl font-semibold text-gray-200 mb-3">AI For Techies</h4>
                        <ul className="list-disc pl-5 space-y-1 text-gray-300">
                           <li>Utilized AI-powered tools for advanced SQL query generation and optimization.</li>
                           <li>Gained hands-on experience with Text-to-SQL models.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </Section>
    );
};

const CertificationsSection = ({ handleOpenModal }) => {
    const headerRef = useRevealOnScroll();
    const cert1Ref = useRevealOnScroll();
    const cert2Ref = useRevealOnScroll();
    const cert3Ref = useRevealOnScroll();
    const cert4Ref = useRevealOnScroll();

    const certifications = [
        {
            title: "Responsive Web Design",
            date: "Issued 2023",
            ref: cert1Ref,
            delay: '0ms',
            imageUrl: "https://i.postimg.cc/9Mcw8Qx0/Screenshot-2025-03-18-193238.png"
        },
        {
            title: "Web Development Training Completion",
            date: "Issued 2023",
            ref: cert2Ref,
            delay: '200ms',
            imageUrl: "https://i.postimg.cc/xTN8Pm0g/Screenshot-2025-03-18-193306.png"
        },
        {
            title: "SQL with AI Integration",
            date: "Issued June 2025",
            ref: cert3Ref,
            delay: '400ms',
            imageUrl: "https://i.postimg.cc/XJyNgSWq/Screenshot-2025-06-22-141018.png"
        },
        {
            title: "UI & Ux Design workshop",
            date: "Issued April 2025",
            ref: cert4Ref,
            delay: '600ms',
            imageUrl: "https://i.postimg.cc/nrJxYXTS/Whats-App-Image-2025-08-30-at-01-46-20-01e17b62.jpg"
        }
    ];

    return (
        <Section id="certifications">
            <div className="container mx-auto">
                <h2 ref={headerRef} className="section-header reveal">My Certifications<span>.</span></h2>
                <div className="relative max-w-3xl mx-auto pl-8">
                    <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gray-700"></div>
                    {certifications.map((cert, index) => (
                        <div key={index} ref={cert.ref} className="mb-12 relative reveal" style={{ transitionDelay: cert.delay }}>
                            <div className="absolute -left-[34px] top-1 w-4 h-4 bg-sky-400 rounded-full border-4 border-gray-950"></div>
                            <div className="certification-card">
                                <img src={cert.imageUrl} alt={`${cert.title} certificate`} className="w-32 md:w-40 rounded-md border-2 border-gray-700 certification-image flex-shrink-0" loading="lazy" decoding="async" />
                                <div>
                                    <p className="text-gray-400 font-medium mb-1">{cert.date}</p>
                                    <h3 className="text-2xl font-bold text-sky-300">{cert.title}</h3>
                                    <button 
                                        onClick={() => handleOpenModal(cert.imageUrl)} 
                                        className="mt-3 px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-sm font-medium rounded-md transition duration-300 transform hover:scale-105"
                                    >
                                        Preview
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
};

const ContactSection = () => (
    <section id="contact" className="full-section text-center border-b-0">
        <div className="container mx-auto reveal visible">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-4">Let's build something great<span>.</span></h2>
            <p className="max-w-2xl mx-auto text-lg text-gray-300 mb-12">
                I'm currently seeking new opportunities and am open to collaboration. Feel free to reach out via email or connect with me on social media.
            </p>
            <a href="mailto:piyushmj58@gmail.com" className="text-2xl md:text-3xl font-bold text-sky-400 hover:text-sky-300 transition-colors inline-block mb-10">
                piyushmj58@gmail.com
            </a>
            <div className="flex justify-center space-x-8">
                <a href="https://github.com/piyushmj0" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="GitHub Profile">
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.168 6.838 9.49.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.031-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.03 1.595 1.03 2.688 0 3.848-2.338 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.003 10.003 0 0022 12c0-5.523-4.477-10-10-10z" clipRule="evenodd" /></svg>
                </a>
                <a href="https://www.linkedin.com/in/piyush-majhi-8abb2228a/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="LinkedIn Profile">
                   <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a href="https://www.instagram.com/leopanthera07/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram Profile">
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.012 3.584-.07 4.85c-.148 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.85s.012-3.584.07-4.85c.148-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.85-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.947s-.014-3.667-.072-4.947c-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44-.645-1.44-1.441-1.44z"/></svg>
                </a>
            </div>
        </div>
    </section>
);

const Footer = () => (
    <footer className="text-center p-6 text-gray-500 text-sm">
        &copy; 2025 Piyush Majhi. Designed with passion.
    </footer>
);

const Modal = ({ isOpen, onClose, imageUrl }) => {
    useEffect(() => {
        const handleEsc = (event) => {
            if (event.keyCode === 27) {
                onClose();
            }
        };
        window.addEventListener('keydown', handleEsc);

        if (isOpen) {
            document.querySelector('main').style.overflowY = 'hidden';
        } else {
            document.querySelector('main').style.overflowY = 'scroll';
        }

        return () => {
            window.removeEventListener('keydown', handleEsc);
            document.querySelector('main').style.overflowY = 'scroll';
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className={`modal-overlay ${isOpen ? 'visible' : ''}`} onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button onClick={onClose} className="modal-close">&times;</button>
                <img src={imageUrl} alt="Certificate Preview" className="modal-image" />
            </div>
        </div>
    );
};


function App() {
  const mainRef = useRef(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState('');

  const handleOpenModal = (imageUrl) => {
    setModalImage(imageUrl);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setModalImage('');
  };

  return (
    <>
      <Starfield />
      <CustomCursor />
      <Header mainRef={mainRef} />
      <main ref={mainRef}>
        <HeroSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <CertificationsSection handleOpenModal={handleOpenModal} />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
      <Modal isOpen={modalOpen} onClose={handleCloseModal} imageUrl={modalImage} />
    </>
  );
}

const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(<App />);