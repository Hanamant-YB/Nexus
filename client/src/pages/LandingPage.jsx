
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
    Layers3,
    ArrowRight,
    Sparkles,
    Zap,
    ShieldCheck,
    LayoutDashboard,
    ListTodo,
    Users,
    CheckCircle2,
    Circle,
    Menu,
    X,
    Plus,
    Play,
    BrainCircuit,
    Workflow,
    Target,
    Star,
    Mail,
    Code2,
    ExternalLink,
} from "lucide-react";
import PageWrapper from "../components/PageWrapper";

const features = [
    {
        icon: BrainCircuit,
        title: "Intelligent task planning",
        description:
            "Break complex tasks into actionable subtasks with AI-generated tags and difficulty ratings.",
        color: "text-primary",
        background: "bg-primary/10",
    },
    {
        icon: Zap,
        title: "Real-time collaboration",
        description:
            "Keep your team synchronized with live task updates without refreshing the page.",
        color: "text-warning",
        background: "bg-warning/10",
    },
    {
        icon: LayoutDashboard,
        title: "Visual project boards",
        description:
            "Organize work with interactive Kanban boards and move tasks through your workflow.",
        color: "text-info",
        background: "bg-info/10",
    },
    {
        icon: ShieldCheck,
        title: "Role-based access",
        description:
            "Manage project ownership, team membership and access to project operations.",
        color: "text-success",
        background: "bg-success/10",
    },
    {
        icon: ListTodo,
        title: "Personal task workspace",
        description:
            "Find your assigned tasks, track deadlines and organize your priorities in one place.",
        color: "text-primary",
        background: "bg-primary/10",
    },
    {
        icon: Users,
        title: "Team management",
        description:
            "Bring collaborators into your projects and manage team membership from your workspace.",
        color: "text-info",
        background: "bg-info/10",
    },
];

const steps = [
    {
        number: "01",
        icon: Layers3,
        title: "Create your workspace",
        description:
            "Start a project, define your goals and invite your collaborators.",
    },
    {
        number: "02",
        icon: Sparkles,
        title: "Plan with intelligence",
        description:
            "Describe a task and let AI help break it into manageable steps.",
    },
    {
        number: "03",
        icon: Workflow,
        title: "Build together",
        description:
            "Assign tasks, track progress and keep your team synchronized.",
    },
];

const demoTasks = [
    {
        title: "Build an authentication system",
        difficulty: 4,
        tags: ["Backend", "Authentication", "Security"],
        subtasks: [
            "Design the user model",
            "Implement registration and login",
            "Implement JWT authentication",
            "Protect API endpoints",
            "Test authentication flows",
        ],
    },
    {
        title: "Design a responsive dashboard",
        difficulty: 3,
        tags: ["Frontend", "React", "UI/UX"],
        subtasks: [
            "Define dashboard layout",
            "Build reusable components",
            "Integrate project APIs",
            "Implement responsive styles",
            "Test dashboard interactions",
        ],
    },
    {
        title: "Develop a REST API",
        difficulty: 4,
        tags: ["Backend", "API", "Database"],
        subtasks: [
            "Define API requirements",
            "Design database models",
            "Implement controllers and services",
            "Add validation and error handling",
            "Test API endpoints",
        ],
    },
];

const boardColumns = [
    {
        title: "To do",
        color: "bg-muted",
        tasks: [
            {
                title: "Design database schema",
                priority: "High",
                color: "text-warning",
            },
            {
                title: "Write API documentation",
                priority: "Medium",
                color: "text-info",
            },
        ],
    },
    {
        title: "In progress",
        color: "bg-info",
        tasks: [
            {
                title: "Build authentication API",
                priority: "High",
                color: "text-warning",
                ai: true,
            },
            {
                title: "Develop dashboard",
                priority: "Medium",
                color: "text-info",
            },
        ],
    },
    {
        title: "Review",
        color: "bg-primary",
        tasks: [
            {
                title: "Review project models",
                priority: "Medium",
                color: "text-info",
            },
        ],
    },
    {
        title: "Done",
        color: "bg-success",
        tasks: [
            {
                title: "Initialize project",
                priority: "Low",
                color: "text-success",
            },
            {
                title: "Configure database",
                priority: "Low",
                color: "text-success",
            },
        ],
    },
];

