import { ICollection, IPagination } from '@/utils/interfaces.util';
import { BarChart3Icon, CalculatorIcon, FileTextIcon, LineChartIcon } from 'lucide-react'

const UIPrompts = [
    {
        icon: <CalculatorIcon strokeWidth={1.8} className="size-5 text-pag-800" />,
        text: 'Generate the monthly income statement'
    },
    {
        icon: <LineChartIcon strokeWidth={1.8} className="size-5 text-pag-800" />,
        text: 'Provide 12-month cash flow forecast'
    },
    {
        icon: <FileTextIcon strokeWidth={1.8} className="size-5 text-pag-800" />,
        text: 'Book a journal entry'
    },
    {
        icon: <BarChart3Icon strokeWidth={1.8} className="size-5 text-pag-800" />,
        text: 'Create a real-time financial dashboard'
    }
]

const pagination: IPagination = {
    next: { page: 1, limit: 25 },
    prev: { page: 1, limit: 25 },
}

const collection: ICollection = {
    data: [],
    count: 0,
    total: 0,
    pagination: pagination,
    loading: false,
    message: 'There are no data currently'
}

const avatars = [
    { name: 'sandra', avatar: 'https://storage.googleapis.com/pacitude-buckets/sandra.png' },
    { name: 'femi', avatar: 'https://storage.googleapis.com/pacitude-buckets/femi.png' },
    { name: 'vivek', avatar: 'https://storage.googleapis.com/pacitude-buckets/vivek.png' },
    { name: 'zuri', avatar: 'https://storage.googleapis.com/pacitude-buckets/zuri.png' },
    { name: 'minho', avatar: 'https://storage.googleapis.com/pacitude-buckets/Minho.png' },
    { name: 'sophie', avatar: 'https://storage.googleapis.com/pacitude-buckets/sophie.png' },
    { name: 'trab', avatar: 'https://storage.googleapis.com/pacitude-buckets/trab.png' },
]

export const LOGOS = [
    '../../../images/assets/logo-white.svg',
    '../../../images/assets/terraswitch-logo.png',
    '../../../images/assets/concreap-logo.png',
    '../../../images/assets/vacepay-logo.png',
    '../../../images/assets/latonilux-logo.svg',
]
export const services = [
    'API Infrastructure',
    'Compliance Automation',
    'Analytics & Reporting',
    'Developer Experience ',
    'Platform Governance & Operations',
]

export const customIndustries = ['CORPORATE', 'MANUFACTURING', 'REAL ESTATE', 'HEALTHCARE', 'GAMING', 'HOSPITALITY', 'TRAVEL', 'EDUCATION', 'FINTECH']

export const approaches = [
    { icon: '../../../images/assets/icon@cone.webp', title: '1. Ideation', desc: "Stuck on the 'what if?' We don't just listen; we dive deep into your business needs, mapping pathways from raw ideas to market-ready solutions. " },
    { icon: '../../../images/assets/icon@pill.webp', title: '2. Strategy', desc: "Growth isn’t accidental. We combine strategic thinking, business intelligence, and human-guided AI to turn bold goals into concrete, scalable realities." },
    { icon: '../../../images/assets/icon@knot.webp', title: '3. Execution', desc: "Ideas are nothing without action. We build. Our expert teams move swiftly, delivering robust, high-fidelity products on time and on budget." },
    { icon: '../../../images/assets/icon@doughnut.webp', title: '4. Relationship', desc: "We're not just a vendor; we're your partner. Building strong, lasting relationships means unwavering support and transparent collaboration." }
]

