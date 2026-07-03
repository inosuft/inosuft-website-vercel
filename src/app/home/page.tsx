'use client'
import React, { Fragment, useState } from "react"
import { approaches, BUILDING_STARTUP, projectAvatars, projects, successStories } from "@/_data/seed";
import HeadingReveal from "@/components/Animations/HeadingReveal";
import Reveal from "@/components/Animations/Reveal";
import TitleText from "@/components/Animations/TitleText";
import GetStartedModal from "@/components/app/GetStartedModal";
import Button from "@/components/partials/buttons/Button";
import Icon from "@/components/partials/icons/Icon";
import Divider from "@/components/ui/Divider";
import Hero from "@/components/ui/Hero";
import ImageTextDesc from "@/components/ui/ImageTextDesc";
import ServiceCard from "@/components/ui/ServiceCard";
import Wrapper from "@/components/ui/Wrapper";
import ProjectItem from "../projects/ProjectItem";
import Whatwedo from "../Whatwedo";
import Testimonials from "../Testimonials";
import SuccessCard from "../SuccessCard";
import Link from "next/link";
import Faqs from "./Faqs";
import MarqueLogos from "@/components/app/MarqueLogos";
import useGoTo from "@/hooks/useGoTo";
import Tilt3D from "@/components/ui/Tilt3D";
import UserAvatar from "@/components/ui/UserAvatar";
import Badge from "@/components/partials/Badge/Badge";

