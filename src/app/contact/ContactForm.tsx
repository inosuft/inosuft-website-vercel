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

          <div className="block xl:grid grid-cols-[52%_0.1%_38%] justify-between w-full min-h-[50vh]">

            <div className="space-y-[1.3rem] mb-6 xl:pe-[7rem] lg:pe-0 md:pe-0 pe-0 md:pt-12 py-8">

              <TitleText
                text="Have a project in mind? Let's chat"
                fontWeight="interxbold" size='text-[1.6rem] sm:text-[2.2rem]'
                className="max-w-11/12 w-full leading-tight"
              />

              <Divider show={false} padding={{ enable: true, top: 'md:pt-[0.3rem]', bottom: 'pb-[0.3rem]' }} />

              <div className="flex items-center gap-x-[1rem]">
                <p className='font-inter text-white md:text-[1.154rem] md:mb-0 mb-5'>With our expertise and competence, we’re confident that, working with us, your next product / solution will see the light of day.</p>
              </div>

              <Divider show={false} padding={{ enable: true, top: 'md:pt-[1rem]', bottom: 'md:pb-[1rem]' }} />

              <div className='md:flex items-center gap-x-[2.5rem] justify-center'>

                <Button
                  type="primary"
                  semantic="blue"
                  size="lg"
                  block={false}
                  loading={false}
                  className="form-button md:min-w-[210px] min-w-full text-white md:mb-0 mb-6 mx-auto"
                  text={{
                    label: `Send Message`,
                    size: 14,
                    weight: 'bold'
                  }}
                  url=""
                  onClick={(e: any) => { }}
                />
                <div className="flex justify-center items-center gap-5 w-full">
                  <a href="mailto:hello@inosuft.com" className='relative text-[#9CACD3] font-intersemibold text-[1.09rem]'>
                    <Icon type='feather' name='mail' size={18} className="absolute top-[2px] mr-2" />
                    <span className='font-intersemibold text-[13px]'>hello@inosuft.com</span>
                  </a>
                  <a href="tel:+2348137031202" className='relative text-[#9CACD3] font-intersemibold text-[1.09rem]'>
                    <Icon type='feather' name='phone' size={18} className="absolute top-[2px] mr-2" />
                    <span className='font-intersemibold text-[13px]'>+2348137031202</span>
                  </a>

                </div>

              </div>

            </div>

            <div className='h-full bg-[#061333]'>

            </div>

            <div className='md:py-12 xl:block grid grid-cols-2'>
              <div className='space-y-[1rem] xl:mb-0 lg:mb-0 md:mb-0 mb-12'>
                <TitleText
                  text="Have a project to discuss?"
                  fontWeight="interxbold" size='text-[1.5rem]'
                  className="xl:max-w-7/12 w-full leading-tight"
                />
                <Divider show={false} padding={{ enable: true, top: 'md:pt-[0.3rem]', bottom: 'md:pb-[0.3rem]' }} />

                <div className="flex xl:flex-row flex-col xl:items-center gap-5">

                  <div>
                    <div className={`bg-no-repeat bg-cover bg-center rounded-[6px] w-[65px] h-[87px] rounded-[6px]`} style={{ backgroundImage: `url('../../../images/assets/img@ceo.webp')` }}></div>
                  </div>

                  <div>
                    <TitleText text={'Oluwatobi Immanuel'} fontWeight='intersemibold' size='text-[1.1rem]' />
                    <p className="font-intermedium text-[15px] text-white/50 mb-1">Founder</p>
                    <p className="text-white ">
                      <Icon type='feather' name='copy' className='mr-1' />
                      <span className='underline font-inter text-sm '>Hello@immanuel.inosuft.com</span>

                    </p>
                  </div>

                </div>
              </div>

              <div className='space-y-[1rem] xl:mt-22'>
                <TitleText
                  text="Have a partnership in mind?"
                  fontWeight="interxbold" size='text-[1.5rem]'
                  className="xl:max-w-7/12 w-full leading-tight"
                />
                <Divider show={false} padding={{ enable: true, top: 'md:pt-[0.3rem]', bottom: 'md:pb-[0.3rem]' }} />

                <div className="flex xl:flex-row flex-col xl:items-center gap-5">

                  <div>
                    <div className={`bg-no-repeat bg-cover bg-center rounded-[6px] w-[65px] h-[87px] rounded-[6px]`} style={{ backgroundImage: `url('../../../images/assets/img@ceo.webp')` }}></div>
                  </div>

                  <div>
                    <TitleText text={'Adediran Kayode'} fontWeight='intersemibold' size='text-[1.1rem]' />
                    <p className="font-intermedium text-[15px] text-white/50 mb-1">Chief Executive Officer</p>
                    <p className="text-white ">
                      <Icon type='feather' name='copy' className='mr-1' />
                      <span className='underline font-inter text-sm '>Hello@kayode.inosuft.com</span>

                    </p>
                  </div>

                </div>
              </div>

            </div>

          </div>

        </Wrapper>
      </div>
    </>
  )
}

export default ContactForm