const primaryButton =
    "inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

const secondaryButton =
    "inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface/50 px-6 py-3 text-sm font-medium text-foreground transition hover:bg-surface-hover";

const reveal = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.5 },
};

const Logo = () => (
    <Link to="/" className="inline-flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <Layers3 size={21} />
        </div>
        <span className="text-lg font-semibold tracking-tight">
            Nexus<span className="text-primary"> AI</span>
        </span>
    </Link>
);

const SectionHeading = ({ eyebrow, title, description }) => (
    <motion.div {...reveal} className="mx-auto mb-12 max-w-2xl text-center">
        <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {eyebrow}
        </span>

        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
        </h2>

        <p className="mt-4 text-sm leading-7 text-secondary sm:text-base">
            {description}
        </p>
    </motion.div>
);

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const links = [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how-it-works" },
    { label: "AI demo", href: "#ai-demo" },
    { label: "Contact", href: "#contact" },
    ];

    return (
        <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
            <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
                <Logo />

                <div className="hidden items-center gap-8 md:flex">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm text-secondary transition hover:text-foreground"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                <div className="hidden items-center gap-4 md:flex">
                    <Link
                        to="/login"
                        className="text-sm text-secondary transition hover:text-foreground"
                    >
                        Sign in
                    </Link>

                    <Link to="/register" className={primaryButton}>
                        Get started
                        <ArrowRight size={15} />
                    </Link>
                </div>

                <button
                    type="button"
                    onClick={() => setMenuOpen((prev) => !prev)}
                    className="rounded-lg p-2 text-secondary hover:bg-surface md:hidden"
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    aria-controls="landing-mobile-menu"
                >
                    {menuOpen ? <X size={23} /> : <Menu size={23} />}
                </button>
            </nav>

            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        id="landing-mobile-menu"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden border-t border-border md:hidden"
                    >
                        <div className="flex flex-col gap-4 p-5">
                            {links.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMenuOpen(false)}
                                    className="text-sm text-secondary"
                                >
                                    {link.label}
                                </a>
                            ))}

                            <Link to="/login" className={secondaryButton}>
                                Sign in
                            </Link>

                            <Link to="/register" className={primaryButton}>
                                Get started
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

