'use client'

import Link from 'next/link'
import type { MouseEvent } from 'react'
import Wrapper from '@/components/ui/Wrapper'
import { aidlcOutputs, benefitCards, journeyStages, roadmapPhases, statCards, valueChecks } from '@/_data/seed'
import Icon from '@/components/partials/icons/Icon'
import helper from '@/utils/helper.util'


const AIDLCPage = () => {
    const handleSectionLinkClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault()
        helper.scrollTo(id)
    }

    return (
        <main className="bg-[#01091E] text-white">
            <section className="xl:min-h-screen lg:min-h-[50vh] md:min-h-[60vh] min-h-screen flex items-center overflow-hidden pt-[7.5rem] sm:pt-[9rem]">
                <Wrapper both>
                    <div className=" pb-16 sm:pb-0 lg:pb-0">
                        <div className="">
                            <div className="space-y-7 flex flex-col items-center text-center">
                                <div className="space-y-5 flex flex-col items-center">
                                    <h1 className="max-w-2xl font-interbold text-[2.1rem] leading-[1.02] tracking-[-0.04em] text-white sm:text-[3.6rem] lg:text-[5.1rem]">
                                        How we deliver <span className="bg-[linear-gradient(90deg,_#74D5F6_0%,_#C559FF_100%)] bg-clip-text text-transparent">with AI-DLC</span>
                                    </h1>
                                    <p className="max-w-3xl font-inter text-[1rem] leading-[1.85] text-[#D5DDF0] sm:text-[1.15rem] sm:leading-[1.9]">
                                        AI-DLC is Inosuft&apos;s agentic product delivery process. It helps us move from raw ideas and
                                        business requirements to production-ready software faster and with more structure, while keeping
                                        human review and client approval at the points that matter most.
                                    </p>
                                </div>
                                <div className="flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap">
                                    <Link
                                        href="/contact"
                                        className="inline-flex min-h-[54px] w-full items-center justify-center rounded-[8px] bg-[linear-gradient(85.39deg,_#981CFA_3.03%,_#03CEDB_110.78%)] px-7 text-center font-interbold text-[0.95rem] text-white transition-transform duration-200 hover:scale-[1.02] sm:w-auto"
                                    >
                                        Discuss Your Product
                                    </Link>
                                    <Link
                                        href="#journey"
                                        onClick={(e) => handleSectionLinkClick(e, 'journey')}
                                        className="inline-flex min-h-[54px] w-full items-center justify-center rounded-[8px] border border-white/15 bg-white/5 px-7 text-center font-intermedium text-[0.95rem] text-white transition-colors duration-200 hover:bg-white/10 sm:w-auto"
                                    >
                                        See the Delivery Journey
                                    </Link>
                                </div>
                            </div>


                        </div>


                    </div>
                </Wrapper>
            </section>

            <section className='xl:min-h-[60vh] lg:min-h-[50vh] md:min-h-[50vh] min-h-[60vh] bg-[#061126] flex items-center justify-center '>

                <Wrapper both>

                    <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
                        {statCards.map((item) => (
                            <article key={item.label} className="rounded-[22px] bg-[#07142F]/80 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.22)]">
                                <p className="font-intermedium text-[0.78rem] uppercase tracking-[0.18em] text-[#8E9BC2] sm:text-[0.82rem] sm:tracking-[0.26em]">
                                    {item.label}
                                </p>
                                <p className="mt-4 font-interbold text-[1.7rem] text-white">{item.value}</p>
                                <p className="mt-3 font-inter text-[0.98rem] leading-[1.75] text-[#BFC9E2]">{item.note}</p>
                            </article>
                        ))}
                    </div>

                </Wrapper>

            </section>

            <section id="what" className="scroll-mt-28 py-16 sm:scroll-mt-32 sm:py-20 lg:py-24">
                <Wrapper both>
                    <div className="mx-auto max-w-5xl">
                        <div className="space-y-6">
                            <p className={'section-body'}>What AI-DLC means for you</p>
                            <h2 className={'section-title'}>A more structured, transparent way to turn your idea into software</h2>

                            <p className={'AI-DLC-desc'}>
                                Most software projects break down when business ideas are vague, technical interpretation is
                                inconsistent, and feedback arrives too late. Inosuft&apos;s AI-DLC solves that by making the journey
                                clearer from the beginning. We collect your requirements, turn them into usable product documents,
                                validate them with you, and then use specialized AI agents plus our design, engineering, and QA
                                teams to build in a faster and more controlled way.
                            </p>
                        </div>

                        <div className="mt-10 rounded-[28px] bg-[#030F31] p-6 sm:p-8">
                            <p className="font-interbold text-[0.78rem] uppercase tracking-[0.22em] text-[#C559FF] sm:text-[0.82rem] sm:tracking-[0.3em]">
                                Important
                            </p>
                            <p className="mt-4 font-inter text-[1rem] leading-[1.9] text-[#D5DDF0]">
                                AI-DLC does not mean &quot;AI builds everything alone.&quot; It means Inosuft uses AI to speed up
                                documentation, coordination, development support, testing, and feedback resolution, while our human
                                team stays responsible for product thinking, engineering quality, and release decisions.
                            </p>
                        </div>

                        <div className="mt-10 grid gap-5 lg:grid-cols-3">
                            {benefitCards.map((item) => (
                                <article key={item.number} className="rounded-[24px] bg-[#030F31] p-6 sm:p-7">
                                    <p className="font-interbold text-[0.95rem] text-[#74D5F6]">{item.number}</p>
                                    <h3 className="mt-5 font-interbold text-[1.28rem] leading-tight text-white">{item.title}</h3>
                                    <p className="mt-4 font-inter text-[0.98rem] leading-[1.85] text-[#BFC9E2]">{item.description}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </Wrapper>
            </section>

            <section id="journey" className="scroll-mt-28 bg-[#061126] py-16 sm:scroll-mt-32 sm:py-20 lg:py-24">
                <Wrapper both>
                    <div className="mx-auto max-w-5xl">
                        <div className="max-w-4xl space-y-6">
                            <p className={'section-body'}>Your journey</p>
                            <h2 className={'section-title'}>What happens from your first requirement to your production launch</h2>
                        </div>

                        <div className="mt-10 space-y-4">
                            {journeyStages.map((stage) => (
                                <article
                                    key={stage.number}
                                    className="grid gap-5 rounded-[24px] animated-border bg-white/5 p-5 sm:p-6 lg:grid-cols-[72px_minmax(0,1fr)_160px] lg:items-start"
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
                                        <span className="inline-flex max-w-full break-words rounded-full bg-[#030F31] px-4 py-2 text-center font-intermedium text-[0.82rem] text-[#D5DDF0] sm:text-[0.85rem]">
                                            {stage.tag}
                                        </span>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </Wrapper>
            </section>

            <section id="reviews" className="scroll-mt-28 py-16 sm:scroll-mt-32 sm:py-20 lg:py-24">
                <Wrapper both>
                    <div className="mx-auto max-w-5xl">
                        <div className="space-y-6">
                            <p className={'section-body'}>Why the review gates matter</p>
                            <h2 className={'section-title'}>Every stage is checked, so speed does not come at the cost of control</h2>
                            {/*  */}
                            <p className={'AI-DLC-desc'}>
                                One of the biggest risks in Agentic delivery is assuming generated output is automatically
                                correct. We do not work that way. Inosuft uses approval checkpoints so that every important stage is
                                verified before the project moves forward.
                            </p>
                        </div>

                        <div className="mt-10 grid gap-5 md:grid-cols-2">
                            <article className="rounded-[24px] bg-[#030F31] p-6 sm:p-7">
                                <p className="font-intersemibold text-[0.8rem] uppercase tracking-[0.18em] text-[#C559FF] sm:text-[0.75rem] sm:tracking-[0.24em]">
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

                            <article className="rounded-[24px] bg-[#030F31] p-6 sm:p-7">
                                <p className="font-intersemibold text-[0.8rem] uppercase tracking-[0.18em] text-[#74D5F6] sm:text-[0.75rem] sm:tracking-[0.24em]">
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

                        <div className="mt-10 rounded-[28px] bg-[#030F31] p-6 sm:p-8">
                            <p className="font-intersemibold text-[0.78rem] uppercase tracking-[0.22em] text-[#74D5F6] sm:text-[0.82rem] sm:tracking-[0.3em]">
                                What this gives you
                            </p>
                            <p className="mt-4 font-inter text-[1rem] leading-[1.9] text-[#D5DDF0]">
                                Faster progress without blind automation. You benefit from Agentic execution, but the project
                                still moves through experienced human judgment before key decisions are finalized.
                            </p>
                        </div>
                    </div>
                </Wrapper>
            </section>

            <section className="bg-[#061126] py-14 text-[#061126] sm:py-16">
                <Wrapper both>
                    <div className="grid gap-10 lg:grid-cols-[45%_43%] items-center justify-between">
                        <div>
                            <p className="font-interbold text-[0.78rem] uppercase tracking-[0.22em] text-white sm:text-[0.82rem] sm:tracking-[0.3em]">
                                The value of the process
                            </p>
                            <p className="mt-5 max-w-3xl font-interbold text-[1.45rem] leading-[1.45] text-white sm:text-[2rem]">
                                You are not only paying for code. You are paying for structured clarity, better coordination,
                                faster execution, and a more reliable path from idea to production.
                            </p>
                        </div>

                        <ul className="space-y-4">
                            {valueChecks.map((item) => (
                                <li key={item} className="flex gap-3 text-white">

                                    <div className={`flex items-center justify-center h-[1.58rem] w-[1.58rem] rounded-sm bg-[linear-gradient(85.39deg,_#981CFA_3.03%,_#03CEDB_110.78%)] mb-4`}>
                                        <Icon type="feather" name="check" size={13} />
                                    </div>
                                    <span className='font-inter text-[1rem]'>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Wrapper>
            </section>

            <section id="timeline" className="scroll-mt-28 py-16 sm:scroll-mt-32 sm:py-20 lg:py-24">
                <Wrapper both>
                    <div className="mx-auto max-w-5xl">
                        <div className="space-y-6">
                            <p className={'section-body'}>Typical 6-month roadmap</p>
                            <h2 className={'section-title'}>How the work is usually phased</h2>

                        </div>

                        <div className="mt-10 space-y-5">
                            {roadmapPhases.map((phase, index) => (
                                <article
                                    key={phase.phase}
                                    className="grid gap-5 rounded-[24px] bg-[#07142F]/90 p-6 sm:p-7 lg:grid-cols-[150px_20px_minmax(0,1fr)] lg:items-start"
                                >
                                    <div className="font-interbold text-[1rem] text-[#D5DDF0]">{phase.weeks}</div>
                                    <div className="flex justify-center lg:pt-2">
                                        <span
                                            className={`inline-flex h-4 w-4 rounded-full ${index === 0
                                                ? 'bg-[#74D5F6]'
                                                : index === 1
                                                    ? 'bg-[#C559FF]'
                                                    : 'bg-white/40'
                                                }`}
                                        />
                                    </div>
                                    <div>
                                        <div className="inline-flex rounded-full bg-white/5 px-4 py-2 font-intermedium text-[0.8rem] uppercase tracking-[0.14em] text-[#8E9BC2] sm:text-[0.84rem] sm:tracking-[0.18em]">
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

            <section className="bg-[#061126] py-16 sm:py-20 lg:py-24">
                <Wrapper both>
                    <div className="max-w-xl space-y-6">
                        <p className={'section-body'}>What you receive</p>
                        <h2 className={'section-title'}>The client-facing outputs of the AI-DLC</h2>

                    </div>

                    <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                        {aidlcOutputs.map((item) => (
                            <article key={item.number} className="rounded-[24px] bg-[#09152F] p-6">
                                <p className="font-interbold text-[0.95rem] text-[#74D5F6]">{item.number}</p>
                                <h3 className="mt-5 font-interbold text-[1.2rem] leading-tight text-white">{item.title}</h3>
                                <p className="mt-4 font-inter text-[0.96rem] leading-[1.8] text-[#BFC9E2]">{item.description}</p>
                            </article>
                        ))}
                    </div>

                    <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-[28px] bg-white/[0.03] p-6 sm:flex-row sm:items-center sm:p-8">
                        <div>
                            <p className="font-interbold text-[1.18rem] text-white sm:text-[1.35rem]">Ready to walk through your product with AI-DLC?</p>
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
                </Wrapper>
            </section>
        </main>
    )
}

export default AIDLCPage
