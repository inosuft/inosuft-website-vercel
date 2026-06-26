'use client'

import Link from 'next/link'
import Wrapper from '@/components/ui/Wrapper'

const journeyStages = [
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

const roadmapPhases = [
    {
        months: 'Months 1-2',
        phase: 'Phase 1',
        status: 'Foundation & documentation',
        items: [
            'Requirement intake, documentation generation, human correction',
            'Scope clarification, user stories, and product-definition assets',
            'Technology and build-planning decisions',
        ],
    },
    {
        months: 'Months 3-4',
        phase: 'Phase 2',
        status: 'Build & validation',
        items: [
            'Development execution begins',
            'AI-assisted implementation and test generation',
            'Internal code review, QA validation, and UAT readiness',
        ],
    },
    {
        months: 'Months 5-6',
        phase: 'Phase 3',
        status: 'UAT to production',
        items: [
            'Client UAT and structured feedback intake',
            'Feedback resolution and final review',
            'Production release preparation and launch',
        ],
    },
]

const aidlcOutputs = [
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

const benefitCards = [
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

const statCards = [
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
        value: '6 months',
        note: 'Structured in 3 phases with approvals throughout',
    },
]

const valueChecks = [
    'Requirement interpretation becomes clearer early',
    'Development starts from better documentation',
    'Feedback loops are more organized',
    'Quality checks happen throughout the lifecycle',
    'Your product is built with both AI speed and human accountability',
]

const sectionLabelClass =
    'font-interbold text-[0.78rem] uppercase tracking-[0.22em] text-[#74D5F6] sm:text-[0.95rem] sm:tracking-[0.28em]'
const sectionTitleClass =
    'font-interbold text-[1.7rem] leading-tight text-white sm:text-[2.5rem] lg:text-[3.2rem]'
const bodyClass = 'font-inter text-[0.98rem] leading-[1.85] text-[#BFC9E2] sm:text-[1.05rem] sm:leading-[1.9]'

const AidlcPage = () => {
    return (
        <main className="bg-[#01091E] text-white">
            <section className="relative overflow-hidden border-b border-white/10 pt-[7.5rem] sm:pt-[9rem]">
                <Wrapper both>
                    <div className="relative pb-16 sm:pb-20 lg:pb-24">
                        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(260px,0.8fr)] lg:items-end">
                            <div className="space-y-7">
                                <p className="font-interbold text-[0.8rem] uppercase tracking-[0.24em] text-[#74D5F6] sm:text-[0.9rem] sm:tracking-[0.35em]">
                                    Overview
                                </p>
                                <div className="space-y-5">
                                    <h1 className="max-w-4xl font-interbold text-[2.1rem] leading-[1.02] tracking-[-0.04em] text-white sm:text-[3.6rem] lg:text-[5.1rem]">
                                        How We Build with <span className="bg-[linear-gradient(90deg,_#74D5F6_0%,_#C559FF_100%)] bg-clip-text text-transparent">AIDLC</span>
                                    </h1>
                                    <p className="max-w-3xl font-inter text-[1rem] leading-[1.85] text-[#D5DDF0] sm:text-[1.15rem] sm:leading-[1.9]">
                                        AIDLC is Inosuft&apos;s AI-assisted product delivery process. It helps us move from raw ideas and
                                        business requirements to production-ready software faster and with more structure, while keeping
                                        human review and client approval at the points that matter most.
                                    </p>
                                </div>
                                <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                                    <Link
                                        href="/contact"
                                        className="inline-flex min-h-[54px] w-full items-center justify-center rounded-[8px] bg-[linear-gradient(85.39deg,_#981CFA_3.03%,_#03CEDB_110.78%)] px-7 text-center font-interbold text-[0.95rem] text-white transition-transform duration-200 hover:scale-[1.02] sm:w-auto"
                                    >
                                        Discuss Your Product
                                    </Link>
                                    <Link
                                        href="#journey"
                                        className="inline-flex min-h-[54px] w-full items-center justify-center rounded-[8px] border border-white/15 bg-white/5 px-7 text-center font-intermedium text-[0.95rem] text-white transition-colors duration-200 hover:bg-white/10 sm:w-auto"
                                    >
                                        See the Delivery Journey
                                    </Link>
                                </div>
                            </div>

                            <div className="rounded-[24px] border border-white/10 bg-white/5 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:p-7">
                                <div className="space-y-5">
                                    <p className="font-interbold text-[0.78rem] uppercase tracking-[0.22em] text-[#8E9BC2] sm:text-[0.82rem] sm:tracking-[0.32em]">
                                        Client guide
                                    </p>
                                    <p className="font-inter text-[1rem] leading-[1.9] text-[#D5DDF0]">
                                        This page explains what AIDLC means for clients, where reviews happen, and how Inosuft keeps
                                        speed, quality, and accountability balanced throughout delivery.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                            {statCards.map((item) => (
                                <article
                                    key={item.label}
                                    className="rounded-[22px] border border-white/10 bg-[#07142F]/80 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.22)]"
                                >
                                    <p className="font-intermedium text-[0.78rem] uppercase tracking-[0.18em] text-[#8E9BC2] sm:text-[0.82rem] sm:tracking-[0.26em]">
                                        {item.label}
                                    </p>
                                    <p className="mt-4 font-interbold text-[1.7rem] text-white">{item.value}</p>
                                    <p className="mt-3 font-inter text-[0.98rem] leading-[1.75] text-[#BFC9E2]">{item.note}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </Wrapper>
            </section>

            <section id="what" className="py-16 sm:py-20 lg:py-24">
                <Wrapper both>
                    <div className="mx-auto max-w-5xl">
                        <div className="space-y-6">
                            <p className={sectionLabelClass}>What AIDLC means for you</p>
                            <h2 className={sectionTitleClass}>A more structured, transparent way to turn your idea into software</h2>
                            <div className="h-px w-full max-w-[160px] bg-[linear-gradient(90deg,_#74D5F6_0%,_rgba(255,255,255,0.12)_100%)]" />
                            <p className={bodyClass}>
                                Most software projects break down when business ideas are vague, technical interpretation is
                                inconsistent, and feedback arrives too late. Inosuft&apos;s AIDLC solves that by making the journey
                                clearer from the beginning. We collect your requirements, turn them into usable product documents,
                                validate them with you, and then use specialized AI agents plus our design, engineering, and QA
                                teams to build in a faster and more controlled way.
                            </p>
                        </div>

                        <div className="mt-10 rounded-[28px] border border-[#1F355F] bg-[linear-gradient(180deg,_rgba(8,20,48,0.96)_0%,_rgba(5,14,34,0.96)_100%)] p-6 sm:p-8">
                            <p className="font-interbold text-[0.78rem] uppercase tracking-[0.22em] text-[#C559FF] sm:text-[0.82rem] sm:tracking-[0.3em]">
                                Important
                            </p>
                            <p className="mt-4 font-inter text-[1rem] leading-[1.9] text-[#D5DDF0]">
                                AIDLC does not mean &quot;AI builds everything alone.&quot; It means Inosuft uses AI to speed up
                                documentation, coordination, development support, testing, and feedback resolution, while our human
                                team stays responsible for product thinking, engineering quality, and release decisions.
                            </p>
                        </div>

                        <div className="mt-10 grid gap-5 lg:grid-cols-3">
                            {benefitCards.map((item) => (
                                <article key={item.number} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6 sm:p-7">
                                    <p className="font-interbold text-[0.95rem] text-[#74D5F6]">{item.number}</p>
                                    <h3 className="mt-5 font-interbold text-[1.28rem] leading-tight text-white">{item.title}</h3>
                                    <p className="mt-4 font-inter text-[0.98rem] leading-[1.85] text-[#BFC9E2]">{item.description}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </Wrapper>
            </section>

            <section id="journey" className="border-y border-white/10 bg-[#061126] py-16 sm:py-20 lg:py-24">
                <Wrapper both>
                    <div className="mx-auto max-w-6xl">
                        <div className="max-w-4xl space-y-6">
                            <p className={sectionLabelClass}>Your journey</p>
                            <h2 className={sectionTitleClass}>What happens from your first requirement to your production launch</h2>
                            <div className="h-px w-full max-w-[160px] bg-[linear-gradient(90deg,_#74D5F6_0%,_rgba(255,255,255,0.12)_100%)]" />
                        </div>

                        <div className="mt-10 space-y-4">
                            {journeyStages.map((stage) => (
                                <article
                                    key={stage.number}
                                    className="grid gap-5 rounded-[24px] border border-white/10 bg-[#09152F] p-5 sm:p-6 lg:grid-cols-[72px_minmax(0,1fr)_160px] lg:items-start"
                                >
                                    <div className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,_rgba(116,213,246,0.18),_rgba(197,89,255,0.12))] font-interbold text-[1rem] text-[#74D5F6]">
                                        {stage.number}
                                    </div>
                                    <div>
                                        <h3 className="font-interbold text-[1.15rem] leading-tight text-white sm:text-[1.28rem]">
                                            {stage.title}
                                        </h3>
                                        <p className="mt-3 font-inter text-[0.98rem] leading-[1.85] text-[#BFC9E2]">
                                            {stage.description}
                                        </p>
                                    </div>
                                    <div className="lg:text-right">
                                        <span className="inline-flex max-w-full break-words rounded-full border border-[#234174] bg-[#102045] px-4 py-2 text-center font-intermedium text-[0.82rem] text-[#D5DDF0] sm:text-[0.85rem]">
                                            {stage.tag}
                                        </span>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </Wrapper>
            </section>

            <section id="reviews" className="py-16 sm:py-20 lg:py-24">
                <Wrapper both>
                    <div className="mx-auto max-w-5xl">
                        <div className="space-y-6">
                            <p className={sectionLabelClass}>Why the review gates matter</p>
                            <h2 className={sectionTitleClass}>Every stage is checked, so speed does not come at the cost of control</h2>
                            <div className="h-px w-full max-w-[160px] bg-[linear-gradient(90deg,_#74D5F6_0%,_rgba(255,255,255,0.12)_100%)]" />
                            <p className={bodyClass}>
                                One of the biggest risks in AI-assisted delivery is assuming generated output is automatically
                                correct. We do not work that way. Inosuft uses approval checkpoints so that every important stage is
                                verified before the project moves forward.
                            </p>
                        </div>

                        <div className="mt-10 grid gap-5 md:grid-cols-2">
                            <article className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6 sm:p-7">
                                <p className="font-interbold text-[0.8rem] uppercase tracking-[0.18em] text-[#C559FF] sm:text-[0.88rem] sm:tracking-[0.24em]">
                                    Client review
                                </p>
                                <h3 className="mt-5 font-interbold text-[1.3rem] leading-tight text-white">
                                    You approve what affects business intent
                                </h3>
                                <p className="mt-4 font-inter text-[0.98rem] leading-[1.85] text-[#BFC9E2]">
                                    You are involved where it matters most: validating requirements, reviewing important delivery
                                    outputs, and performing UAT before launch.
                                </p>
                            </article>

                            <article className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6 sm:p-7">
                                <p className="font-interbold text-[0.8rem] uppercase tracking-[0.18em] text-[#74D5F6] sm:text-[0.88rem] sm:tracking-[0.24em]">
                                    Internal review
                                </p>
                                <h3 className="mt-5 font-interbold text-[1.3rem] leading-tight text-white">
                                    We approve what affects delivery quality
                                </h3>
                                <p className="mt-4 font-inter text-[0.98rem] leading-[1.85] text-[#BFC9E2]">
                                    Our team validates documentation quality, technology choices, implementation output, test
                                    readiness, final fixes, and release readiness.
                                </p>
                            </article>
                        </div>

                        <div className="mt-10 rounded-[28px] border border-[#1F355F] bg-[linear-gradient(180deg,_rgba(8,20,48,0.96)_0%,_rgba(5,14,34,0.96)_100%)] p-6 sm:p-8">
                            <p className="font-interbold text-[0.78rem] uppercase tracking-[0.22em] text-[#74D5F6] sm:text-[0.82rem] sm:tracking-[0.3em]">
                                What this gives you
                            </p>
                            <p className="mt-4 font-inter text-[1rem] leading-[1.9] text-[#D5DDF0]">
                                Faster progress without blind automation. You benefit from AI-assisted execution, but the project
                                still moves through experienced human judgment before key decisions are finalized.
                            </p>
                        </div>
                    </div>
                </Wrapper>
            </section>

            <section className="bg-[linear-gradient(90deg,_#D7ECF5_0%,_#F3E8FF_100%)] py-14 text-[#061126] sm:py-16">
                <Wrapper both>
                    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.8fr)] lg:items-start">
                        <div>
                            <p className="font-interbold text-[0.78rem] uppercase tracking-[0.22em] text-[#4C5E7D] sm:text-[0.82rem] sm:tracking-[0.3em]">
                                The value of the process
                            </p>
                            <p className="mt-5 max-w-3xl font-interbold text-[1.45rem] leading-[1.45] text-[#061126] sm:text-[2rem]">
                                You are not only paying for code. You are paying for structured clarity, better coordination,
                                faster execution, and a more reliable path from idea to production.
                            </p>
                        </div>

                        <ul className="space-y-4">
                            {valueChecks.map((item) => (
                                <li key={item} className="flex gap-3 font-inter text-[1rem] leading-[1.75] text-[#20304D]">
                                    <span className="mt-[2px] inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[#061126] text-[0.8rem] text-white">
                                        ✓
                                    </span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Wrapper>
            </section>

            <section id="timeline" className="py-16 sm:py-20 lg:py-24">
                <Wrapper both>
                    <div className="mx-auto max-w-5xl">
                        <div className="space-y-6">
                            <p className={sectionLabelClass}>Typical 6-month roadmap</p>
                            <h2 className={sectionTitleClass}>How the work is usually phased</h2>
                            <div className="h-px w-full max-w-[160px] bg-[linear-gradient(90deg,_#74D5F6_0%,_rgba(255,255,255,0.12)_100%)]" />
                        </div>

                        <div className="mt-10 space-y-5">
                            {roadmapPhases.map((phase, index) => (
                                <article
                                    key={phase.phase}
                                    className="grid gap-5 rounded-[24px] border border-white/10 bg-[#07142F]/90 p-6 sm:p-7 lg:grid-cols-[150px_20px_minmax(0,1fr)] lg:items-start"
                                >
                                    <div className="font-interbold text-[1rem] text-[#D5DDF0]">{phase.months}</div>
                                    <div className="flex justify-center lg:pt-2">
                                        <span
                                            className={`inline-flex h-4 w-4 rounded-full ${
                                                index === 0
                                                    ? 'bg-[#74D5F6]'
                                                    : index === 1
                                                      ? 'bg-[#C559FF]'
                                                      : 'bg-white/40'
                                            }`}
                                        />
                                    </div>
                                    <div>
                                        <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 font-intermedium text-[0.8rem] uppercase tracking-[0.14em] text-[#8E9BC2] sm:text-[0.84rem] sm:tracking-[0.18em]">
                                            {phase.phase}
                                        </div>
                                        <ul className="mt-5 space-y-3">
                                            {phase.items.map((item) => (
                                                <li key={item} className="flex gap-3 font-inter text-[0.98rem] leading-[1.8] text-[#D5DDF0]">
                                                    <span className="mt-[10px] h-2 w-2 flex-none rounded-full bg-[#74D5F6]" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <p className="mt-5 font-interbold text-[0.96rem] text-[#74D5F6]">{phase.status}</p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </Wrapper>
            </section>

            <section className="border-t border-white/10 bg-[#061126] py-16 sm:py-20 lg:py-24">
                <Wrapper both>
                    <div className="mx-auto max-w-6xl">
                        <div className="max-w-4xl space-y-6">
                            <p className={sectionLabelClass}>What you receive</p>
                            <h2 className={sectionTitleClass}>The client-facing outputs of the AIDLC</h2>
                            <div className="h-px w-full max-w-[160px] bg-[linear-gradient(90deg,_#74D5F6_0%,_rgba(255,255,255,0.12)_100%)]" />
                        </div>

                        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                            {aidlcOutputs.map((item) => (
                                <article key={item.number} className="rounded-[24px] border border-white/10 bg-[#09152F] p-6">
                                    <p className="font-interbold text-[0.95rem] text-[#74D5F6]">{item.number}</p>
                                    <h3 className="mt-5 font-interbold text-[1.2rem] leading-tight text-white">{item.title}</h3>
                                    <p className="mt-4 font-inter text-[0.96rem] leading-[1.8] text-[#BFC9E2]">{item.description}</p>
                                </article>
                            ))}
                        </div>

                        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-[28px] border border-white/10 bg-white/[0.03] p-6 sm:flex-row sm:items-center sm:p-8">
                            <div>
                                <p className="font-interbold text-[1.18rem] text-white sm:text-[1.35rem]">Ready to walk through your product with AIDLC?</p>
                                <p className="mt-2 font-inter text-[0.98rem] text-[#BFC9E2]">
                                    We can help turn scattered product ideas into a structured delivery plan.
                                </p>
                            </div>
                            <Link
                                href="/contact"
                                className="inline-flex min-h-[52px] items-center justify-center rounded-[8px] bg-[linear-gradient(85.39deg,_#981CFA_3.03%,_#03CEDB_110.78%)] px-7 font-interbold text-[0.95rem] text-white transition-transform duration-200 hover:scale-[1.02]"
                            >
                                Contact Inosuft
                            </Link>
                        </div>
                    </div>
                </Wrapper>
            </section>
        </main>
    )
}

export default AidlcPage
