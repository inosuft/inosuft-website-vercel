import { LOGOS } from '@/_data/seed';
import React from 'react'
import MarqueeGeometryOverlay from './MarqueeGeometryOverlay';

const MarqueLogos = () => {
    const marqueeLogos = [...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS];

    return (
        <>
            <div className="relative w-full bg-transparent py-6 sm:py-8">
                <div className="relative z-[2] mx-auto w-full overflow-hidden px-5 sm:w-11/12 sm:px-0">
                    <div className="flex w-max items-center gap-8 animate-[marquee_22s_linear_infinite] sm:gap-12">
                        {marqueeLogos.map((src, index) => (
                            <div key={`${src}-${index}`} className="flex min-w-[110px] items-center justify-center opacity-80 sm:min-w-[140px]">
                                <img src={src} alt="Company logo" className="h-5 w-auto object-contain sm:h-6" />
                            </div>
                        ))}
                    </div>
                </div>
                <style jsx>{`
                    @keyframes marquee {
                        0% { transform: translateX(0); }
                        100% { transform: translateX(-50%); }
                    }
                `}</style>
            </div>
        </>
    )
}

export default MarqueLogos
