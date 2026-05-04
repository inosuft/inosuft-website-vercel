import TitleText from '@/components/Animations/TitleText'
import React, { FC } from 'react'

interface IBlogItemProps {
    title: string,
    bgImage: string,
    desc: string
}

const BlogItem: FC<IBlogItemProps> = ({ title, bgImage, desc }) => {
    return (
        <>
            <div className='bg-[#0D153B] px-3 pt-3 pb-9 rounded-[20px] space-y-[1rem]'>
                <div className="">
                    <img src="../../../images/assets/bg@blog-item.webp" alt="" className='min-h-[350px] rounded-[15px]' />
                </div>
                <TitleText text={title} fontWeight='intersemibold' size='text-[1.25rem]' />
                <p className='text-sm font-inter text-white/80 leading-tight'>{desc}</p>
            </div>
        </>
    )
}

export default BlogItem