'use client'
import { aboutStrategies } from '@/_data/seed'
import TitleText from '@/components/Animations/TitleText'
import MarqueLogos from '@/components/app/MarqueLogos'
import Button from '@/components/partials/buttons/Button'
import Divider from '@/components/ui/Divider'
import Wrapper from '@/components/ui/Wrapper'
import React from 'react'
import Whatwedo from '../Whatwedo'
import Testimonials from '../Testimonials'
import ContactForm from '../contact/ContactForm'
import Link from 'next/link'
import Icon from '@/components/partials/icons/Icon'
import MarqueTexts from '@/components/app/MarqueTexts'
import Strategies from './Strategies'

const page = () => {

    const toggleShow = (e: any) => {
        if (e) { e.preventDefault() }
    }
    return (
        <div className='bg-[#01091E]'>

            <div className="bg-[#01091E] md:pb-[8rem]">

                <Wrapper both>
                    <div className="pb-[5rem] pt-[10rem]">
                        <div className='mx-auto w-full max-w-4xl space-y-[1.5rem] text-center'>
                            <TitleText text='Innovation at the core of human-centered solutions' size='text-[1.7rem] sm:text-[3rem] lg:text-[3.75rem]' fontWeight='interbold' className='leading-tight' />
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
                                    onClick={(e) => { toggleShow(e) }}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[60%_40%] lg:gap-x-[2rem] lg:justify-between">
                        <div className="h-[320px] rounded-[21.03px] bg-cover bg-center bg-no-repeat sm:h-[420px] lg:h-[487px]" style={{ backgroundImage: `url("../../../images/assets/bg@about-1.webp")` }}></div>
                        <div className="h-[320px] rounded-[21.03px] bg-cover bg-center bg-no-repeat sm:h-[420px] lg:h-[487px]" style={{ backgroundImage: `url("../../../images/assets/bg@about-2.webp")` }}></div>
                    </div>
                </Wrapper>

            </div>

            {/* what we do */}
            <div className="flex min-h-[670px] w-full items-center bg-center bg-cover bg-no-repeat py-16 lg:py-0" style={{ backgroundImage: `url("../../../images/assets/bg@about-what.webp")` }}>

                <Wrapper both>
                    <div className='relative grid grid-cols-1 gap-10 lg:grid-cols-[53%_35%] lg:justify-between lg:items-center'>
                        <img src="../../../images/assets/img@spiral.svg" width={350} className='absolute -right-12 -top-40 z-50 hidden lg:block' alt="" />
                        <div className='space-y-[2rem]'>
                            <p className='font-intermedium text-base text-[#4E587C] text-[1.125rem]'>WHAT WE DO</p>
                            <TitleText text='We work with  and businesses building valuable solutions for impact.' size='text-[2rem] sm:text-[2.35rem] lg:text-[2.823rem]' fontWeight='interbold' className='leading-tight' />
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-[2rem] md:justify-between">
                                <p className='font-inter text-base text-[#D5DDF0]'>Our team of Engineers, strategist and product specialist have helped unlock the fullest potentials & businesses by working with them to build products, and projects.</p>
                                <p className='font-inter text-base text-[#D5DDF0]'>With deep experience across fintech, blockchain, gaming platforms, digital commerce, and enterprise systems, we help businesses transform bold ideas into reliable technology solutions used by real people every day.</p>
                            </div>
                        </div>
                        <div className='space-y-[2rem] relative'>
                            <div className="grid grid-cols-2 gap-6 md:gap-[2rem] justify-between">
                                <div className='text-center'>
                                    <TitleText text='10+' size='text-[2.2rem] sm:text-[2.6rem] lg:text-[3.125rem]' fontWeight='interbold' />
                                    <p className='font-inter text-base text-[#D5DDF0]'>Years in the market</p>
                                </div>
                                <div className='text-center'>
                                    <TitleText text='10+' size='text-[2.2rem] sm:text-[2.6rem] lg:text-[3.125rem]' fontWeight='interbold' />
                                    <p className='font-inter text-base text-[#D5DDF0]'>Years in the market</p>
                                </div>
                                <div className='text-center'>
                                    <TitleText text='10+' size='text-[2.2rem] sm:text-[2.6rem] lg:text-[3.125rem]' fontWeight='interbold' />
                                    <p className='font-inter text-base text-[#D5DDF0]'>Years in the market</p>
                                </div>
                                <div className='text-center'>
                                    <TitleText text='10+' size='text-[2.2rem] sm:text-[2.6rem] lg:text-[3.125rem]' fontWeight='interbold' />
                                    <p className='font-inter text-base text-[#D5DDF0]'>Years in the market</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </Wrapper>

            </div>

            {/* our mission */}
            <Wrapper both>
                <div className="flex min-h-[665px] w-full items-center rounded-[1rem] bg-[#030F31] px-5 py-10 sm:px-8 lg:rounded-[50px] lg:px-12">
                    <div className='grid grid-cols-1 gap-10 lg:grid-cols-[50%_45%] lg:gap-x-[1rem] lg:justify-between lg:items-center'>
                        <div className='space-y-[2rem]'>
                            <p className='font-intermedium text-base text-white text-[1.125rem]'>Our Mission</p>
                            <TitleText text='Delivering innovative digital products and solutions that people actually use.' size='text-[1.3rem] sm:text-[2.2rem] lg:text-[2.5rem]' fontWeight='interbold' className='leading-tight text-[#74D5F6]' />
                            <div className="space-y-[1rem]">
                                <p className='font-inter text-base text-[#D5DDF0]'>At Inosuft, we believe technology should solve meaningful problems and create measurable impact. Our mission is to help businesses design, build, and scale digital products that are reliable, intuitive, and built for the future.</p>
                                <p className='font-inter text-base text-[#D5DDF0]'>Through strong collaboration, thoughtful design, and solid engineering, we turn complex ideas into real platforms used by people around the world</p>
                            </div>
                        </div>
                        <div className="">
                            <img src="../../../images/assets/bg@about-3.webp" className='h-auto w-full rounded-[20px] object-cover' />
                        </div>
                    </div>
                </div>
            </Wrapper>

            {/* Analytics */}
            <section className="flex xl:min-h-[80vh] flex-col items-center justify-center gap-12 bg-center bg-cover bg-no-repeat py-16 sm:gap-16" style={{ backgroundImage: `url("../../../images/assets/bg@about-4.webp")` }}>

                <Wrapper both>

                    <div className="w-full">

                        <div className="mb-12 w-full max-w-4xl">

                            <p className='font-intermedium text-base text-[#C559FF] text-[1.125rem] md:text-left text-center'>Worldwide, Where You Need Us</p>

                            <TitleText
                                text="Collaborating across borders to deliver seamless digital solutions."
                                fontWeight="hostgro-bold" size='text-[1.5rem] sm:text-[2rem] lg:text-[2.2rem] leading-tight md:text-left text-center md:mt-0 mt-5'
                            />

                        </div>

                        <div className="full-service grid grid-cols-1 gap-8 text-center sm:grid-cols-2 xl:grid-cols-4 xl:text-left">

                            <div className="relative px-4 xl:pe-[3rem] xl:after:absolute xl:after:right-0 xl:after:top-1/2 xl:after:h-12 xl:after:w-px xl:after:-translate-y-1/2 xl:after:bg-white/50 xl:last:after:hidden">
                                <TitleText
                                    text="98%"
                                    fontWeight="hostgro-bold" size='text-[2.2rem]'
                                />
                                <p className="text-center font-hostgro sm:text-[15px] md:text-[1.1rem] text-color-white max-w-[710px] w-full mx-auto">Customer satisfaction rate </p>

                            </div>

                            <div className="relative px-4 xl:pe-[3rem] xl:after:absolute xl:after:right-0 xl:after:top-1/2 xl:after:h-12 xl:after:w-px xl:after:-translate-y-1/2 xl:after:bg-white/50 xl:last:after:hidden">
                                <TitleText
                                    text="98%"
                                    fontWeight="hostgro-bold" size='text-[2.2rem]'
                                />
                                <p className="text-center font-hostgro sm:text-[15px] md:text-[1.1rem] text-color-white max-w-[710px] w-full mx-auto">Boost in conversions after redesign </p>

                            </div>

                            <div className="relative px-4 xl:pe-[3rem] xl:after:absolute xl:after:right-0 xl:after:top-1/2 xl:after:h-12 xl:after:w-px xl:after:-translate-y-1/2 xl:after:bg-white/50 xl:last:after:hidden">
                                <TitleText
                                    text="98%"
                                    fontWeight="hostgro-bold" size='text-[2.2rem]'
                                />
                                <p className="text-center font-hostgro sm:text-[15px] md:text-[1.1rem] text-color-white max-w-[710px] w-full mx-auto">Years of business experience</p>

                            </div>

                            <div className="relative px-4 xl:pe-[3rem] xl:after:absolute xl:after:right-0 xl:after:top-1/2 xl:after:h-12 xl:after:w-px xl:after:-translate-y-1/2 xl:after:bg-white/50 xl:last:after:hidden">
                                <TitleText
                                    text="98%"
                                    fontWeight="hostgro-bold" size='text-[2.2rem]'
                                />
                                <p className="text-center font-hostgro sm:text-[15px] md:text-[1.1rem] text-color-white max-w-[710px] w-full mx-auto">Execution rate</p>

                            </div>

                        </div>
                    </div>

                </Wrapper>

                <MarqueLogos />

            </section>

            {/* Our values */}
            <section className="section flex xl:min-h-screen items-center bg-center bg-cover bg-no-repeat md:pb-[6rem] pb-[2rem] md:pt-[6rem] pt-[2rem]" style={{ backgroundImage: `url('../../../images/assets/bg@about-5.webp')` }}>

                <Wrapper both>

                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[48%_48%] lg:gap-x-[2rem] lg:justify-between lg:items-center">

                        <div className="">
                            <div className="md:pb-0 pb-[4rem] md:text-left text-center value-header">
                                <TitleText text='Our values' size='text-[1.5rem] md:text-[4.585rem]' fontWeight='interbold' className="pb-3 text-white" />
                                <p className="text-[1.125rem] font-inter text-white">We are CREATIVE. Our values defines us.</p>
                            </div>
                            <Divider show={false} padding={{ enable: true, top: 'md:pt-[1rem]', bottom: 'md:pb-[3.5rem]' }} />

                            <div className="grid grid-cols-1 gap-[2rem] sm:grid-cols-2 sm:justify-between">
                                <div className="space-y-[2rem] md:text-left text-center">
                                    <TitleText text='Creativity.' size='md:text-[1.563rem] text-[1.3rem]' fontWeight='interbold' className="text-[#F1EAFF]" />
                                    <p className="fs-16 font-inter text-[#C7C7F4]">We’re a bundle of creative individuals and this finds expression in our engagement with people and </p>
                                </div>
                                <div className="space-y-[2rem] md:text-left text-center">
                                    <TitleText text='Resilience.' size='md:text-[1.563rem] text-[1.3rem]' fontWeight='interbold' className="text-[#F1EAFF]" />
                                    <p className="fs-16 font-inter text-[#C7C7F4]">Flexibility is at the core of our culture, we don’t get stuck and down with failure. We jump up and achieve results.</p>
                                </div>
                                <div className="space-y-[2rem] md:text-left text-center">
                                    <TitleText text='Team-Work.' size='md:text-[1.563rem] text-[1.3rem]' fontWeight='interbold' className="text-[#F1EAFF]" />
                                    <p className="fs-16 font-inter text-[#C7C7F4]">We value the importance of “togetherness” and we express this in our culture. It defines us and not a cliche.</p>
                                </div>
                                <div className="space-y-[2rem] md:text-left text-center">
                                    <TitleText text='Integrity.' size='md:text-[1.563rem] text-[1.3rem]' fontWeight='interbold' className="text-[#F1EAFF]" />
                                    <p className="fs-16 font-inter text-[#C7C7F4]">Trust and integrity is non-negotiable for us, it forms the foundations of building lasting relationships.</p>
                                </div>
                            </div>
                        </div>


                        <div className="grid grid-cols-1 gap-[2rem] sm:grid-cols-2 sm:justify-between">
                            <div className="space-y-[2rem] md:text-left text-center">
                                <TitleText text='Empathy.' size='md:text-[1.563rem] text-[1.3rem]' fontWeight='interbold' className="text-[#F1EAFF]" />
                                <p className="fs-16 font-inter text-[#C7C7F4]">Empathy brings us understanding and leads us to building for impact while people is at the center.</p>
                            </div>
                            <div className="space-y-[2rem] md:text-left text-center">
                                <TitleText text='Agile.' size='md:text-[1.563rem] text-[1.3rem]' fontWeight='interbold' className="text-[#F1EAFF]" />
                                <p className="fs-16 font-inter text-[#C7C7F4]">The path to success is not necessarily smooth, we always adapt, refine, learn and forge ahead.</p>
                            </div>
                            <div className="space-y-[2rem] md:text-left text-center">
                                <TitleText text='Vigor.' size='md:text-[1.563rem] text-[1.3rem]' fontWeight='interbold' className="text-[#F1EAFF]" />
                                <p className="fs-16 font-inter text-[#C7C7F4]">We bring unmatchable effort, energy and enthusiasm every time we engage with people, and businesses.</p>
                            </div>
                            <div className="space-y-[2rem] md:text-left text-center">
                                <TitleText text='Evenness.' size='md:text-[1.563rem] text-[1.3rem]' fontWeight='interbold' className="text-[#F1EAFF]" />
                                <p className="fs-16 font-inter text-[#C7C7F4]">Our ability to simplify processes and employ smooth strategies brings clarity to all our engagements</p>
                                <Divider show={false} padding={{ enable: true, top: 'pt-[0.3rem]', bottom: 'pb-[0.3rem]' }} />
                            </div>

                            <div className='flex md:flex-row flex-col items-start gap-5 sm:col-span-2 justify-center sm:items-center sm:gap-x-[2.5rem]'>

                                <Button
                                    type="primary"
                                    semantic="blue"
                                    size="lg"
                                    block={false}
                                    loading={false}
                                    className="form-button md:min-w-[150px] min-w-full text-white md:order-1 order-2"
                                    text={{
                                        label: `Contact Us`,
                                        size: 14,
                                        weight: 'bold'
                                    }}
                                    url=""
                                    onClick={(e) => { toggleShow(e) }}
                                />
                                <div className="flex justify-center items-center gap-5 md:order-2 order-1 md:text-left md:mx-0 mx-auto text-center">
                                    <Link href="" className='relative text-[#9EA6ED] font-interxbold text-[1.09rem]'>
                                        <span className='font-interbold text-base'>Our Works</span>
                                        <Icon type='feather' name='arrow-right' size={17} className="absolute top-[2px] ml-2" />
                                    </Link>

                                </div>

                            </div>
                        </div>


                    </div>

                </Wrapper>

            </section>

            {/* Our Team */}
            <section className="xl:min-h-screen md:pb-[6rem] pb-[2rem] md:pt-[6rem] pt-[2rem]">

                <Wrapper both>

                    <div className="flex flex-col gap-y-[3.5rem]">

                        <div className="mx-auto mb-12 flex flex-col items-center space-y-[1.5rem] text-center">

                            <TitleText text="What makes us different?" fontWeight="interxbold" size='text-[2rem] sm:text-[2.2rem] lg:text-[2.5rem]' className='leading-tight' />
                            <p className='mx-auto w-full max-w-3xl font-inter text-base text-white'>Bold strategies. Proven expertise. Real results. We combine creativity, strategy, and execution to drive measurable growth and lasting impact.</p>

                        </div>

                        <div className="grid grid-cols-1 gap-[2rem] md:grid-cols-2 xl:grid-cols-3 xl:gap-x-[2rem] xl:gap-y-[4rem] xl:justify-between">
                            {
                                aboutStrategies.map((strategy, index) => (
                                    <Strategies key={index} title={strategy.title} desc={strategy.desc} iconName={strategy.iconName} />
                                ))
                            }

                        </div>

                    </div>

                </Wrapper>

            </section>

            {/* marquetext */}
            <section className='flex xl:min-h-[60vh] flex-col md:pb-[6rem] pb-[2rem] md:pt-[4rem] pt-[2rem]'>

                <Wrapper both>
                    <TitleText text="Custom solutions for every sector" fontWeight="interxbold" size='text-[1.5rem] sm:text-[2.2rem] lg:text-[2.5rem]' className='text-center' />
                </Wrapper>

                <Divider show={false} padding={{ enable: true, top: 'pt-[1rem]', bottom: 'pb-[1rem]' }} />

                <MarqueTexts />
                <MarqueTexts reversed />
            </section>

            {/* What to expect */}
            <section className="xl:min-h-screen bg-center bg-cover bg-no-repeat md:pb-[7rem] pb-[2rem] md:pt-[6rem] pt-[2rem]" style={{ backgroundImage: `url("../../../images/assets/bg@what.webp")` }}>

                <Whatwedo />

            </section>

            {/* What clients say */}
            <section className="min-h-screen bg-[#0A0E22] xl:pb-[10rem] lg:pb-[4rem] md:pb-[3rem] pb-[2rem] xl:pt-[6rem] lg:pt-[4rem] md:pt-[3rem] pt-[2rem]">

                <div className="flex flex-col gap-y-[3.5rem]">

                    <div className="mx-auto mb-12 flex flex-col items-center space-y-[1.5rem] md:px-5 px-3 text-center">

                        <TitleText
                            text="See why our clients trust Inosuft"
                            fontWeight="interxbold" size='text-[1.7rem] sm:text-[2.7rem] lg:text-[3.129rem]'
                        />
                        <p className="mx-auto w-full max-w-4xl text-center font-inter sm:text-[15px] md:text-[1.16rem] text-color-white">We believe in doing the details right, building strong partnerships, and consistently delivering technology solutions that create real value.</p>

                    </div>

                </div>

                <Testimonials />
            </section>

            <section>
                <ContactForm />
            </section>


        </div>
    )
}

export default page