const ProductPreview = ({ compact = false }) => (
    <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className={`relative mx-auto max-w-6xl ${compact ? "mt-0" : "mt-16"}`}
    >
        <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-8 rounded-full bg-primary/10 blur-[100px]"
        />

        <div className="relative overflow-hidden rounded-2xl border border-primary/25 bg-sidebar shadow-2xl shadow-primary/10">
            {/* Window header */}
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-danger/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-warning/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-success/80" />

                <span className="mx-auto text-xs text-muted">
                    Nexus AI — Workspace preview
                </span>

                <div className="w-8" />
            </div>

            <div className="flex min-h-95">
                {/* Preview sidebar */}
                <aside className={`hidden w-48 shrink-0 border-r border-border p-4 ${compact ? "" : "lg:block"}`}>
                    <div className="mb-8 flex items-center gap-2 text-sm font-semibold">
                        <Layers3 size={18} className="text-primary" />
                        Nexus AI
                    </div>

                    <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-muted">
                        Workspace
                    </p>

                    <div className="mb-2 flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2.5 text-xs text-primary">
                        <LayoutDashboard size={15} />
                        Overview
                    </div>

                    <div className="flex items-center gap-2 px-3 py-2.5 text-xs text-secondary">
                        <ListTodo size={15} />
                        My tasks
                    </div>

                    <p className="mb-3 mt-8 text-[10px] font-semibold uppercase tracking-widest text-muted">
                        Projects
                    </p>

                    {["Product launch", "Website redesign", "Backend API"].map(
                        (project, index) => (
                            <div
                                key={project}
                                className="flex items-center gap-2 px-2 py-2.5 text-xs text-secondary"
                            >
                                <span
                                    className={`h-2 w-2 rounded-full ${
                                        [
                                            "bg-primary",
                                            "bg-info",
                                            "bg-success",
                                        ][index]
                                    }`}
                                />
                                {project}
                            </div>
                        )
                    )}
                </aside>

                {/* Preview board */}
                <div className="min-w-0 flex-1 bg-background p-4 sm:p-6">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <p className="mb-1 text-xs text-muted">
                                Projects / Product launch
                            </p>

                            <h3 className="text-lg font-semibold">
                                Product launch
                            </h3>
                        </div>

                        <div className="flex gap-2">
                            <span className="hidden items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs text-secondary sm:flex">
                                <Plus size={13} />
                                New task
                            </span>

                            <span className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-medium text-white">
                                <Sparkles size={13} />
                                AI task
                            </span>
                        </div>
                    </div>

                    <div className="mb-6 rounded-xl border border-border bg-surface/40 p-4">
                        <div className="mb-3 flex items-center justify-between">
                            <span className="text-xs text-secondary">
                                Project progress
                            </span>
                            <span className="text-sm font-semibold text-primary">
                                29%
                            </span>
                        </div>

                        <div className="h-1.5 overflow-hidden rounded-full bg-surface-hover">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: "29%" }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.2, delay: 0.4 }}
                                className="h-full rounded-full bg-primary"
                            />
                        </div>
                    </div>

                    <div className={`grid grid-cols-2 gap-3 ${compact ? "2xl:grid-cols-4" : "xl:grid-cols-4"}`}>
                        {boardColumns.map((column) => (
                            <div
                                key={column.title}
                                className="min-w-0 rounded-xl border border-border/70 bg-sidebar p-2.5"
                            >
                                <div className="mb-3 flex items-center gap-2">
                                    <span
                                        className={`h-2 w-2 rounded-full ${column.color}`}
                                    />
                                    <span className="text-xs font-medium">
                                        {column.title}
                                    </span>
                                    <span className="ml-auto text-xs text-muted">
                                        {column.tasks.length}
                                    </span>
                                </div>

                                <div className="space-y-2">
                                    {column.tasks.map((task) => (
                                        <div
                                            key={task.title}
                                            className="rounded-lg border border-border bg-surface p-3"
                                        >
                                            <span
                                                className={`text-[10px] font-medium ${task.color}`}
                                            >
                                                {task.priority}
                                            </span>

                                            <p className="mt-2 text-xs leading-5">
                                                {task.title}
                                            </p>

                                            {task.ai && (
                                                <span className="mt-3 inline-flex items-center gap-1 rounded bg-primary/10 px-2 py-1 text-[10px] text-primary">
                                                    <Sparkles size={10} />
                                                    AI generated
                                                </span>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>

        <p className="mt-4 text-center text-xs text-muted">
            Illustrative preview of the Nexus AI workspace
        </p>
    </motion.div>
);


const Hero = () => (
    <section className="relative overflow-hidden px-5 py-16 sm:px-8 lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(139,92,246,0.16),transparent_65%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
                <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 text-xs text-violet-300">
                    <Sparkles size={14} /> AI-powered project management
                </span>
                <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl xl:text-6xl">
                    Turn ideas into <span className="text-primary">real progress.</span>
                </h1>
                <p className="mt-6 max-w-lg text-base leading-8 text-secondary">
                    Plan smarter, break down complex tasks with Gemini AI, and bring your team together in one connected workspace.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                    <Link to="/register" className={primaryButton}>Start building <ArrowRight size={16} /></Link>
                    <a href="#ai-demo" className={secondaryButton}><Play size={16} /> Try the AI demo</a>
                </div>
                <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-xs text-secondary">
                    {["Smart task planning", "Live updates", "Team workspaces"].map((item) => (
                        <span key={item} className="inline-flex items-center gap-2"><CheckCircle2 size={15} className="text-success" />{item}</span>
                    ))}
                </div>
            </motion.div>
            <div className="relative min-w-0">
                <ProductPreview compact />
                <motion.div {...reveal} className="relative mx-auto -mt-1 flex max-w-sm items-center gap-3 rounded-xl border border-primary/30 bg-sidebar p-4 shadow-xl">
                    <div className="rounded-lg bg-primary/10 p-3 text-primary"><Sparkles size={20} /></div>
                    <div><p className="text-xs font-semibold">One task. A clear plan.</p><p className="mt-1 text-xs leading-5 text-secondary">Explore subtasks, smart tags and difficulty ratings.</p></div>
                    <a href="#ai-demo" aria-label="Explore AI demo" className="ml-auto shrink-0 rounded-lg p-2 text-primary hover:bg-primary/10"><ArrowRight size={18} /></a>
                </motion.div>
            </div>
        </div>
    </section>
);

const About = () => (
    <section id="about" className="scroll-mt-24 border-y border-border/60 bg-sidebar/40 px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
            <motion.div {...reveal}>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">About Nexus AI</span>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Less friction between planning and building.</h2>
                <p className="mt-5 text-sm leading-7 text-secondary sm:text-base">Nexus AI is a full-stack project built to help developers, students and small teams turn complex work into manageable tasks, organize priorities and collaborate in one workspace.</p>
                <p className="mt-4 text-sm leading-7 text-secondary">Designed and developed by Hanamant Y. Bhajantri.</p>
                <a href="https://github.com/Hanamant-YB/Nexus" target="_blank" rel="noopener noreferrer" className={`${secondaryButton} mt-6`}><Code2 size={16} /> Explore the source code <ExternalLink size={13} /></a>
            </motion.div>
            <motion.div {...reveal} className="rounded-2xl border border-border bg-background p-6 sm:p-8">
                <h3 className="mb-5 text-lg font-semibold">Built with modern technologies</h3>
                <div className="grid grid-cols-2 gap-3">
                    {[["React", "Frontend"], ["Node.js", "Runtime"], ["Express.js", "REST API"], ["MongoDB", "Database"], ["Socket.IO", "Real-time updates"], ["Gemini AI", "Task analysis"]].map(([name, purpose]) => (
                        <div key={name} className="rounded-xl border border-border bg-sidebar p-4"><p className="text-sm font-semibold">{name}</p><p className="mt-1 text-xs text-secondary">{purpose}</p></div>
                    ))}
                </div>
            </motion.div>
        </div>
    </section>
);

const faqItems = [
    {
        question: "What is Nexus AI?",
        answer:
            "Nexus AI is an AI-powered project management workspace for organizing tasks, planning projects and collaborating with teams.",
    },
    {
        question: "Who is Nexus AI designed for?",
        answer:
            "Nexus AI is designed for developers, students, independent creators and small project teams who want to organize their work more effectively.",
    },
    {
        question: "Do I have to use AI to create tasks?",
        answer:
            "No. You can create tasks manually or use the AI assistant to generate subtasks, tags and difficulty ratings.",
    },
    {
        question: "Can I collaborate with other users?",
        answer:
            "Yes. Project owners can add members to their projects, assign tasks and manage project access.",
    },
    {
        question: "Does the landing page demo use live AI?",
        answer:
            "No. The public demo uses predefined examples. Actual Gemini-powered task analysis is available inside the application.",
    },
    {
        question: "How can I report an issue?",
        answer:
            "You can contact the developer through the email address or GitHub repository provided in the footer.",
    },
];

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section
            id="faq"
            className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24"
        >
            <div className="mx-auto max-w-3xl">
                <SectionHeading
                    eyebrow="Have questions?"
                    title="Frequently asked questions."
                    description="Everything you need to know before getting started with Nexus AI."
                />

                <div className="space-y-3">
                    {faqItems.map((item, index) => {
                        const isOpen = openIndex === index;

                        return (
                            <div
                                key={item.question}
                                className={`overflow-hidden rounded-xl border bg-sidebar transition-colors ${
                                    isOpen
                                        ? "border-primary/40"
                                        : "border-border"
                                }`}
                            >
                                <button
                                    type="button"
                                    aria-expanded={isOpen}
                                    aria-controls={`faq-answer-${index}`}
                                    onClick={() =>
                                        setOpenIndex(
                                            isOpen ? null : index
                                        )
                                    }
                                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                                >
                                    <span className="text-sm font-medium">
                                        {item.question}
                                    </span>

                                    <motion.span
                                        animate={{
                                            rotate: isOpen ? 45 : 0,
                                        }}
                                        className="shrink-0 text-primary"
                                    >
                                        <Plus size={19} />
                                    </motion.span>
                                </button>

                                <div id={`faq-answer-${index}`}>
                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                initial={{
                                                    height: 0,
                                                    opacity: 0,
                                                }}
                                                animate={{
                                                    height: "auto",
                                                    opacity: 1,
                                                }}
                                                exit={{
                                                    height: 0,
                                                    opacity: 0,
                                                }}
                                                className="overflow-hidden"
                                            >
                                                <p className="px-5 pb-5 text-sm leading-7 text-secondary">
                                                    {item.answer}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

const Features = () => (
    <section
        id="features"
        className="scroll-mt-24 border-t border-border/60 px-5 py-20 sm:px-8 sm:py-28"
    >
        <div className="mx-auto max-w-6xl">
            <SectionHeading
                eyebrow="Everything in one workspace"
                title="Built for the way teams work."
                description="From the first idea to the final completed task, Nexus brings project planning, execution and collaboration together."
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {features.map((feature, index) => {
                    const Icon = feature.icon;

                    return (
                        <motion.article
                            key={feature.title}
                            {...reveal}
                            transition={{
                                duration: 0.4,
                                delay: (index % 3) * 0.08,
                            }}
                            whileHover={{ y: -4 }}
                            className="group rounded-2xl border border-border bg-sidebar p-6 transition-colors hover:border-primary/40"
                        >
                            <div
                                className={`mb-5 inline-flex rounded-xl p-3 ${feature.background} ${feature.color}`}
                            >
                                <Icon size={23} />
                            </div>

                            <h3 className="mb-3 text-base font-semibold">
                                {feature.title}
                            </h3>

                            <p className="text-sm leading-7 text-secondary">
                                {feature.description}
                            </p>
                        </motion.article>
                    );
                })}
            </div>
        </div>
    </section>
);

const AIDemo = () => {
    const [selected, setSelected] = useState(0);
    const [result, setResult] = useState(null);

    const handleSelect = (index) => {
        setSelected(index);
        setResult(null);
    };

    return (
        <section
            id="ai-demo"
            className="scroll-mt-24 border-y border-border/60 bg-sidebar/50 px-5 py-20 sm:px-8 sm:py-28"
        >
            <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
                <motion.div {...reveal}>
                    <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 text-xs text-violet-300">
                        <Sparkles size={14} />
                        Interactive product demo
                    </span>

                    <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
                        From one idea to
                        <span className="text-primary">
                            {" "}an actionable plan.
                        </span>
                    </h2>

                    <p className="mt-5 max-w-lg text-sm leading-7 text-secondary sm:text-base">
                        Complex tasks can be difficult to start. Nexus AI
                        helps turn them into smaller, manageable steps
                        so you can spend less time planning and more
                        time building.
                    </p>

                    <div className="mt-7 space-y-4">
                        {[
                            "Break down complex tasks",
                            "Understand task difficulty",
                            "Automatically categorize work",
                        ].map((item) => (
                            <div
                                key={item}
                                className="flex items-center gap-3 text-sm text-secondary"
                            >
                                <CheckCircle2
                                    size={18}
                                    className="text-primary"
                                />
                                {item}
                            </div>
                        ))}
                    </div>

                    <Link
                        to="/register"
                        className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-violet-300"
                    >
                        Try AI in your own project
                        <ArrowRight size={16} />
                    </Link>
                </motion.div>

                <motion.div
                    {...reveal}
                    className="rounded-2xl border border-primary/25 bg-background p-5 shadow-xl shadow-primary/5 sm:p-7"
                >
                    <div className="mb-6 flex items-center gap-3">
                        <div className="rounded-xl bg-primary/10 p-3 text-primary">
                            <Sparkles size={22} />
                        </div>

                        <div>
                            <h3 className="font-semibold">
                                AI task assistant
                            </h3>
                            <p className="mt-1 text-xs text-muted">
                                Explore a sample task analysis
                            </p>
                        </div>

                        <span className="ml-auto rounded-full border border-border px-2.5 py-1 text-[10px] text-secondary">
                            DEMO
                        </span>
                    </div>

                    <p className="mb-3 text-xs font-medium text-secondary">
                        Choose a sample task
                    </p>

                    <div className="space-y-2">
                        {demoTasks.map((task, index) => (
                            <button
                                type="button"
                                key={task.title}
                                onClick={() => handleSelect(index)}
                                aria-pressed={selected === index}
                                className={`flex w-full items-center gap-3 rounded-lg border px-3 py-3 text-left text-sm transition ${
                                    selected === index
                                        ? "border-primary/60 bg-primary/10 text-foreground"
                                        : "border-border bg-surface/40 text-secondary hover:border-primary/30"
                                }`}
                            >
                                {selected === index ? (
                                    <CheckCircle2
                                        size={16}
                                        className="shrink-0 text-primary"
                                    />
                                ) : (
                                    <Circle
                                        size={16}
                                        className="shrink-0 text-muted"
                                    />
                                )}

                                {task.title}
                            </button>
                        ))}
                    </div>

                    <motion.button
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setResult(demoTasks[selected])}
                        className={`${primaryButton} mt-4 w-full`}
                    >
                        <Sparkles size={17} />
                        Analyze task
                    </motion.button>

                    <div className="mt-5" aria-live="polite">
                        <AnimatePresence mode="wait">
                            {result ? (
                                <motion.div
                                    key={result.title}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="rounded-xl border border-primary/20 bg-primary/5 p-4"
                                >
                                    <div className="mb-4 flex items-center gap-2 text-sm font-medium text-success">
                                        <CheckCircle2 size={16} />
                                        Analysis complete
                                    </div>

                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-xs text-secondary">
                                            Difficulty
                                        </span>

                                        <div className="flex items-center gap-1">
                                            {[1, 2, 3, 4, 5].map((level) => (
                                                <Star
                                                    key={level}
                                                    size={15}
                                                    className={
                                                        level <= result.difficulty
                                                            ? "fill-warning text-warning"
                                                            : "text-muted"
                                                    }
                                                />
                                            ))}

                                            <span className="ml-1 text-xs text-secondary">
                                                {result.difficulty}/5
                                            </span>
                                        </div>
                                    </div>

                                    <div className="my-4 flex flex-wrap gap-2">
                                        {result.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="rounded-md bg-primary/10 px-2 py-1 text-[11px] text-violet-300"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="border-t border-border pt-4">
                                        <p className="mb-3 text-xs font-semibold">
                                            Generated subtasks
                                        </p>

                                        <div className="space-y-3">
                                            {result.subtasks.map((task, index) => (
                                                <motion.div
                                                    key={task}
                                                    initial={{ opacity: 0, x: -8 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{
                                                        delay: index * 0.08,
                                                    }}
                                                    className="flex items-start gap-2 text-xs leading-5 text-secondary"
                                                >
                                                    <CheckCircle2
                                                        size={15}
                                                        className="mt-0.5 shrink-0 text-primary"
                                                    />
                                                    {task}
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="empty"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="rounded-xl border border-dashed border-border p-7 text-center"
                                >
                                    <BrainCircuit
                                        size={28}
                                        className="mx-auto mb-3 text-muted"
                                    />
                                    <p className="text-xs leading-5 text-muted">
                                        Select a task and analyze it to
                                        explore the generated plan.
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <p className="mt-4 text-center text-[11px] leading-5 text-muted">
                        Illustrative demo with predefined results.
                        No live AI request is made.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

const HowItWorks = () => (
    <section
        id="how-it-works"
        className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28"
    >
        <div className="mx-auto max-w-6xl">
            <SectionHeading
                eyebrow="A simpler workflow"
                title="From idea to execution."
                description="Get your project moving in three simple steps."
            />

            <div className="grid gap-5 md:grid-cols-3">
                {steps.map((step, index) => {
                    const Icon = step.icon;

                    return (
                        <motion.article
                            key={step.number}
                            {...reveal}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.1,
                            }}
                            className="relative overflow-hidden rounded-2xl border border-border bg-sidebar p-7"
                        >
                            <span className="absolute right-4 top-1 text-7xl font-bold text-foreground/5">
                                {step.number}
                            </span>

                            <div className="relative">
                                <div className="mb-6 inline-flex rounded-xl border border-primary/20 bg-primary/10 p-3 text-primary">
                                    <Icon size={24} />
                                </div>

                                <p className="mb-2 text-xs font-medium text-primary">
                                    STEP {step.number}
                                </p>

                                <h3 className="mb-3 text-lg font-semibold">
                                    {step.title}
                                </h3>

                                <p className="text-sm leading-7 text-secondary">
                                    {step.description}
                                </p>
                            </div>
                        </motion.article>
                    );
                })}
            </div>
        </div>
    </section>
);

const FinalCTA = () => (
    <section className="px-5 pb-20 sm:px-8 sm:pb-28">
        <motion.div
            {...reveal}
            className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-primary/25 bg-sidebar px-6 py-16 text-center sm:py-20"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.18),transparent_75%)]"
            />

            <div className="relative">
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/30 bg-primary/15 text-primary">
                    <Target size={28} />
                </div>

                <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
                    Your next great project
                    <br />
                    <span className="text-primary">starts here.</span>
                </h2>

                <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-secondary sm:text-base">
                    Bring your ideas, tasks and team together in one
                    intelligent workspace.
                </p>

                <Link
                    to="/register"
                    className={`${primaryButton} mt-8`}
                >
                    Create your workspace
                    <ArrowRight size={17} />
                </Link>
            </div>
        </motion.div>
    </section>
);


const Footer = () => {
    const [showPrivacy, setShowPrivacy] = useState(false);

    const productLinks = [
        { label: "Features", href: "#features" },
        { label: "How it works", href: "#how-it-works" },
        { label: "AI demo", href: "#ai-demo" },
    ];

    const resourceLinks = [
        { label: "About Nexus", href: "#about" },
        { label: "FAQ", href: "#faq" },
        {
            label: "Source code",
            href: "https://github.com/Hanamant-YB/Nexus",
            external: true,
        },
    ];

    const socialLinks = [
        {
            icon: Mail,
            label: "Email",
            href: "mailto:hanamantyb516@gmail.com",
            external: false,
        },
        {
            icon: Code2,
            label: "GitHub",
            href: "https://github.com/Hanamant-YB",
            external: true,
        },
        {
            icon: ExternalLink,
            label: "LinkedIn",
            href: "https://www.linkedin.com/in/hanamant-y-b-215144394/",
            external: true,
        },
    ];

    return (
        <footer
            id="contact"
            className="scroll-mt-24 border-t border-border bg-sidebar/50 px-5 pb-6 pt-14 sm:px-8"
        >
            <div className="mx-auto max-w-7xl">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
                    {/* Brand */}
                    <div>
                        <Logo />

                        <p className="mt-5 max-w-xs text-sm leading-7 text-secondary">
                            An intelligent workspace for project
                            planning, task management and team
                            collaboration.
                        </p>

                        <a
                            href="mailto:hanamantyb516@gmail.com"
                            className="mt-5 inline-flex items-center gap-2 break-all text-xs text-secondary transition hover:text-primary"
                        >
                            <Mail size={15} className="shrink-0" />
                            hanamantyb516@gmail.com
                        </a>
                    </div>

                    {/* Product links */}
                    <div>
                        <h3 className="mb-5 text-sm font-semibold">
                            Product
                        </h3>

                        <div className="flex flex-col items-start gap-4">
                            {productLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className="text-sm text-secondary transition hover:text-primary"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="mb-5 text-sm font-semibold">
                            Resources
                        </h3>

                        <div className="flex flex-col items-start gap-4">
                            {resourceLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    target={
                                        link.external
                                            ? "_blank"
                                            : undefined
                                    }
                                    rel={
                                        link.external
                                            ? "noopener noreferrer"
                                            : undefined
                                    }
                                    className="inline-flex items-center gap-1.5 text-sm text-secondary transition hover:text-primary"
                                >
                                    {link.label}

                                    {link.external && (
                                        <ExternalLink size={12} />
                                    )}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="mb-5 text-sm font-semibold">
                            Connect
                        </h3>

                        <div className="flex flex-col items-start gap-4">
                            {socialLinks.map((link) => {
                                const Icon = link.icon;

                                return (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        target={
                                            link.external
                                                ? "_blank"
                                                : undefined
                                        }
                                        rel={
                                            link.external
                                                ? "noopener noreferrer"
                                                : undefined
                                        }
                                        className="flex items-center gap-2 text-sm text-secondary transition hover:text-primary"
                                    >
                                        <Icon size={15} />
                                        {link.label}
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Developer credits */}
                <div className="mt-10 flex flex-col justify-between gap-4 rounded-xl border border-border bg-background p-5 sm:flex-row sm:items-center">
                    <div>
                        <p className="text-xs text-muted">
                            Designed and developed by
                        </p>

                        <a
                            href="https://www.linkedin.com/in/hanamant-y-b-215144394/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 inline-block text-sm font-semibold transition hover:text-primary"
                        >
                            Hanamant Y. Bhajantri
                        </a>

                        <p className="mt-1 text-xs text-secondary">
                            Full-stack development project
                        </p>
                    </div>

                    <a
                        href="https://github.com/Hanamant-YB/Nexus"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-xs font-medium text-secondary transition hover:border-primary/40 hover:text-foreground"
                    >
                        <Code2 size={16} />
                        View project repository
                        <ExternalLink size={12} />
                    </a>
                </div>

                {/* Privacy information */}
                <div id="privacy-information">
                    <AnimatePresence>
                        {showPrivacy && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{
                                    height: "auto",
                                    opacity: 1,
                                }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                            >
                                <div className="mt-5 rounded-xl border border-border bg-background p-5">
                                    <h3 className="mb-4 text-sm font-semibold">
                                        Privacy information
                                    </h3>

                                    <div className="space-y-3 text-xs leading-6 text-secondary">
                                        <p>
                                            Nexus AI processes account,
                                            project and task information
                                            to provide its workspace
                                            functionality.
                                        </p>

                                        <p>
                                            When you use AI task
                                            analysis, task information
                                            may be sent to Google's
                                            Gemini API for processing.
                                            Avoid entering confidential
                                            or sensitive information
                                            into AI task descriptions.
                                        </p>

                                        <p>
                                            The public landing page AI
                                            demo uses predefined results
                                            and does not send requests
                                            to Gemini.
                                        </p>

                                        <p>
                                            For questions about your
                                            information, contact
                                            {" "}
                                            <a
                                                href="mailto:hanamantyb516@gmail.com"
                                                className="text-primary hover:underline"
                                            >
                                                hanamantyb516@gmail.com
                                            </a>.
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Bottom bar */}
                <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
                    <p className="text-xs text-muted">
                        © {new Date().getFullYear()} Nexus AI
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-5">
                        <button
                            type="button"
                            aria-expanded={showPrivacy}
                            aria-controls="privacy-information"
                            onClick={() =>
                                setShowPrivacy((prev) => !prev)
                            }
                            className="text-xs text-secondary transition hover:text-primary"
                        >
                            Privacy information
                        </button>

                        <Link
                            to="/login"
                            className="text-xs text-secondary hover:text-primary"
                        >
                            Sign in
                        </Link>

                        <Link
                            to="/register"
                            className="text-xs text-secondary hover:text-primary"
                        >
                            Get started
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};


const LandingPage = () => {
    return (
        <PageWrapper>
            <div className="min-h-dvh bg-background text-foreground">
                <Navbar />

                <main>
                    <Hero />
                    <Features />
                    <AIDemo />
                    <HowItWorks />
                    <About />
                    <FAQ />
                    <FinalCTA />
                </main>

                <Footer />
            </div>
        </PageWrapper>
    );
};

export default LandingPage;
