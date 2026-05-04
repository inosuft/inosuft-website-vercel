'use client'
import TitleText from '@/components/Animations/TitleText'
import Button from '@/components/partials/buttons/Button'
import Divider from '@/components/ui/Divider'
import Wrapper from '@/components/ui/Wrapper'
import React from 'react'
import ProjectItem from './ProjectItem'
import { projects } from '@/_data/seed'
import Badge from '@/components/partials/Badge/Badge'
import ContactForm from '../contact/ContactForm'

const ProjectsPage = () => {
  return (
    <>
      <section className="w-full bg-[#01091E] md:py-20 py-10 md:mb-0">

        <Wrapper both>

          <Divider show={false} padding={{ enable: true, top: 'xl:pt-[3rem] pt-[2rem]', bottom: 'xl:pb-[3rem] pb-[1rem]' }} />

          <div className="mb-12 w-full max-w-4xl space-y-[2rem]">

            <TitleText text="Explore our projects" fontWeight="hostgro-bold" size='text-[2.2rem] sm:text-[3rem] lg:text-[3.75rem]' />

          </div>

          <div className="grid grid-cols-1 gap-y-[2rem] md:grid-cols-2 md:gap-x-[2rem] md:justify-between lg:gap-y-[4rem]">

            {
              projects.map((item, index) => (
                <div key={index + item.title} className={`${(index + 1) % 2 === 0 ? 'md:mt-12 lg:mt-16' : ''}`}>
                  <ProjectItem
                    image={item.image}
                    title={item.title}
                    stacks={item.stacks}
                    timeline={item.timeline}
                    type={item.type}
                    href={item.href}
                  />
                </div>
              ))
            }

          </div>

          <Divider show={false} padding={{ enable: true, top: 'md:pt-[2rem]', bottom: 'md:pb-[2rem] pb-[3rem]' }} />

          <div className="flex justify-center">

            <Button
              type="primary"
              semantic="blue"
              size="lg"
              block={false}
              loading={false}
              className="form-button md:min-w-[210px] min-w-full text-[#040D55] mx-auto"
              text={{
                label: `Reach Out`,
                size: 14,
                weight: 'bold'
              }}
              url=""
              onClick={(e) => { }}
            />

          </div>

          <Divider show={false} padding={{ enable: true, top: 'md:pt-[1rem]', bottom: 'md:pb-[1rem]' }} />

        </Wrapper>

      </section>

      <section>

        <div className='border-t border-[#061333]'>
            <ContactForm />
        </div>

      </section>
    </>
  )
}

export default ProjectsPage
