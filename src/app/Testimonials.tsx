import { testimonials } from '@/_data/seed'
import Wrapper from '@/components/ui/Wrapper'
import React from 'react'
import TestimonialItem from './TestimonialItem'

const Testimonials = () => {
    return (
        <>

            <Wrapper both>

                <div className="grid grid-cols-1 gap-[1.5rem] md:grid-cols-2 lg:grid-cols-2 lg:gap-x-[3rem] lg:gap-y-[3rem]">

                    {
                        testimonials.map((item, index) => (
                            <TestimonialItem key={index + item.name} name={item.name} company={item.company} avatar={item.avatar} testimonial={item.testimonial} />
                        ))
                    }

                </div>

            </Wrapper>

        </>
    )
}

export default Testimonials
