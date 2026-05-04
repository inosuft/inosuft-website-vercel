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
    { icon: '../../../images/assets/icon@pill.webp', title: '2. Strategy', desc: "Growth isn't accidental. We engineer tailored strategies that transform your boldest goals into concrete, scalable realities. " },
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
    { tag: 'Design that lasts beyond trends', title: 'We don’t chase fads. We build digital products that stay relevant.', desc: 'Our work looks sharp today and stays usable tomorrow — designed around long-term value, not short-term gimmicks. Scalable systems, brand consistency, and smart UX that grows with your product.'},
    { tag: 'Design that’s developer-ready', title: 'We design for implementation, not handoff.', desc: "Every component is built with devs in mind: design tokens, accessibility, reusability, and real-world constraints. We collaborate with your team, reuse existing elements, and stay involved until everything’s live." },
    { tag: 'Local presence. Global delivery', title: 'Work directly with the doers — not a chain of account managers.', desc: "Collaborate with UX strategists in North America, while our senior design and development teams in Europe deliver fast, consistent results. We integrate into your tools and workflow, working as part of your team — from a single embedded designer to a full product squad."},
]

export const testimonials = [
    { avatar: '../../../images/assets/img@person-1.webp', name: 'Jen Rea', company: "TerraSwitching Company ", testimonial: "The Inosuft team were fantastic to work with. Their passion and skill shines through in each interaction and their dedication to our project ensured that the final product went beyond expectation. We are delighted with our new website and the feedback from our customers has been brilliant!" },
    { avatar: '../../../images/assets/img@person-1.webp', name: 'Collins Igwe', company: "Vacepay Technologies Limited", testimonial: "“Inosuft deliver visionary design, technical competence, SEO expertise and excellent project management to create best of breed websites. A dedicated team of professionals that we would wholeheartedly recommend." },
    { avatar: '../../../images/assets/img@person-1.webp', name: 'Kayode Adeniran', company: "Concreap", testimonial: "Inosuft are an absolute pleasure to work with. They are undoubtedly experts in their field and we are delighted with our new customer-focused website that puts our customers at the centre of our online offering. I am very excited to continue to work with Inosuft as W5's digital development partner." },
    { avatar: '../../../images/assets/img@person-1.webp', name: 'Jen Rea', company: "Geminio", testimonial: "“The quality of the designs is fantastic. Phenomenon Studio works at speed and is extremely punctual with timelines. They deliver top-notch outcomes with exceptional designs." },
    { avatar: '../../../images/assets/img@person-1.webp', name: 'Jen Rea', company: "MYRIOI Solutiona", testimonial: "Inosuft designed and built our new website from the ground up, tackling a complex project with diverse audiences and extensive content. We’re thrilled with both the process and the results. Just one week after launch, web traffic is up 250% without extra paid ads, bounce rate is down 30%, and key engagement metrics have soared. Wedding-related goal completions are especially strong, with over 200 downloads of our Wedding Packages leaflet and increased room bookings. Customers are engaging more than ever, and our phones are ringing. It’s an incredible start, and we highly recommend Inosuft!" },
    { avatar: '../../../images/assets/img@person-1.webp', name: 'Jen Rea', company: "Latonilux Luxury Home", testimonial: "Eyekiller have just completed the re-development of The SSE Arena, Belfast website and it has been a pleasure to work with the team. We are extremely pleased with our new site that is more user friendly and has the ability to host a range of content. The site is very flexible to suit our ever changing business needs. We would strongly recommend Eyekiller as a website provider." },
]

export const faqs = [
    { question: 'What is a full service digital agency?', answer: 'It’s one team handling design, development, and marketing. Fewer vendors, fewer handoffs, more control.' },
    { question: 'What is a full service digital agency?', answer: 'It’s one team handling design, development, and marketing. Fewer vendors, fewer handoffs, more control.' },
    { question: 'What is a full service digital agency?', answer: 'It’s one team handling design, development, and marketing. Fewer vendors, fewer handoffs, more control.' },
    { question: 'What is a full service digital agency?', answer: 'It’s one team handling design, development, and marketing. Fewer vendors, fewer handoffs, more control.' },
    { question: 'What is a full service digital agency?', answer: 'It’s one team handling design, development, and marketing. Fewer vendors, fewer handoffs, more control.' },
    { question: 'What is a full service digital agency?', answer: 'It’s one team handling design, development, and marketing. Fewer vendors, fewer handoffs, more control.' },
    { question: 'What is a full service digital agency?', answer: 'It’s one team handling design, development, and marketing. Fewer vendors, fewer handoffs, more control.' },
    { question: 'What is a full service digital agency?', answer: 'It’s one team handling design, development, and marketing. Fewer vendors, fewer handoffs, more control.' },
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
    {title: 'Partners, not vendors', desc: 'We collaborate closely with our clients and become part of the product journey. From early ideation to launch and beyond, we work as partners invested in the success of the solution.', iconName: 'group'},
    {title: 'Design that holds up over time', desc: 'Our design approach focuses on systems, not one-off screens. We build thoughtful product experiences that remain usable, scalable, and adaptable as products evolve.', iconName: 'pizza-slice'},
    {title: 'Developer-ready by default', desc: 'Our work bridges design and engineering seamlessly. We build with implementation in mind, ensuring that products move efficiently from concept to production.', iconName: 'code'},
    {title: 'Process you can follow', desc: 'Transparency guides our work. From planning to delivery, our process keeps clients involved, informed, and confident in the direction of the product.', iconName: 'refresh-double'},
    {title: 'Product-led design thinking', desc: 'We design with the product lifecycle in mind. From idea validation to scalable platforms, we align user experience with business and technical goals.', iconName: 'archery'},
    {title: 'People who care about the work', desc: 'Our team is deeply invested in what we build. Curiosity, craftsmanship, and a strong sense of ownership drive the quality of every project we deliver.', iconName: 'heart'},
]

export {
    UIPrompts,
    collection,
    pagination,
    avatars
};