const NodeStreamsPage = ({ }) => {

    const { goTo } = useGoTo()
    const [show, setShow] = useState<boolean>(false);

    const toggleShow = (e: any) => {
        if (e) { e.preventDefault() }
        setShow(!show)
    }

    return (
        <>

            {/* Banner / Services */}
            <Wrapper>

                <Hero className="relative center overflow-hidden py-0 pt-28 sm:pt-32 lg:pt-38 bg-center bg-cover bg-no-repeat" bg={{ image: '../../../images/assets/home-banner.webp' }}>

                    <div className="relative z-[1] flex flex-col items-center justify-center overflow-hidden">

                        <div className="mt-[1rem] min-h-[60vh] w-full space-y-[0.5rem] py-8 sm:py-12">

                            <HeadingReveal text="Innovation, Intelligence &" className="mx-auto w-full max-w-[850px] text-center font-interbold text-[1.7rem] leading-none tracking-tighter text-white sm:text-[2.7rem] md:text-[3.4rem] lg:text-[4.6rem]"></HeadingReveal>
                            <HeadingReveal text="Digital Experiences" className="mx-auto w-full max-w-[750px] text-center font-interbold text-[1.7rem] leading-none tracking-tighter text-white sm:text-[2.7rem] md:text-[3.4rem] lg:text-[4.6rem]"></HeadingReveal>

                            <Reveal delay={0.8} id="subcap" className="mx-auto my-8 w-full max-w-3xl px-2 sm:my-10">
                                <p className="text-center font-inter sm:text-[15px] md:text-[1.1rem] text-color-white max-w-[710px] w-full mx-auto">We are a strategic technology partner delivering human-guided AI and scalable solutions that help businesses grow with confidence.</p>
                            </Reveal>

                            <Reveal delay={1} className="text-center mb-12">

                                <Button
                                    type="primary"
                                    semantic="blue"
                                    size="lg"
                                    block={false}
                                    loading={false}
                                    className="form-button md:min-w-[180px] min-w-[270px] text-white"
                                    text={{
                                        label: `Reach Out`,
                                        size: 14,
                                        weight: 'bold'
                                    }}
                                    onClick={(e) => { goTo('/contact') }}
                                />

                            </Reveal>

                            <Divider show={false} padding={{ enable: true, top: 'pt-[1rem]', bottom: 'pb-[1rem]' }} />

                            <div className="mb-12 grid grid-cols-1 gap-6 text-center md:grid-cols-1 xl:grid-cols-3 xl:gap-x-[2rem]">

                                <ServiceCard title="Design" description="Human-centered. Business-aware. Intelligence-enabled." image="../.../../images/assets/bg@design.webp" isRelative />
                                <ServiceCard title="Software" description="Built to scale. Intelligence built in." image="../../../images/assets/bg@software.webp" />
                                <ServiceCard title="Consulting" description="From business vision to scalable execution." image="../.../../images/assets/img@consulting.webp" isConsulting />

                            </div>

                        </div>

                    </div>

                </Hero>

            </Wrapper>

            {/* Analytics */}
            <section className="flex xl:min-h-[80vh] lg:min-h-[60vh] flex-col items-center justify-center gap-12 bg-center bg-cover bg-no-repeat py-16 sm:gap-16" style={{ backgroundImage: `url("../../../images/assets/logos-bg.webp")` }}>

                <Wrapper both>

                    <div className="w-full">

                        <div className="mb-12 w-full max-w-4xl">

                            <TitleText
                                text="Inosuft is a full-service digital powerhouse, building scalable infrastructures for tomorrow leaders"
                                fontWeight="interbold" size='text-[1.3rem] sm:text-[2rem] lg:text-[2.2rem] md:text-left text-center'
                            />

                        </div>

                        <div className="full-service grid grid-cols-1 gap-8 text-center sm:grid-cols-2 xl:grid-cols-4 xl:text-left">

                            <div className="relative pe-12 xl:pe-[3rem] xl:after:absolute xl:after:right-0 xl:after:top-1/2 xl:after:h-12 xl:after:w-px xl:after:-translate-y-1/2 xl:after:bg-white/50 xl:last:after:hidden">
                                <TitleText
                                    text="98%"
                                    fontWeight="interbold" size='text-[2.2rem]'
                                />
                                <p className="font-inter sm:text-[15px] md:text-[1.1rem] text-color-white max-w-[710px] w-full mx-auto">Customer satisfaction rate </p>

                            </div>

                            <div className="relative px-4 xl:pe-[3rem] xl:after:absolute xl:after:right-0 xl:after:top-1/2 xl:after:h-12 xl:after:w-px xl:after:-translate-y-1/2 xl:after:bg-white/50 xl:last:after:hidden">
                                <TitleText
                                    text="98%"
                                    fontWeight="interbold" size='text-[2.2rem]'
                                />
                                <p className="font-inter sm:text-[15px] md:text-[1.1rem] text-color-white max-w-[710px] w-full mx-auto">Redesign conversion </p>

                            </div>

                            <div className="relative px-4 xl:pe-[3rem] xl:after:absolute xl:after:right-0 xl:after:top-1/2 xl:after:h-12 xl:after:w-px xl:after:-translate-y-1/2 xl:after:bg-white/50 xl:last:after:hidden">
                                <TitleText
                                    text="98%"
                                    fontWeight="interbold" size='text-[2.2rem]'
                                />
                                <p className="font-inter sm:text-[15px] md:text-[1.1rem] text-color-white max-w-[710px] w-full mx-auto">Business experience</p>

                            </div>

                            <div className="relative px-4 xl:pe-[3rem] xl:after:absolute xl:after:right-0 xl:after:top-1/2 xl:after:h-12 xl:after:w-px xl:after:-translate-y-1/2 xl:after:bg-white/50 xl:last:after:hidden">
                                <TitleText
                                    text="98%"
                                    fontWeight="interbold" size='text-[2.2rem]'
                                />
                                <p className="font-inter sm:text-[15px] md:text-[1.1rem] text-color-white max-w-[710px] w-full mx-auto">Execution rate</p>

                            </div>

                        </div>
                    </div>

                </Wrapper>

                <MarqueLogos />

            </section>

            {/* Processes */}
            <section className="w-full bg-[#0A0E22] pb-[6rem] pt-[5rem] sm:pb-[8rem] sm:pt-[6rem] lg:pb-[10rem]">

                <Wrapper both>

                    <div className="mb-12 w-full max-w-4xl">

                        <TitleText
                            text="Building a startup is hard, but finding the right partner shouldn't be"
                            fontWeight="interbold" size='text-[1.3rem] sm:text-[1.8rem] lg:text-[2rem]'
                        />

                    </div>

                    <Divider show={false} padding={{ enable: true, top: 'md:pt-[1rem]', bottom: 'md:pb-[1rem]' }} />

                    <div className="flex flex-col gap-8  sm:gap-10 lg:gap-14">
                        {BUILDING_STARTUP.map((item, index) => (
                            <div key={`${item.title}-${index}`} >
                                <div className="w-full flex items-center">
                                    <div className="flex h-auto w-full flex-col items-start justify-between gap-8 rounded-[24px] bg-cover bg-center bg-no-repeat p-6 sm:p-8 lg:h-[494px] lg:flex-row lg:items-center lg:gap-12 lg:p-11" style={{ backgroundImage: `url('${item.bg}')` }}>
                                        <div className="flex flex-col gap-5 max-w-[520px]">
                                            <h3 className="font-interbold text-[1.3rem] md:text-[2.2rem] text-white leading-tight">{item.title}</h3>
                                            <p className="font-inter text-base md:text-lg text-white/70"> {item.description} </p>
                                            <div>
                                                <Button
                                                    type="primary"
                                                    semantic="blue"
                                                    size="lg"
                                                    block={false}
                                                    loading={false}
                                                    className="form-button md:min-w-[180px] min-w-full"
                                                    text={{
                                                        label: `Reach Out`,
                                                        size: 14,
                                                        weight: 'bold'
                                                    }}
                                                    onClick={(e) => { goTo('/contact') }}
                                                />
                                            </div>
                                        </div>

                                        <div
                                            className="flex h-[280px] w-full items-center justify-center rounded-[10px] bg-cover bg-center bg-no-repeat sm:h-[340px] lg:h-[425px]"
                                            style={{ backgroundImage: `url('${item.img}')` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </Wrapper>

            </section>

            {/* Our Approach */}
            <section className="flex xl:min-h-[90vh] items-center bg-center bg-cover bg-no-repeat" style={{ backgroundImage: `url("../../../images/assets/bg@approach.webp")` }}>

                <Wrapper both>

                    <div className="grid grid-cols-1 gap-8 pb-[3rem] pt-[5rem] lg:grid-cols-3 lg:pt-[7rem] lg:pb-[7rem]">

                        <div className="hidden lg:block"></div>
                        <div className="flex flex-col gap-y-[2rem] lg:col-span-2 lg:gap-y-[3rem]">

                            <div className="space-y-[1rem]">

                                <TitleText
                                    text="Here’s what we offer when you work with us"
                                    fontWeight="interxbold" size='text-[1.3rem] sm:text-[2.6rem] lg:text-[3.1rem]'
                                    className="w-full max-w-3xl"
                                />

                            </div>

                            <div className="grid grid-cols-1 gap-[1.5rem] md:grid-cols-2 md:gap-x-[2rem] md:gap-y-[2rem] lg:gap-x-[4rem] lg:gap-y-[3rem]">

                                {
                                    approaches.map((item, index) => (

                                        <ImageTextDesc
                                            key={index + item.title}
                                            title={item.title}
                                            desc={item.desc}
                                            imageBg={{ color: 'bg-[#222D55]/80' }}
                                            image={{ src: item.icon, alt: item.icon }}
                                        />

                                    ))
                                }

                            </div>

                        </div>

                    </div>

                </Wrapper>

            </section>

            {/* Projects */}
            <section className="w-full bg-[#0A0E22] md:py-10 py-8">

                <Wrapper both>

                    <Divider show={false} padding={{ enable: true, top: 'md:pt-[1rem] pt-[1rem]', bottom: 'md:pb-[3rem] pb-[1rem]' }} />

                    <div className="mb-12 ">

                        <TitleText
                            text="Explore how we combine strategic thinking, human-governed AI, and strong partnerships to deliver innovative projects with measurable business impact."
                            fontWeight="interbold" size='text-[1.3rem] sm:text-[2rem] lg:text-[2.2rem]' className=""
                        />

                    </div>

                    <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-16 xl:gap-x-12">

                        {
                            projects.map((item, index) => (
                                <div key={index + item.title} className={`${(index + 1) % 2 === 0 ? 'lg:mt-16' : ''}`}>
                                    <ProjectItem
                                        image={item.image}
                                        title={item.title}
                                        type={item.type}
                                        href={item.href}
                                    />
                                </div>
                            ))
                        }

                        <div>
                            <Tilt3D className='w-full' maxTilt={6}>

                                <div className="flex flex-col gap-5 min-h-[260px] w-full justify-center rounded-[1.314rem] bg-[#151E4B] md:p-14 p-8 transition-transform duration-300 group-hover:-translate-y-1 md:min-h-[17rem] lg:min-h-[25rem] xl:min-h-[64.6vh]">

                                    <TitleText text='LIKE WHAT YOU SEE?' size="md:text-[3.25rem] text-[1.8rem]" fontWeight="interbold" className="max-w-[300px] w-full text-start leading-tight" />
                                    <p className="font-inter text-base text-white/80 max-w-[420px] w-full">Explore our portfolio and discover what we can achieve for you. Let’s create something extraordinary together.</p>

                                    <div className="md:flex items-center gap-4">

                                        <Link href='/projects' className="md:w-[236px] w-full h-[58px] px-5 rounded-[7px] flex items-center md:justify-between bg-[linear-gradient(85.39deg,_#981CFA_3.03%,_#03CEDB_110.78%)] md:mb-0 mb-6">

                                            <div className="flex items-center">

                                                <div className="w-[36px] h-[36px] rounded-full border-2 border-white flex items-center justify-center">
                                                    <UserAvatar
                                                        size="w-[35px] h-[35px]"
                                                        className="topbar-avatar"
                                                        avatar={'https://storage.googleapis.com/pacitude-buckets/sandra.png'}
                                                        name={'Sandra'}
                                                    />
                                                </div>

                                                <div className="w-[36px] h-[36px] rounded-full border-2 border-white flex items-center justify-center -m-2">
                                                    <UserAvatar
                                                        size="w-[35px] h-[35px]"
                                                        className="topbar-avatar"
                                                        avatar={'https://storage.googleapis.com/pacitude-buckets/femi.png'}
                                                        name={'Femi'}
                                                    />
                                                </div>

                                                <div className="w-[36px] h-[36px] rounded-full border-2 border-white flex items-center justify-center -m-1">
                                                    <UserAvatar
                                                        size="w-[35px] h-[35px]"
                                                        className="topbar-avatar"
                                                        avatar={'https://storage.googleapis.com/pacitude-buckets/vivek.png'}
                                                        name={'Vivek'}
                                                    />
                                                </div>

                                            </div>

                                            <span className="font-intersemibold md:text-lg text-white md:pl-0 pl-5">LET'S TALK</span>

                                        </Link>

                                        <Button
                                            type="ghost"
                                            semantic="blue"
                                            size="lg"
                                            block={false}
                                            loading={false}
                                            className="form-button md:min-w-[160px] min-w-full font-intersemibold text-lg text-white"
                                            text={{
                                                label: `SEE WORKS`,
                                                size: 14,
                                                weight: 'bold'
                                            }}
                                            onClick={(e) => { goTo('/contact') }}
                                        />

                                    </div>
                                </div>
                            </Tilt3D>
                        </div>

                    </div>

                    <Divider show={false} padding={{ enable: true, top: 'pt-[2rem]', bottom: 'pb-[2rem]' }} />

                    <div className="flex justify-center">

                        <Button
                            type="primary"
                            semantic="blue"
                            size="lg"
                            block={false}
                            loading={false}
                            className="form-button md:min-w-[210px] min-w-full text-white mx-auto"
                            text={{
                                label: `Reach Out`,
                                size: 14,
                                weight: 'bold'
                            }}
                            onClick={(e) => { goTo('/contact') }}
                        />

                    </div>

                    <Divider show={false} padding={{ enable: true, top: 'md:pt-[1rem]', bottom: 'md:pb-[1rem]' }} />

                </Wrapper>

            </section>

            {/* What to expect */}
            <section className="min-h-screen bg-center bg-cover bg-no-repeat pb-[5rem] pt-[5rem] sm:pb-[6rem] md:pt-[3rem] lg:pb-[7rem] bg-[url('/images/assets/bg@what.webp')]">

                <Whatwedo />

                <Divider show={false} padding={{ enable: true, top: 'pt-[3rem]', bottom: 'pb-[3rem]' }} />

                <div className="flex flex-col items-center justify-center gap-5 px-5 text-center sm:flex-row sm:gap-x-[3rem]">

                    <h3 className="text-center font-interbold sm:text-[15px] md:text-[1.45rem] text-color-white">What to expect?</h3>

                    <Button
                        type="primary"
                        semantic="blue"
                        size="lg"
                        block={false}
                        loading={false}
                        className="form-button min-w-[160px] text-white rounded-[0.4rem]"
                        text={{
                            label: `Learn More`,
                            size: 14,
                            weight: 'bold'
                        }}
                        url="/about"
                        onClick={(e) => { }}
                    />

                </div>

            </section>

            {/* What clients say */}
            <section className="min-h-[60vh] bg-[#0A0E22] pb-[6rem] pt-[5rem] sm:pb-[8rem] sm:pt-[6rem] lg:pb-[5rem] hidden">

                <div className="flex flex-col gap-y-[3.5rem]">

                    <div className="mx-auto mb-12 flex flex-col items-center space-y-[1.5rem] px-5 text-center">

                        <TitleText
                            text="WHAT OUR CLIENT SAY"
                            fontWeight="intersemibold" size='text-[1rem] sm:text-[1.08rem] lg:text-[3.129rem]'
                            className="w-full max-w-4xl"
                        />

                        <TitleText
                            text="We believe in getting the details right, keeping our promises, and always going the extra mile. It’s how we work and why our clients trust us."
                            fontWeight="intermedium" size='text-[1rem] sm:text-[1.08rem] lg:text-[1.16rem]'
                            className="w-full max-w-4xl"
                        />

                    </div>

                </div>

                <Testimonials />
            </section>

            {/* Our Team */}
            <section className="bg-[#0A0E22] pb-[3rem] pt-[1rem] sm:pb-[6rem] sm:pt-[3rem] bg-[url('/images/assets/our-team-bg.webp')] bg-cover bg-center bg-no-repeat">

                <Wrapper both>

                    <div className="flex flex-col gap-y-[3.5rem]">

                      <div className='flex flex-col items-center max-w-xl mx-auto space-y-[1.5rem] text-center md:pb-[5rem] pb-[2rem]'>
                            {/* <Badge label="OUR TEAMS" type="brown" className="mb-4 w-fit" font={{ size: 16, weight: 'bold' }} /> */}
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

            {/* Why choose */}
            <section className="w-full bg-[#0A0E22] py-8 sm:py-6 hidden">

                <Wrapper both>

                    <div className="mb-12 w-full max-w-4xl space-y-[2rem]">

                        <TitleText
                            text="Your success is our priority"
                            fontWeight="interbold" size='text-2xl md:text-[2rem] xl:text-[2.2rem] lg:text-[1.8rem]'
                        />

                    </div>

                    <div className="grid grid-cols-1 gap-y-[2rem] md:grid-cols-2 md:gap-x-[2rem] md:justify-between lg:gap-y-[4rem]">

                        {
                            successStories.map((item, index) => (
                                <SuccessCard
                                    key={index + item.title}
                                    image="../../../images/assets/bg@success.webp"
                                    tag={item.tag}
                                    title={item.title}
                                    desc={item.desc}
                                />
                            ))
                        }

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

            {/* Faqs */}
            <section>
                <Faqs />
            </section>

        </>
    )
};

export default NodeStreamsPage;
