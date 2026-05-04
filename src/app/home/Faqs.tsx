import { faqs } from '@/_data/seed'
import TitleText from '@/components/Animations/TitleText'
import Wrapper from '@/components/ui/Wrapper'
import React from 'react'
import FaqItem from './FaqItem'
import Link from 'next/link'

const Faqs = () => {


  const toggleShow = (e: any) => {
    if (e) { e.preventDefault() }
  }

  return (
    <>
      <div className="flex min-h-[91.3vh] items-center bg-[url('/images/assets/bg@faqs.webp')] bg-center bg-cover bg-no-repeat py-16 sm:py-20">

        <Wrapper both>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[40%_1fr] lg:justify-between lg:gap-12">

            <TitleText text='Frequently Asked Questions' size='text-[2rem] sm:text-[2.35rem] lg:text-[2.813rem]' fontWeight='inter-extrabold' className='text-color-white leading-tight' />

            <div className='flex w-full flex-col'>

              {
                faqs.map((item, index) => (
                <FaqItem
                  key={index + item.question}
                  question={item.question}
                  answer={item.answer}
                />
              ))
              }

            </div>

            </div>

        </Wrapper >

      </div >
    </>
  )
}

export default Faqs