export const projects = [
    { image: '../../../images/assets/bg@terra.webp', title: 'Terraswitch Web App – an award winning fintech  platform', stacks: "Next.js, TypeScript, React Redux", timeline: "4 months", type: 'Web App', href: '/projects/terraswitch' },
    { image: '../../../images/assets/bg@latonilux.webp', title: 'Latonilux – frictionless cross-border hotel management', stacks: "React, Python, AWS", timeline: "4 months", type: 'Web & Mobile App', href: '/projects/latonilux' },
    { image: '../../../images/assets/bg@concreap.webp', title: 'Concreap – an edutech learning platform', stacks: "Next.js, TypeScript, React Redux", timeline: "6 months", type: 'Web App', href: '/projects/concreap' },
    { image: '../../../images/assets/bg@vacepay.webp', title: 'Vacepay Web App – an Africa’s Payment Infrastructure', stacks: "React, Python, AWS", timeline: "8 months", type: 'Web App', href: '/projects/vacepay' },
    { image: '../../../images/assets/bg@pacitude.webp', title: 'Pacitude Web App – an award winning Edtech growth platform', stacks: "Next.js, TypeScript, React Redux", timeline: "6 months", type: 'Web App', href: '/projects/pacitude' },
]

export const successStories = [
    { tag: 'Implementation that meets regulation', title: 'HIPAA- and GDPR-certified expertise for Healthcare and beyond.', desc: "Since 2019, we’ve gained HIPAA and GDPR certifications and industry recognition, delivering hundreds of products in Healthcare, SaaS, FinTech, and EdTech — where compliance and UX go hand in hand." },
    { tag: 'Design that lasts beyond trends', title: 'We don’t chase fads. We build digital products that stay relevant.', desc: 'Our work looks sharp today and stays usable tomorrow — designed around long-term value, not short-term gimmicks. Scalable systems, brand consistency, and smart UX that grows with your product.' },
    { tag: 'Design that’s developer-ready', title: 'We design for implementation, not handoff.', desc: "Every component is built with devs in mind: design tokens, accessibility, reusability, and real-world constraints. We collaborate with your team, reuse existing elements, and stay involved until everything’s live." },
    { tag: 'Local presence. Global delivery', title: 'Work directly with the doers — not a chain of account managers.', desc: "Collaborate with UX strategists in North America, while our senior design and development teams in Europe deliver fast, consistent results. We integrate into your tools and workflow, working as part of your team — from a single embedded designer to a full product squad." },
]

export const testimonials = [
    { avatar: '../../../images/assets/img@person-1.webp', name: 'Jen Rea', company: "TerraSwitching Company ", testimonial: "The Inosuft team were fantastic to work with. Their passion and skill shines through in each interaction and their dedication to our project ensured that the final product went beyond expectation. We are delighted with our new website and the feedback from our customers has been brilliant!" },
    { avatar: '../../../images/assets/img@person-1.webp', name: 'Collins Igwe', company: "Vacepay Technologies Limited", testimonial: "“Inosuft deliver visionary design, technical competence, SEO expertise and excellent project management to create best of breed websites. A dedicated team of professionals that we would wholeheartedly recommend." },
]

