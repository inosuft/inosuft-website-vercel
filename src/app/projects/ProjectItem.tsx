import TitleText from '@/components/Animations/TitleText'
import Tilt3D from '@/components/ui/Tilt3D'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

interface IProjectItem {
    title: string,
    image: string,
    stacks: string,
    timeline: string,
    type: string,
    href?: string,
}

const ProjectItem: React.FC<IProjectItem> = ({ stacks, timeline, title, image, type, href = '' }) => {

    const bgColorsArray = ['#A8725A', '#13BFFF', '#F58125', '#45417A', '#6E226E', '#ffffff']
    const [badgeColor, setBadgeColor] = useState(bgColorsArray[0])

    const randomColor = () => {
        const randomIndex = Math.floor(Math.random() * bgColorsArray.length)
        return bgColorsArray[randomIndex]
    }

    useEffect(() => {
        setBadgeColor(randomColor())
    }, [])

    return (
        <>
            <Link href={href || '#'} className={`block space-y-4 md:mb-0 mb-7 ${href ? 'group' : 'pointer-events-none'}`}>

                <div className='space-y-4'>

                    <Tilt3D className='w-full' glare maxTilt={6}>
                        <div className="flex min-h-[260px] w-full justify-end rounded-[1.314rem] bg-gray-300 bg-cover bg-center bg-no-repeat p-4 transition-transform duration-300 group-hover:-translate-y-1 md:min-h-[17rem] sm:p-6 lg:min-h-[25rem] lg:p-8 xl:min-h-[64.6vh]" style={{ backgroundImage: `url(${image})` }}>
                            <div className={`flex h-[39px] max-w-full items-center justify-center rounded-[5px] px-4 py-2 text-center sm:px-6`} style={{ backgroundColor: badgeColor }}>
                                <p className={`font-intersemibold text-sm sm:text-base ${badgeColor === '#ffffff' ? 'text-[#6949B1]' : 'text-white'}`}>{type}</p>
                            </div>
                        </div>
                    </Tilt3D>
                    <div className="grid gap-5 border-b border-white/10 pb-5 sm:grid-cols-2">
                        <div className="min-w-0">
                            <h3 className='font-intermedium text-[1.25rem] text-[#ABB8F5]'>Tech Stack</h3>
                            <p className='font-inter text-[1rem] leading-relaxed text-[#7A87C4] sm:text-[1.1rem] lg:text-[1.25rem]'>{stacks}</p>
                        </div>
                        <div className="min-w-0 sm:text-right">
                            <h3 className='font-intermedium text-[1.25rem] text-[#ABB8F5]'>Timeline</h3>
                            <p className='font-inter text-[1rem] leading-relaxed text-[#7A87C4] sm:text-[1.1rem] lg:text-[1.25rem]'>{timeline}</p>
                        </div>
                    </div>

                </div>
                <div>
                    <TitleText text={title} size='text-[1.5rem] sm:text-[1.65rem] lg:text-[1.75rem]' fontWeight='hostgro-semibold' className={`leading-snug ${href ? 'transition-colors duration-300 group-hover:text-[#74D5F6]' : ''}`} />
                </div>
            </Link>
        </>
    )
}

export default ProjectItem
