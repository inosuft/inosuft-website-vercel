'use client'

import TitleText from '@/components/Animations/TitleText'
import Button from '@/components/partials/buttons/Button'
import Icon from '@/components/partials/icons/Icon'
import FormField from '@/components/partials/inputs/FormField'
import SelectInput from '@/components/partials/inputs/SelectInput'
import TextAreaInput from '@/components/partials/inputs/TextAreaInput'
import TextInput from '@/components/partials/inputs/TextInput'
import Divider from '@/components/ui/Divider'
import Wrapper from '@/components/ui/Wrapper'
import Link from 'next/link'
import React from 'react'

const ContactForm = () => {
  return (
    <>

      <div className=' bg-[#01091E]'>

        <Wrapper both>

          <div className="md:w-6/12 mx-auto md:min-h-[60vh] min-h-[50vh] flex items-center justify-center">

            <div className="text-center space-y-[1.3rem] mb-6 xl:pe-[7rem] lg:pe-0 md:pe-0 pe-0 md:pt-12 py-8">

              <Divider show={false} padding={{ enable: true, top: 'md:pt-[0rem]', bottom: 'pb-[0rem]' }} />

              <div className="flex items-center gap-x-[1rem]">
                <p className='font-inter text-white md:text-[1.154rem] md:mb-0 mb-5'>With our expertise and competence, we’re confident that, working with us, your next product / solution will see the light of day.</p>
              </div>

              <Divider show={false} padding={{ enable: true, top: 'md:pt-[0rem]', bottom: 'md:pb-[0.2rem]' }} />

              <div className='gap-x-[2.5rem] justify-center'>

                <div className="block md:flex justify-center items-center gap-5 w-full">

                  <a href="mailto:hello@inosuft.com" className='md:flex inline-block relative text-[#9CACD3] text-[1.09rem] md:mb-0 mb-4'>
                    <Icon type='feather' name='mail' size={18} className="absolute top-[2px] mr-2" />
                    <span className='font-intersemibold text-base'>hello@inosuft.com</span>
                  </a>
                  <a href="tel:+2348137031202" className='md:flex inline-block relative text-[#9CACD3] text-[1.09rem]'>
                    <Icon type='feather' name='phone' size={18} className="absolute top-[2px] mr-2" />
                    <span className='font-intersemibold text-base'>+2348137031202</span>
                  </a>

                </div>

                <Divider show={false} padding={{ enable: true, top: 'md:pt-[1rem] pt-[1rem]', bottom: 'md:pb-[1rem] pb-[1rem]' }} />

                <Button
                  type="primary"
                  semantic="blue"
                  size="xlg"
                  block={false}
                  loading={false}
                  className="form-button md:min-w-[240px] min-w-full text-white md:mb-0 mb-6 mx-auto"
                  text={{
                    label: `Send Message`,
                    size: 14,
                    weight: 'bold'
                  }}
                  url="mailto:hello@inosuft.com"
                  onClick={(e: any) => { }}
                />


              </div>

            </div>

          </div>

        </Wrapper>
      </div>
    </>
  )
}

export default ContactForm