export const faqs = [
    { question: 'What does Inosuft do?', answer: 'Inosuft helps businesses design, build, and scale reliable software systems and technology infrastructure. We work on solutions such as web platforms, mobile applications, cloud infrastructure, APIs, automation systems, dashboards, and enterprise-grade digital products.' },
    { question: 'Who is Inosuft built for?', answer: 'Inosoft is built for startups, growing businesses, enterprises, and organizations that need dependable technology partners. Whether you are launching a new product, improving an existing system, or modernizing internal operations, we help turn your ideas into practical, scalable solutions.' },
    { question: 'Can Inosuft build a product from scratch?', answer: 'Yes. We can take a product from idea to execution. This includes discovery, product planning, technical architecture, UI/UX design support, backend development, frontend development, deployment, testing, and post-launch support.' },
    { question: 'Do you only build websites and apps?', answer: 'No. While we build websites and applications, Inosoft focuses more broadly on software and technology infrastructure. That means we also help with backend systems, cloud deployment, payment integrations, automation tools, APIs, internal business platforms, data systems, and scalable architecture.' },
    { question: 'Can Inosuft help improve an existing software product?', answer: 'Yes. If you already have a product, we can help review the architecture, fix performance issues, improve security, rebuild weak modules, add new features, clean up technical debt, or prepare the system for growth.' },
    { question: 'Does Inosuft work with non-technical founders?', answer: 'Yes. You do not need to have a technical background before working with us. We help translate your business idea into clear product requirements, user flows, technical specifications, and an execution roadmap your team can understand.' },
    { question: 'What industries does Inosuft support?', answer: 'Inosuft can support businesses across several industries, including fintech, hospitality, education, logistics, e-commerce, SaaS, business automation, enterprise operations, and digital platforms. Our focus is on building technology that solves real operational and growth problems.' },
    { question: 'How does Inosuft approach software development?', answer: 'We use a structured, product-first approach. Before writing code, we try to understand the business goal, users, workflows, system requirements, risks, and long-term scalability needs. This helps us build software that is not just functional but maintainable and ready to grow.' },
    { question: 'Can Inosuft handle cloud deployment and infrastructure?', answer: 'Yes. We help businesses deploy, manage, and scale their systems on cloud platforms. This can include server setup, databases, storage, CI/CD pipelines, monitoring, security configuration, API gateways, containerization, and production environment management.' },
    { question: 'Why should a business choose Inosuft?', answer: ' Businesses choose Inosoft because we combine software engineering, product thinking, and infrastructure planning. We do not just build what is requested; we help shape the right solution, avoid unnecessary complexity, and create systems that can support real business growth.' },
]

export const blogs = [
    { title: 'The Audience-Proof Business', desc: "This topic teaches creators how to turn 'followers' into 'assets' that they actually own.", bgImage: '../../../images/assets/bg@blog-item.webp', category: 'culture' },
    { title: 'The Audience-Proof Business', desc: "This topic teaches creators how to turn 'followers' into 'assets' that they actually own.", bgImage: '../../../images/assets/bg@blog-item.webp', category: 'design' },
    { title: 'The Audience-Proof Business', desc: "This topic teaches creators how to turn 'followers' into 'assets' that they actually own.", bgImage: '../../../images/assets/bg@blog-item.webp', category: 'culture' },
    { title: 'The Audience-Proof Business', desc: "This topic teaches creators how to turn 'followers' into 'assets' that they actually own.", bgImage: '../../../images/assets/bg@blog-item.webp', category: 'culture' },
    { title: 'The Audience-Proof Business', desc: "This topic teaches creators how to turn 'followers' into 'assets' that they actually own.", bgImage: '../../../images/assets/bg@blog-item.webp', category: 'trends' },
    { title: 'The Audience-Proof Business', desc: "This topic teaches creators how to turn 'followers' into 'assets' that they actually own.", bgImage: '../../../images/assets/bg@blog-item.webp', category: 'culture' },
    { title: 'The Audience-Proof Business', desc: "This topic teaches creators how to turn 'followers' into 'assets' that they actually own.", bgImage: '../../../images/assets/bg@blog-item.webp', category: 'insights' },
    { title: 'The Audience-Proof Business', desc: "This topic teaches creators how to turn 'followers' into 'assets' that they actually own.", bgImage: '../../../images/assets/bg@blog-item.webp', category: 'culture' },
]

