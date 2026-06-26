import React, { FC } from 'react'
import Wrapper from '../ui/Wrapper'
import TitleText from '../Animations/TitleText'
import Divider from '../ui/Divider'

interface IPageBannerProps {
    title: string,
    desc: string,
    bgImage: string
}

const PageBanner: FC<IPageBannerProps> = ({ title, desc, bgImage }) => {
    return (
        <>
            <Divider show={false} padding={{ enable: true, top: 'md:pt-[1rem]', bottom: 'md:pb-[1rem]' }} />

            <div className="flex min-h-[420px] items-center justify-center bg-center bg-cover bg-no-repeat py-20 sm:min-h-[380px] lg:min-h-[434px]" style={{ backgroundImage: `url(${bgImage})` }}>

                <Wrapper both>
                    <div className='mx-auto w-full max-w-4xl space-y-[1rem] text-center sm:space-y-[1.5rem]'>
                        <TitleText text={title} size='text-[1.7rem] sm:text-[3rem] lg:text-[3.75rem]' fontWeight='interbold' className='leading-tight' />
                        <p className='font-frei text-[0.9rem] text-white/90 sm:text-[1.1rem] lg:text-[1.25rem]'>{desc}</p>
                    </div>
                </Wrapper>

            </div>
        </>
    )
}

export default PageBanner
