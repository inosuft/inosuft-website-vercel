import { customIndustries } from '@/_data/seed';
import React, { FC } from 'react'
import TitleText from '../Animations/TitleText';
import MarqueeGeometryOverlay from './MarqueeGeometryOverlay';

interface IMarqueTextsProps {
    reversed?: boolean;
}

const MarqueTexts: FC<IMarqueTextsProps> = ({ reversed }) => {

    const orderedTexts = reversed
        ? customIndustries.slice().reverse()
        : [...customIndustries];
    const marqueeTexts = [...orderedTexts, ...orderedTexts];

    return (
        <>
            <div className="relative w-full bg-transparent py-4">
                <MarqueeGeometryOverlay accent={reversed ? 'cyan' : 'violet'} className="opacity-55" />
                <div className="relative z-[2] w-11/12 mx-auto overflow-hidden">
                    <div className={`flex items-center md:gap-12 gap-8 w-max ${reversed ? 'animate-[marqueeReverse_22s_linear_infinite]' : 'animate-[marquee_22s_linear_infinite]'}`}>
                        {marqueeTexts.map((industry, index) => (
                            <div key={`${industry}-${index}`} className="flex items-center justify-center min-w-[140px] opacity-80">
                                <TitleText
                                    text={industry}
                                    size='md:text-[4.375rem] text-[1.3rem]'
                                    fontWeight='interxbold'
                                    className='bg-gradient-to-r from-[#853BF0] to-[#4FAEDC] bg-clip-text text-transparent'
                                />
                            </div>
                        ))}
                    </div>
                </div>
                <style jsx>{`
                    @keyframes marquee {
                        0% { transform: translateX(0); }
                        100% { transform: translateX(-50%); }
                    }

                    @keyframes marqueeReverse {
                        0% { transform: translateX(-50%); }
                        100% { transform: translateX(0); }
                    }
                `}</style>
            </div>
        </>
    )
}

export default MarqueTexts