export const BUILDING_STARTUP = [
    {
        title: 'Validate your idea faster',
        bg: '/images/assets/bg@prod-bg-1.webp',
        img: '/images/assets/bg@prod-1.webp',
        description: "Scale Without the Fail!Growth is fast. Messy UX is faster. If your interface groans under the weight of your expansion, you aren’t scaling, you’re breaking.  At Inosuft, we strip away the friction, replacing fragmented design with bulletproof systems. We turn your product’s biggest bottleneck into its greatest benchmark.",
    },
    {
        title: 'Design for clarity and adoption',
        img: '/images/assets/bg@prod-2.webp',
        bg: '/images/assets/bg@prod-bg-2.webp',
        description: "Are you struggling to piece together a fragmented financial stack? Most teams waste months juggling disconnected APIs for payments, wallets, and compliance. Inosuft is the answer. We build unified infrastructures that collapse complex financial ecosystems into a single, seamless flow. One integration, Total control. Don't just code. Build with Inosuft",
    },
    {
        title: 'Build for scale from day one',
        img: '/images/assets/bg@prod-3.webp',
        bg: '/images/assets/bg@prod-bg-3.webp',
        description: "At Inosuft, we don’t just take orders; we listen first. Your specific need is our blueprint for innovation. By ideating directly with our partners, we transform complex requests into seamless, large-scale solutions. From Ideation & Strategy to Execution Strategy, we bring 10+ years of expertise to ensure your product isn't just built, but perfected.",
    },
]

export const blogCategories = [
    { title: 'All Blogs', category: 'all' },
    { title: 'Culture', category: 'culture' },
    { title: 'Design', category: 'design' },
    { title: 'Tips', category: 'trends' },
    { title: 'tips', category: 'tips' },
    { title: 'insights', category: 'insights' },
    { title: 'tools', category: 'tools' },
    { title: 'accessibility', category: 'accessibility' }
]

export const aboutStrategies = [
    { title: 'Partners, not vendors', desc: 'We collaborate closely with our clients and become part of the product journey. From early ideation to launch and beyond, we work as partners invested in the success of the solution.', iconName: 'group' },
    { title: 'Design that holds up over time', desc: 'Our design approach focuses on systems, not one-off screens. We build thoughtful product experiences that remain usable, scalable, and adaptable as products evolve.', iconName: 'pizza-slice' },
    { title: 'Developer-ready by default', desc: 'Our work bridges design and engineering seamlessly. We build with implementation in mind, ensuring that products move efficiently from concept to production.', iconName: 'code' },
    { title: 'Process you can follow', desc: 'Transparency guides our work. From planning to delivery, our process keeps clients involved, informed, and confident in the direction of the product.', iconName: 'refresh-double' },
    { title: 'Product-led design thinking', desc: 'We design with the product lifecycle in mind. From idea validation to scalable platforms, we align user experience with business and technical goals.', iconName: 'archery' },
    { title: 'People who care about the work', desc: 'Our team is deeply invested in what we build. Curiosity, craftsmanship, and a strong sense of ownership drive the quality of every project we deliver.', iconName: 'heart' },
]

export const projectAvatars = [
    { name: 'sandra', avatar: 'https://storage.googleapis.com/pacitude-buckets/sandra.png' },
    { name: 'femi', avatar: 'https://storage.googleapis.com/pacitude-buckets/femi.png' },
    { name: 'vivek', avatar: 'https://storage.googleapis.com/pacitude-buckets/vivek.png' },
]

export const journeyStages = [
    {
        number: '01',
        title: 'You share your idea, problem, or project requirements',
        description:
            'You can send written notes, briefs, documents, call summaries, screenshots, or workflow explanations. We gather what you already have instead of forcing you into one rigid format.',
        tag: 'Client input',
    },
    {
        number: '02',
        title: 'We turn your input into structured product documents',
        description:
            'Using AI-assisted analysis, we create requirement summaries, user stories, scope notes, assumptions, and implementation-ready documentation.',
        tag: 'Inosuft + AI',
    },
    {
        number: '03',
        title: 'Our team reviews and corrects the documents',
        description:
            'Before development begins, our product and engineering team checks for gaps, contradictions, missing business logic, and unclear details.',
        tag: 'Human review',
    },
    {
        number: '04',
        title: 'We choose the right technology approach',
        description:
            'We decide what stack, architecture, and delivery setup best suits your product, timeline, complexity, and future scale.',
        tag: 'Strategy',
    },
    {
        number: '05',
        title: 'Approved documents become build instructions',
        description:
            'We convert the product documents into structured prompts and task packs that our internal development agents and engineers can execute against.',
        tag: 'Execution prep',
    },
    {
        number: '06',
        title: 'The product is developed, tested, and reviewed internally',
        description:
            'AI helps accelerate implementation and test generation, while our human team reviews code, checks logic, and validates quality before anything reaches you for UAT.',
        tag: 'Build + QA',
    },
    {
        number: '07',
        title: 'You review the product during UAT',
        description:
            'You validate whether the product behaves as expected in business terms. This is where you confirm workflows, business rules, and user experience direction.',
        tag: 'Client UAT',
    },
    {
        number: '08',
        title: 'Feedback is resolved and revalidated',
        description:
            'We apply fixes, retest what changed, and make sure feedback is properly addressed before final release approval.',
        tag: 'Fix loop',
    },
    {
        number: '09',
        title: 'Your product is prepared for and moved to production',
        description:
            'Once approval is complete, we handle final release preparation and move the product into production through a controlled launch process.',
        tag: 'Launch',
    },
]

