'use client'
import PageBanner from '@/components/app/PageBanner'
import Wrapper from '@/components/ui/Wrapper'
import React, { useState } from 'react'
import BlogList from './BlogList'
import Divider from '@/components/ui/Divider'
import { blogs } from '@/_data/seed'

type Blog = {
    title: string,
    bgImage: string,
    desc: string,
    category: string
}

const page = () => {

    const [activeFilter, setActiveFilter] = useState('all')

    return (
        <>
            <div className="min-h-screen">
                <PageBanner title="Blog & Articles" desc='We’re a strategic technology company crafting & innovating valuable digital solutions to help businesses grow.' bgImage='../../../images/assets/bg@page-banner.webp' />
                <div className="bg-[#0D1331] py-16 sm:py-20 md:py-14">
                    <Wrapper both>
                        <div>
                        
                            <Divider show={false} padding={{ enable: true, top: 'md:pt-[2rem] pt-[1rem]', bottom: 'md:pb-[2rem] pb-[1rem]' }} />

                            <BlogList data={blogs} />

                        </div>
                    </Wrapper>
                </div>
            </div>
        </>
    )
}

export default page
