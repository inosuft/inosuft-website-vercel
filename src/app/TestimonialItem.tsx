import TitleText from '@/components/Animations/TitleText'
import Divider from '@/components/ui/Divider'
import React, { FC } from 'react'

interface IProjectItem {
    testimonial: string,
    name: string,
    company: string,
    avatar: string
}

const TestimonialItem:FC<IProjectItem> = ({testimonial, name, company, avatar}) => {
    return (
        <>

            <div className="relative min-h-[320px] rounded-[1.314rem] bg-[#101636] px-5 py-6 sm:min-h-[353.49px] sm:px-8 sm:py-8">

                <div className="mx-auto flex min-h-full flex-col justify-between gap-y-4">

                    <div className='space-y-[1rem]'>

                        <p className="font-frei text-[15px] leading-relaxed text-[#D5DDF0] sm:text-base">{testimonial}</p>

                    </div>

                    <Divider show={false} padding={{ enable: true, top: 'pt-[1rem]', bottom: 'pb-[1rem]' }} />

                    <div className="flex items-center gap-4 sm:gap-5">

                        <div>

                            <div className="h-[45px] w-[45px] overflow-hidden rounded-full">
                                <img src={avatar} alt="" height={50} width={75} className='h-full w-full object-cover' />
                            </div>

                        </div>

                        <div>
                            <TitleText text={name} fontWeight='hostgro-semibold' size='text-[1.06rem]' />
                            <p className="font-hostgro text-[15px] text-color-white sm:text-base">{company}</p>
                        </div>

                    </div>

                </div>
            </div>
        </>
    )
}

export default TestimonialItem