export const roadmapPhases = [
    {
        weeks: 'Weeks 1-2',
        phase: 'Phase 1',
        status: 'Foundation & documentation',
        items: [
            'Requirement intake, documentation generation, human correction',
            'Scope clarification, user stories, and product-definition assets',
            'Technology and build-planning decisions',
        ],
    },
    {
        weeks: 'Weeks 3-15',
        phase: 'Phase 2',
        status: 'Build & validation',
        items: [
            'Development execution begins',
            'AI-assisted implementation and test generation',
            'Internal code review, QA validation, and UAT readiness',
        ],
    },
    {
        weeks: 'Weeks 15-18',
        phase: 'Phase 3',
        status: 'UAT to production',
        items: [
            'Client UAT and structured feedback intake',
            'Feedback resolution and final review',
            'Production release preparation and launch',
        ],
    },
]

export const aidlcOutputs = [
    {
        number: '01',
        title: 'Structured requirement documents',
        description:
            'Clear product and scope artifacts that translate your idea into delivery-ready form.',
    },
    {
        number: '02',
        title: 'Transparent review checkpoints',
        description:
            'You know when and why approvals are needed, instead of being brought in only after something is already built.',
    },
    {
        number: '03',
        title: 'Faster iteration loops',
        description:
            'AI helps compress the time between documentation, implementation, internal review, and feedback resolution.',
    },
    {
        number: '04',
        title: 'A better delivery experience',
        description:
            'Your product is built with more structure, more visibility, and better quality control across the lifecycle.',
    },
]

export const benefitCards = [
    {
        number: '01',
        title: 'You get clearer project definition',
        description:
            'We convert your raw ideas, notes, files, and conversations into structured development documents before code work begins.',
    },
    {
        number: '02',
        title: 'You see reviews at the right moments',
        description:
            'You are not asked to validate technical details too early, but you do review the right outputs when they matter for business alignment and UAT.',
    },
    {
        number: '03',
        title: 'You get a traceable build process',
        description:
            'Every stage of the project is monitored, documented, and reviewed, reducing confusion and making delivery more transparent.',
    },
]

export const statCards = [
    {
        label: 'What you get',
        value: 'Clarity first',
        note: 'Your idea becomes structured documents before build begins',
    },
    {
        label: 'How we build',
        value: 'AI + experts',
        note: 'Agents accelerate execution, humans keep quality and judgment in control',
    },
    {
        label: 'Delivery path',
        value: '9 stages',
        note: 'From requirement intake to production release',
    },
    {
        label: 'Typical roadmap',
        value: '18 weeks',
        note: 'Structured in 3 phases with approvals throughout',
    },
]

export const valueChecks = [
    'Requirement interpretation becomes clearer early',
    'Development starts from better documentation',
    'Feedback loops are more organized',
    'Quality checks happen throughout the lifecycle',
    'Your product is built with both AI speed and human accountability',
]

export {
    UIPrompts,
    collection,
    pagination,
    avatars
};
