import { approaches } from '@/_data/seed'
import TitleText from '@/components/Animations/TitleText'
import Badge from '@/components/partials/Badge/Badge'
import ImageTextDesc from '@/components/ui/ImageTextDesc'
import Wrapper from '@/components/ui/Wrapper'
import React from 'react'

const Whatwedo = () => {
    const services = [
        { icon: '../../../images/assets/icon@ui.png', width: 75, title: 'Experience Design', first: 'We craft intuitive,', mid:'high-impact UX/UI ', last: 'with intelligent insight. From research to final pixel, every interaction feels seamless, engaging, adaptive, and aligned with goals' },
        { icon: '../../../images/assets/icon@bulb.png', width: 50, title: 'Product Strategy', first: 'We shape focused,', mid:'growth-ready product strategies with AI insight. ', last: 'From discovery to roadmap, we align every decision with measurable business goals.' },
        { icon: '../../../images/assets/icon@code.png', width: 75, title: 'Software Development', first: 'We create software with depth, direction, and intelligence. From architecture to deployment,', mid:'we combine expert craftsmanship and AI', last: 'to build products ready for what comes next.' },
        { icon: '../../../images/assets/icon@circle.png', width: 60, title: 'Brand Identity', first: 'We shape distinctive brands with strategic clarity and intelligent insight.', mid:'From identity to expression,', last: 'every detail is designed to resonate, differentiate, and grow with you.' },
        { icon: '../../../images/assets/icon@star.png', width: 75, title: 'Growth Support', first: 'We help ambitious businesses grow with strategic support and intelligent insight.', mid:'From optimization to expansion,', last: 'every move is guided by data, clarity, and measurable momentum.' },
        { icon: '../../../images/assets/icon@book.png', width: 50, title: 'Consulting & Advisory', first: 'We bring clarity to complex decisions through strategic guidance and intelligent insight.', mid:'From early ideas to critical growth moves,', last: 'every recommendation is grounded in context, evidence, and opportunity.' },
    ]

    return (
        <>

            <Wrapper both>

                <div className="flex flex-col gap-y-[3.5rem]">

                    <div className="mx-auto flex flex-col items-center space-y-[1.5rem] text-center">

                        <TitleText
                            text="Our services"
                            fontWeight="interxbold" size='text-[1.7rem] sm:text-[2.7rem] lg:text-[3.129rem]'
                        />

                        <TitleText
                            text="We’re passionate about innovation and building digital experiences to help grow individuals and businesses like yours."
                            fontWeight="inter" size='text-[1rem] sm:text-[1.1rem] lg:text-[1.16rem]'
                            className="w-full max-w-3xl"
                        />

                    </div>

                    <div className="grid grid-cols-1 gap-[1.25rem] md:grid-cols-2 xl:grid-cols-3 xl:gap-y-[3rem]">
                        {services.map((service) => (
                            <div key={service.title} className="relative min-h-[320px] rounded-[1.314rem] bg-[#131956] px-6 py-7 sm:px-8 sm:pb-12">
                                <div className="flex h-full flex-col justify-between gap-y-6">
                                    <div>
                                        <img src={service.icon} alt="" width={service.width} className='' />
                                    </div>

                                    <div className='space-y-[1rem] pr-8'>
                                        <TitleText
                                            text={service.title}
                                            fontWeight='interxbold'
                                            size={`text-[1.25rem]`}
                                            className='text-color-white'
                                        />

                                        <p className="sm:text-[15px] md:text-base">
                                            <span className='font-inter text-[#D5DDF0]'>{service.first} </span>
                                            <span className='font-interxbold text-color-white'>{service.mid}</span>
                                            <span className='font-inter text-[#D5DDF0]'>{service.last}</span>
                                        </p>
                                    </div>
                                </div>

                                <div className="absolute bottom-7 right-6">
                                    <img src='../../../images/assets/icon@triangle.svg' alt="" width={22} className='' />
                                </div>
                            </div>
                        ))}
                    </div>

                </div>

            </Wrapper>

        </>
    )
}

export default Whatwedo
