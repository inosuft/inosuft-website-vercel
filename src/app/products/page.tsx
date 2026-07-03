'use client'

import { BUILDING_STARTUP, approaches, successStories } from '@/_data/seed'
import TitleText from '@/components/Animations/TitleText'
import Button from '@/components/partials/buttons/Button'
import Icon from '@/components/partials/icons/Icon'
import Divider from '@/components/ui/Divider'
import ImageTextDesc from '@/components/ui/ImageTextDesc'
import Wrapper from '@/components/ui/Wrapper'
import SuccessCard from '../SuccessCard'
import Link from 'next/link'
import React from 'react'
import useGoTo from '@/hooks/useGoTo'
import Tilt3D from '@/components/ui/Tilt3D'
import SectionShell from '@/components/ui/SectionShell'
import Badge from '@/components/partials/Badge/Badge'

const productStats = [
    { value: '10+', label: 'Years building software products' },
    { value: 'AI + Human', label: 'Delivery model for speed and accountability' },
    { value: 'End-to-end', label: 'From product definition to launch support' },
]

export default function ProductsPage() {
    const { goTo } = useGoTo()

    return (
        <div className="bg-[#01091E]">

            <div className="bg-[#01091E] md:pb-[5rem]">

                <Wrapper both>
                    <div className="pb-[5rem] pt-[10rem]">
                        <div className='mx-auto w-full max-w-3xl space-y-[1.5rem] text-center'>
                            <TitleText text='From Idea to Impact: Products Built by Inosuft' size='text-[1.7rem] sm:text-[3rem] lg:text-[3.75rem]' fontWeight='interbold' className='leading-tight' />
                            <p className='mx-auto w-full max-w-3xl font-inter text-[1rem] text-white/90 sm:text-[1.1rem] lg:text-[1.25rem]'>We’re a strategic technology company crafting & innovating valuable digital solutions to help businesses grow.</p>
                            <Divider show={false} padding={{ enable: true, top: 'md:pt-[0.7rem]', bottom: 'md:pb-[0.7rem]' }} />
                            <div>
                                <Button
                                    type="primary"
                                    semantic="blue"
                                    size="lg"
                                    block={false}
                                    loading={false}
                                    className="form-button min-w-[180px]"
                                    text={{
                                        label: `Let's Talk`,
                                        size: 14,
                                        weight: 'bold'
                                    }}
                                    url="/contact"
                                    onClick={(e) => { }}
                                />
                            </div>
                        </div>
                    </div>

                </Wrapper>

            </div>

            <div className="bg-[url('/images/assets/products-featured-bg.webp')] bg-cover bg-center bg-no-repeat py-[5rem] sm:py-[6rem]">

                <SectionShell className="md:pb-[5rem]">

                    <div className='flex flex-col items-center max-w-2xl mx-auto space-y-[1.5rem] text-center md:pb-[5rem] pb-[2rem]'>
                        <Badge label="FEATURED PRODUCTS" type="brown" className="mb-4 w-fit" font={{ size: 16, weight: 'bold' }} />
                        <TitleText text="Purpose-Led Products, Built, Designed, and Owned by Us" fontWeight='interbold' className={'md:text-[2.7rem] leading-tight text-center'} />
                    </div>

                    <div className="mt-[22px] grid lg:grid-cols-2 gap-16 justify-between items-start">

                        <Tilt3D maxTilt={7} className='xl:order-1 lg:order-1 md:order-1 order-1'>
                            <div className="md:h-[538px] h-[300px] md:w-full bg-[url('/images/assets/product-img.webp')] bg-cover bg-center bg-no-repeat rounded-[1.25rem] overflow-hidden"></div>
                        </Tilt3D>

                        <div className='md:w-11/12 xl:order-2 order-1'>
                            <h2 className={`font-intersemibold text-[28px] text-white tracking-[-0.5px] mb-4`}>Dauora by Inosuft</h2>
                            <div className="space-y-4">
                                <p className={`font-inter base text-white/80 leading-relaxed`}>
                                    Built by Inosuft Technologies, Dauora is an AI-native legal intelligence platform that makes complex legal information easier to understand.
                                </p>
                                <p className={`font-inter base text-white/80 leading-relaxed`}>
                                    Users can ask questions in plain language and receive clear, source-grounded answers shaped by the relevant country, jurisdiction, and legal topic. From human rights, startup law, banking, employment, tax, and data protection to local regulations and community-level rules, Dauora helps people understand the law that applies to them.
                                </p>
                                <p className={`font-inter base text-white/80 leading-relaxed`}>
                                    The platform combines conversational AI, verified legal documents, legal-term explanations, lawyer-reviewed insights, and jurisdiction-aware research in one accessible experience.
                                </p>
                                <p className={`font-inter base text-white/80 leading-relaxed`}>
                                    Beginning with Nigeria and designed to expand across Africa, Dauora gives individuals, founders, businesses, lawyers, and institutions a clearer way to explore rights, obligations, risks, and legal next steps.
                                </p>
                                <p className={`font-inter base text-white/80 leading-relaxed`}>
                                    It is not a replacement for a lawyer. It is a smarter starting point for understanding the law.
                                </p>
                                <p className={`font-interbold base text-white/80 leading-relaxed`}>
                                    Ask the law. Understand the answer. Know where you stand.
                                </p>
                            </div>
                        </div>

                        <div className='xl:order-3 lg:order-3 md:order-4 order-4'>
                            <h2 className={`font-intersemibold text-[28px] text-white tracking-[-0.5px] mb-4`}>ChezzAI — Where Chess Meets Intelligence</h2>
                            <div className="space-y-4">
                                <p className={`font-inter base text-white/80 leading-relaxed`}>
                                    ChezzAI is an AI-native mobile chess platform built by Inosuft Technologies for players who want more than wins, losses, and ratings.
                                </p>
                                <p className={`font-inter base text-white/80 leading-relaxed`}>
                                    It combines competitive 2D chess, live tournaments, player interaction, and AI-powered insight in one mobile experience. Players can challenge the computer, compete against other players, join tournaments, host events, chat with opponents, and follow live bracket progress as matches unfold.
                                    At the heart of ChezzAI is one powerful idea: every move says something.
                                </p>
                                <p className={`font-inter base text-white/80 leading-relaxed`}>
                                    As players compete, ChezzAI records move patterns, game history, tournament results, tactical choices, time-pressure decisions, wins, losses, and strategic habits. Its AI layer turns that gameplay data into meaningful insight, helping players understand whether they are aggressive, patient, tactical, defensive, creative, resilient, risk-driven, or highly strategic.
                                </p>
                                <p className={`font-inter base text-white/80 leading-relaxed`}>
                                    ChezzAI also makes chess more social. Players can discover others with similar thinking patterns, review game moments, connect through chat, and compete in structured tournaments.
                                    With live brackets, paid and free tournaments, Paystack and Stripe payments, and AI-driven gameplay intelligence, ChezzAI is built for a new generation of competitive chess players.
                                </p>
                                <p className={`font-inter base text-white/80 leading-relaxed`}>
                                    ChezzAI is not just about playing chess. It is about understanding how you think, compete, and grow with every move.
                                </p>
                            </div>
                        </div>

                        <Tilt3D maxTilt={7} className='xl:order-3 lg:order-4 md:order-3 order-3'>
                            <div className="md:h-[538px] h-[300px] md:w-full bg-[url('/images/assets/product-img.webp')] bg-cover bg-center bg-no-repeat rounded-[1.25rem] overflow-hidden"></div>
                        </Tilt3D>

                        <Tilt3D maxTilt={7} className='md:order-5 order-5'>
                            <div className="md:h-[538px] h-[300px] md:w-full bg-[url('/images/assets/product-img.webp')] bg-cover bg-center bg-no-repeat rounded-[1.25rem] overflow-hidden"></div>
                        </Tilt3D>

                        <div className='md:w-11/12 md:order-6 order-6'>
                            <h2 className={`font-intersemibold text-[28px] text-white tracking-[-0.5px] mb-4`}>Autonomous Space Operations & Intelligence System (ASOIS)</h2>
                            <div className="space-y-4">
                                <p className={`font-inter base text-white/80 leading-relaxed`}>
                                    ASOIS, built by Inosuft Technologies, is an AI-native mission control and space intelligence platform designed to change that. It gives satellite operators, universities, aerospace startups, telecoms, and government agencies a smarter way to manage orbital assets without relying on disconnected tools, manual telemetry parsers, complex orbital calculations, or expensive proprietary mission-control systems.
                                </p>
                                <p className={`font-inter base text-white/80 leading-relaxed`}>
                                    With ASOIS, raw satellite telemetry is transformed into structured operational intelligence. Teams can monitor battery health, thermal conditions, solar generation, onboard systems, attitude control, payload performance, and other mission-critical signals from one real-time workspace.
                                </p>
                                <p className={`font-inter base text-white/80 leading-relaxed`}>
                                    The platform combines live orbit tracking, ground station pass prediction, antenna pointing guidance, Doppler estimation, link-budget insights, anomaly detection, and collaborative mission dashboards into a unified environment.
                                </p>
                                <p className={`font-inter base text-white/80 leading-relaxed`}>
                                    Its AI-powered Mission Control Terminal allows operators to ask practical questions in plain language.
                                    “When is the next pass over our ground station?”“Did battery voltage fall below safe levels?”“Which subsystem recorded the most anomalies this week?”
                                </p>
                                <p className={`font-inter base text-white/80 leading-relaxed`}>
                                    ASOIS turns those questions into real operational answers, combining satellite data, orbital mechanics, telemetry history, and intelligent analysis.
                                </p>
                                <p className={`font-inter base text-white/80 leading-relaxed`}>
                                    Built for secure collaboration, ASOIS also enables organizations to create isolated workspaces, invite mission teams, assign custom roles, control permissions, and manage access across satellites, telemetry streams, ground stations, and operational workflows.
                                </p>
                                <p className={`font-inter base text-white/80 leading-relaxed`}>
                                    From raw space data to mission clarity, ASOIS gives teams the confidence to understand, monitor, and operate what is happening beyond Earth.
                                </p>
                            </div>
                        </div>

                    </div>

                </SectionShell>

            </div>

            <section className="bg-[url('/images/assets/what-we-do-bg.webp')] bg-cover bg-center bg-no-repeat py-[5rem] sm:py-[6rem]">
                <Wrapper both>
                    <div className="">
                        <div className="space-y-5 max-w-4xl">
                            <p className="font-intermedium text-lg capitalize tracking-[0.16em] text-[#66719A]">Introducing Our Product</p>
                            <TitleText
                                text="We Partner With Brands and Businesses to Build What Matters"
                                fontWeight="interbold"
                                size="text-[1.65rem] leading-tight sm:text-[2.2rem] lg:text-[3rem]"
                                className="text-white"
                            />
                            <p className="max-w-2xl font-inter text-[1rem] leading-8 text-white/75">
                                Our teams of engineers, designers, and product specialists help organizations turn ideas into scalable digital products through expert ideation, strategy, and execution.                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-[1.5rem] md:grid-cols-3 md:gap-x-[2rem] md:gap-y-[2rem] lg:gap-x-[4rem] lg:gap-y-[3rem] pt-18">
                            {approaches.slice(0, 3).map((item, index) => (
                                <ImageTextDesc
                                    key={`${item.title}-${index}`}
                                    title={item.title}
                                    desc={item.desc}
                                    imageBg={{ color: 'bg-[#222D55]/80' }}
                                    image={{ src: item.icon, alt: item.title }}
                                />
                            ))}
                        </div>
                    </div>
                </Wrapper>
            </section>

            {/* Our Team */}
            <section className="bg-[#0A0E22] pb-[3rem] pt-[1rem] sm:pb-[6rem] sm:pt-[3rem] bg-[url('/images/assets/our-team-bg.webp')] bg-cover bg-center bg-no-repeat">

                <Wrapper both>

                    <div className="flex flex-col gap-y-[3.5rem]">

                        <div className='flex flex-col items-center max-w-xl mx-auto space-y-[1.5rem] text-center md:pb-[5rem] pb-[2rem]'>
                            <Badge label="OUR TEAMS" type="brown" className="mb-4 w-fit" font={{ size: 16, weight: 'bold' }} />
                            <TitleText text="A Dedicated Team Of Professionals" fontWeight='interbold' className={'md:text-[2.7rem] leading-tight text-center'} />
                        </div>

                        <div className="full-service grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4">

                            <div className="relative flex flex-col items-center justify-center gap-3 px-4 xl:pe-[2rem] xl:after:absolute xl:after:-right-5 xl:after:top-1/2 xl:after:h-64 xl:after:w-px xl:after:-translate-y-1/2 xl:after:border xl:after:border-dashed xl:after:border-[#1E3982] xl:last:after:hidden">
                                <div className={`flex items-center justify-center h-[2.18rem] w-[2.18rem] rounded-md bg-[linear-gradient(85.39deg,_#981CFA_3.03%,_#03CEDB_110.78%)] mb-4`}>
                                    <Icon type="feather" name="check" size={15} />
                                </div>
                                <TitleText
                                    text="Results driven"
                                    fontWeight="interbold" size='text-[1.25rem]'
                                />

                                <p className="text-center font-interlight sm:text-[15px] md:text-base text-color-white max-w-[310px] w-full mx-auto">We don't just build; we deliver measurable impact. Every design and line of code aligns with your strategic objectives, driving tangible growth and success. </p>

                            </div>

                            <div className="relative flex flex-col items-center justify-center gap-3 px-4 xl:px-[2rem] xl:after:absolute xl:after:-right-5 xl:after:top-1/2 xl:after:h-64 xl:after:w-px xl:after:-translate-y-1/2 xl:after:border xl:after:border-dashed xl:after:border-[#1E3982] xl:last:after:hidden">
                                <div className={`flex items-center justify-center h-[2.18rem] w-[2.18rem] rounded-md bg-[linear-gradient(85.39deg,_#981CFA_3.03%,_#03CEDB_110.78%)] mb-4`}>
                                    <Icon type="feather" name="check" size={15} />
                                </div>
                                <TitleText
                                    text="Experienced Talent"
                                    fontWeight="interbold" size='text-[1.25rem]'
                                />

                                <p className="text-center font-interlight sm:text-[15px] md:text-base text-color-white max-w-[310px] w-full mx-auto">Our in-house team combines 10+ years of battle-tested UX/UI architects, software engineers, and a strategic consulting arm.</p>

                            </div>

                            <div className="relative flex flex-col items-center justify-center gap-3 px-4 xl:px-[2rem] xl:after:absolute xl:after:-right-5 xl:after:top-1/2 xl:after:h-64 xl:after:w-px xl:after:-translate-y-1/2 xl:after:border xl:after:border-dashed xl:after:border-[#1E3982] xl:last:after:hidden">
                                <div className={`flex items-center justify-center h-[2.18rem] w-[2.18rem] rounded-md bg-[linear-gradient(85.39deg,_#981CFA_3.03%,_#03CEDB_110.78%)] mb-4`}>
                                    <Icon type="feather" name="check" size={15} />
                                </div>
                                <TitleText
                                    text="Quality Assurance"
                                    fontWeight="interbold" size='text-[1.25rem]'
                                />

                                <p className="text-center font-interlight sm:text-[15px] md:text-base text-color-white max-w-[310px] w-full mx-auto">We take nothing for granted. Pixel-perfect execution is our standard. Rigorous testing and adherence to the highest industry benchmarks. </p>

                            </div>

                            <div className="relative flex flex-col items-center justify-center gap-3 px-4 xl:px-[2rem] xl:after:absolute xl:after:right-0 xl:after:top-1/2 xl:after:h-64 xl:after:w-px xl:after:-translate-y-1/2 xl:after:border xl:after:border-dashed xl:after:border-[#1E3982] xl:last:after:hidden">
                                <div className={`flex items-center justify-center h-[2.18rem] w-[2.18rem] rounded-md bg-[linear-gradient(85.39deg,_#981CFA_3.03%,_#03CEDB_110.78%)] mb-4`}>
                                    <Icon type="feather" name="check" size={15} />
                                </div>
                                <TitleText
                                    text="Post-Launch Support "
                                    fontWeight="interbold" size='text-[1.25rem]'
                                />

                                <p className="text-center font-interlight sm:text-[15px] md:text-base text-color-white max-w-[310px] w-full mx-auto">Our partnership extends beyond launch. We provide comprehensive, responsive, comprehensive aftercare, ensuring the continuity of your product. </p>

                            </div>

                        </div>

                    </div>

                </Wrapper>

            </section>

            {/* Let's build */}

            <section className='section xl:min-h-[520px] bg-center bg-cover bg-no-repeat px-5 md:py-16 py-8  min-h-[292px]' style={{ backgroundImage: `url("../../../images/assets/bg@work.webp")` }}>

                <div className='flex h-full flex-col items-center justify-center space-y-[2rem] sm:space-y-[3.5rem]'>

                    <div className=''>
                        <div className='mx-auto w-full max-w-[600px] space-y-[1.5rem] text-center sm:space-y-[2.5rem]'>
                            <h2 className='font-interxbold text-2xl leading-tight text-color-white sm:text-[2.5rem] lg:text-[3.125rem]'>Let’s help build your next product or solution</h2>
                            <p className='font-inter text-base text-color-white sm:text-lg'>With our expertise and competence, we’re confident that, working with us, your next product / solution will see the light of day.</p>
                        </div>
                    </div>

                    <div className='flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-x-[2.5rem]'>

                        <Button
                            type="primary"
                            semantic="blue"
                            size="lg"
                            block={false}
                            loading={false}
                            className="form-button min-w-[210px] text-white mx-auto"
                            text={{
                                label: `Contact Us`,
                                size: 14,
                                weight: 'bold'
                            }}
                            url=""
                            onClick={(e) => { goTo('/contact') }}
                        />
                        <div className="flex justify-center items-center gap-5 w-full">
                            <Link href="/projects" className='relative text-[#9EA6ED] text-[1.09rem]'>
                                <span className='font-interbold text-[1.09rem] font-interxbold '>More Works</span>
                                <Icon type='polio' name='fast-arrow-right' size={22} className="absolute top-1 ml-2" />
                            </Link>

                        </div>

                    </div>

                </div>

            </section>

        </div>
    )
}
