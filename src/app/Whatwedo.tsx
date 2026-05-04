import { approaches } from '@/_data/seed'
import TitleText from '@/components/Animations/TitleText'
import Badge from '@/components/partials/Badge/Badge'
import ImageTextDesc from '@/components/ui/ImageTextDesc'
import Wrapper from '@/components/ui/Wrapper'
import React from 'react'

const Whatwedo = () => {
    const services = [
        { icon: '../../../images/assets/icon@ui.png', width: 75, title: 'Experience Design' },
        { icon: '../../../images/assets/icon@bulb.png', width: 50, title: 'Product Strategy' },
        { icon: '../../../images/assets/icon@code.png', width: 75, title: 'Software Development' },
        { icon: '../../../images/assets/icon@circle.png', width: 60, title: 'Brand Identity' },
        { icon: '../../../images/assets/icon@star.png', width: 75, title: 'Growth Support' },
        { icon: '../../../images/assets/icon@book.png', width: 50, title: 'Consulting & Advisory' },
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
                            fontWeight="hostgro" size='text-[1rem] sm:text-[1.1rem] lg:text-[1.16rem]'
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
                                            fontWeight='hostgro-xbold'
                                            size={`text-[1.25rem]`}
                                            className='text-color-white'
                                        />

                                        <p className="sm:text-[15px] md:text-base">
                                            <span className='font-frei text-[#D5DDF0]'>We craft intuitive, </span>
                                            <span className='font-frei-xbold text-color-white'>high-impact UX/UI.</span>
                                            <span className='font-frei text-[#D5DDF0]'> From research to final pixel, we ensure every interaction is seamless, engaging, and directly supports your goals.</span>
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
