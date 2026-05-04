'use client'
import Link from 'next/link'
import Tilt3D from '@/components/ui/Tilt3D'
import Wrapper from '@/components/ui/Wrapper'
import TitleText from '@/components/Animations/TitleText'
import Icon from '@/components/partials/icons/Icon'
import Divider from '@/components/ui/Divider'
import { services } from '@/_data/seed'
import ProjectsPage from '../page'
import SectionShell from '@/components/ui/SectionShell'

const sectionEyebrow =
  'font-intermedium text-[18px] leading-[1.095] tracking-[-0.36px] text-[#3257B8]'

const techStack = [
  { name: 'VITE', img: '/images/assets/vite.svg' },
  { name: 'Amazon Web Services', img: '/images/assets/icon@aws.webp' },
  { name: 'React', img: '/images/assets/react.svg' },
  { name: 'Typescript', img: '/images/assets/icon@ts.webp' },
  { name: 'TailwindCSS', img: '/images/assets/icon@tailwind.webp' },
  { name: 'MongoDB', img: '/images/assets/icon@mongo.webp' },
  { name: 'RabbitMQ', img: '/images/assets/icon@rabbitmq.webp' },
]

const results = [
  { title: '2x increase in user efficiency', description: 'Optimized operational workflows and refined interface patterns doubled user efficiency, reducing friction and enabling faster completion of critical platform tasks.' },
  { title: 'Faster Feature Delivery', description: 'Clearer system architecture and improved UI patterns accelerated development cycles across the platform, enabling faster implementation, better collaboration between teams, and more reliable delivery of complex operational features.' },
  { title: 'Improved System Clarity', description: 'Better data organization and a clearer interface structure helped users interpret platform information faster, improving visibility across operational workflows.' },
]

const LatoniluxPage = () => {
  return (
    <main className="overflow-hidden bg-[#01091E] text-white">
      {/* banner */}
      <section className="relative pb-[96px] pt-[7.5rem] lg:pb-[195px] lg:pt-[12rem] bg-[url('/images/assets/bg@terra-banner.webp')] bg-cover bg-center bg-no-repeat">

        <Wrapper both>
          <div className="relative mx-auto max-w-[1440px]">
            <h1 className="text-center font-interbold text-[40px] leading-[1.095] tracking-[-0.8px] text-white md:text-[50px] md:tracking-[-1px]">
              Latonilux
            </h1>
            <p className="mx-auto mt-[23px] max-w-[615px] text-center font-inter text-[16px] leading-[1.095] tracking-[-0.32px] text-white">
              Engineering scalable digital infrastructure in one place
            </p>
            <div className="flex justify-center mt-[2rem]">
              <a
                href="https://latonilux.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[58px] w-[118px] items-center justify-center rounded-[4px] bg-[linear-gradient(90deg,_#8F36F6_0%,_#5FC3E2_100%)] font-interbold text-[15px] text-white lg:w-[167px]"
              >
                View Live
              </a>
            </div>

            <Tilt3D className="mt-[56px] lg:mt-[88px]" glare maxTilt={5}>
              <div className="overflow-hidden rounded-[20px] bg-white">
                <img
                  src='../../../images/assets/bg@latonilux-banner.webp'
                  alt="Latonilux hero"
                  className="full-img"
                />
              </div>
            </Tilt3D>
          </div>
        </Wrapper>
      </section>

      {/* overview */}

      <SectionShell className="py-[88px] lg:py-[118px]">
        <div className="grid gap-[48px] lg:grid-cols-[47%_48%] lg:justify-between">
          <div>
            <p className={'colored-text'}>Overview</p>
            <TitleText text='Engineering scalable digital infrastructure in one place' className={`section-title`} />

            <div className="pr-12">

              <p className={`section-body mt-[31px] text-white/90`}>
                Latonilux builds secure, scalable digital platforms for ambitious companies. We design and engineer systems across fintech, SaaS, and enterprise domains, turning ideas into reliable infrastructure.
              </p>
              <p className={`section-body mt-px text-white/90`}>
                From architecture to full-stack development, we combine product thinking with strong technical expertise to build resilient, compliant systems that help organizations launch faster and scale confidently.
              </p>

            </div>
          </div>

          <div className="grid gap-[24px] xl:grid-cols-2 lg:grid-cols-2 md:grid-cols-2 md:gap-[35px] lg:pt-[32px]">
            <div className="client">
              <p className="font-inter text-[18px] tracking-[-0.36px] text-[#728CD0]">
                Client:
              </p>
              <img
                src="/images/assets/latonilux-logo.png"
                alt="Terraswitch"
                className="mt-2 w-[120px]"
              />
              <p className="mt-5 font-inter text-[18px] tracking-[-0.36px] text-[#728CD0]">
                Services:
              </p>
              <ul className="mt-[12px] list-disc space-y-[6px] pl-[24px] font-inter text-[15px] leading-[1.6] tracking-[-0.36px] text-white">
                {
                  services.map((item, index) => (
                    <li key={item + index}>{item}</li>
                  ))
                }
              </ul>
            </div>

            <div className="tech">
              <p className="font-inter text-[18px] tracking-[-0.36px] text-[#728CD0]">
                Technologies:
              </p>
              <div className="mt-[12px] space-y-[1rem]">
                {techStack.map((item) => (
                  <div key={item.name} className="flex items-center gap-[12px]">
                    <img src={item?.img} alt={item.name} className="w-[25px]" />
                    <p className="font-inter text-[15px] tracking-[-0.3px] text-white">
                      {item.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-[80px] grid gap-[28px] lg:grid-cols-2 lg:gap-[36px]">
          <Tilt3D maxTilt={7}>
            <div className="rounded-[20px] bg-[#10265E] p-[22px] h-[520px] flex items-center justify-center bg-[url('/images/assets/img@lato-overview-1.webp')] bg-cover bg-center bg-no-repeat"></div>
          </Tilt3D>
          <Tilt3D maxTilt={7}>
            <div className="rounded-[20px] bg-[#10265E] p-[22px] h-[520px] flex items-center justify-center bg-[url('/images/assets/img@lato-overview-2.webp')] bg-cover bg-center bg-no-repeat"></div>
          </Tilt3D>
        </div>
      </SectionShell>

      {/* Client Request */}

      <SectionShell className="pb-[64px]">
        <div className='mb-10'>
          <TitleText text='Client Request &amp; Business Goals' className={`section-title mt-[13px] mb-7`} />
          <p className={`section-body mb-7`}>
            Clients often engage Latonilux when growth exposes weaknesses in fragile architectures, legacy systems, or unstructured product foundations. Scaling demands, regulatory pressure, and rising user expectations reveal gaps in performance and scalability.
            Through technical audits and product discovery, we identify architectural risks, operational inefficiencies, and UX gaps, designing systems aligned with scalability, compliance, and long-term growth.
          </p>

          <p className='text-white text-[1.25rem] font-intersemibold mb-2'>Our Role</p>
          <p className={`section-body`}>
            We operate as a technical partner, extending internal teams with senior architecture leadership and execution discipline. Our involvement spans system design, infrastructure modernization, API architecture, and frontend engineering.
            By combining domain-driven design, event-driven architecture, and strong DevOps practices, we transform fragmented systems into cohesive, scalable platforms that support growth without sacrificing reliability.
          </p>

        </div>

        <div className="">
          <Tilt3D maxTilt={7}>
            <div className="">
              <img
                src="/images/assets/img@lato-client.webp"
                alt="Latonilux view"
                className="full-img rounded-[20px]"
              />
            </div>
          </Tilt3D>
        </div>
      </SectionShell>

      {/* Challenges */}

      <SectionShell className="md:pb-[84px] pb-[2rem]">
        <div>
          <TitleText text='Challenges and Solutions' className={`section-title mt-[13px] mb-7`} />
        </div>

        <div className="mt-[36px]">
          <div className='grid gap-[28px] lg:grid-cols-[42%_53%] justify-between mb-8'>
            <Tilt3D glare maxTilt={7} className='bg-[#03133B] flex items-center justify-center rounded-[16px]'>
              <div className="overflow-hidden rounded-[20px] xl:py-0 lg:py-8 md:py-8 py-4">
                <img
                  src="/images/assets/img@lato-challenge-1.webp"
                  alt="Terraswitch dashboard flow"
                  className="h-[320px] w-full rounded-[20px] object-cover xl:h-[317px]"
                />
              </div>
            </Tilt3D>
            <div className="md:h-[320px] w-full rounded-[16px] md:h-[386px] bg-[#03133B] pl-8 p-5">
              <div className='mb-8 md:my-6'>
                <p className={'font-intermedium text-base leading-[1.095] tracking-[-0.36px] text-[#3257B8]'}>Challenges</p>
                <h2 className={`font-intersemibold text-[18px] text-white tracking-[-1px] mt-[13px]`}>Bridging Product Experience and Backend Complexity</h2>
                <h2 className={`font-inter base text-white/80 tracking-[-1px] mt-[13px]`}>Aligning product experience with complex backend systems is challenging. Technical systems often evolve faster than user interfaces, resulting in fragmented experiences and operational confusion. Ensuring consistency between infrastructure capabilities and user workflows requires careful design.</h2>
              </div>
              <div>
                <p className={'font-intermedium text-base leading-[1.095] tracking-[-0.36px] text-[#3257B8]'}>Solution</p>
                <h2 className={`font-inter base text-white/80 tracking-[-1px] mt-[13px]`}>We redesigned product flows alongside backend restructuring to ensure user journeys accurately reflect underlying system logic while remaining intuitive and efficient. By aligning interface behavior with service capabilities, we reduced friction across workflows, improved operational clarity.</h2>
              </div>
            </div>

          </div>
          <div className='grid gap-[28px] lg:grid-cols-[42%_53%] justify-between mb-8'>

            <Tilt3D glare maxTilt={7}>
              <div className="overflow-hidden rounded-[20px]">
                <img
                  src="/images/assets/bg@terra-6.webp"
                  alt="Terraswitch dashboard flow"
                  className="h-[320px] w-full rounded-[16px] object-cover md:h-[386px]"
                />
              </div>
            </Tilt3D>
            <div className="md:h-[320px] w-full rounded-[16px] md:h-[386px] bg-[#03133B] pl-8 p-5">
              <div className='mb-8 md:my-6'>
                <p className={'font-intermedium text-base leading-[1.095] tracking-[-0.36px] text-[#3257B8]'}>Challenges</p>
                <h2 className={`font-intersemibold text-[18px] text-white tracking-[-1px] mt-[13px]`}>Scaling Performance in Legacy Architectures</h2>
                <h2 className={`font-inter base text-white/80 tracking-[-1px] mt-[13px]`}>Strengthening performance within legacy architectures is challenging. Many systems were not designed for scale. Tight coupling, unclear service boundaries, and manual processes introduce operational bottlenecks, slow development cycle</h2>
              </div>
              <div>
                <p className={'font-intermedium text-base leading-[1.095] tracking-[-0.36px] text-[#3257B8]'}>Solution</p>
                <h2 className={`font-inter base text-white/80 tracking-[-1px] mt-[13px]`}>We re-architect critical services, introduce modular boundaries, and implement scalable infrastructure patterns to improve system performance. This approach strengthens service separation, reduces operational bottlenecks, and enhances maintainability while ensuring ongoing operations remain stable,and uninterrupted</h2>
              </div>
            </div>
          </div>

        </div>
      </SectionShell>

      <Divider show={false} padding={{ enable: true, top: 'xl:pt-[3rem]', bottom: 'xl:pb-[3rem]' }} />

      {/* Key Project Features */}
      <SectionShell className="pb-[56px]">
        <TitleText text="Key Project's Feature" fontWeight='intersemibold' className={'section-title'} />
        <div className="mt-[22px] grid gap-[1rem] lg:grid-cols-2 lg:gap-[2.5rem]">
          <Tilt3D maxTilt={7} className='bg-[#0B1C47] md:h-[454px] h-fit md:pt-[2rem] pt-[1rem] md:pb-0 pb-[1rem] rounded-[1.25rem]'>
            <div className="w-8/12 mx-auto">
              <img
                src="/images/assets/img@lato-feat-1.webp"
                alt="Product design dashboard"
                className=" mx-auto rounded-[20px] object-cover md:h-[260px]"
              />
            </div>
            <div className='w-11/12 mx-auto'>
              <p className='font-intersemibold text-white text-[1.125rem] text-center mb-3'>Transaction Monitoring</p>
              <p className='font-inter text-white/70 text-base text-center'>Gain real-time visibility into every financial activity across your operations with intelligent tracking, anomaly detection, and audit-ready logs, ensuring transparency, control, and faster decision-making at scale.</p>
            </div>
          </Tilt3D>
          <Tilt3D maxTilt={7} className='bg-[#0B1C47] md:h-[454px]  rounded-[1.25rem]'>
            <div className="xl:w-9/12 mx-auto mask-b-from-50% mask-b-to-75% relative md:top-10 xl:left-0 lg:left-0 md:left-70 left-[22%] top-5 mt-1 overflow-hidden flex items-center">
              <div className="md:h-[350px]">
                <img
                  src="/images/assets/img@lato-feat-2.webp"
                  alt="Product design dashboard"
                  className="h-[200px] xl:w-6/12 lg:w-8/12 md:w-full mx-auto rounded-[20px] object-cover md:h-[260px] lg:h-auto"
                />

              </div>
            </div>
            <div className='w-11/12 mx-auto relative -top-[4rem]'>
              <p className='font-intersemibold text-white text-[1.125rem] text-center mb-3'>Room Management</p>
              <p className='font-inter text-white/70 text-base text-center'>Intelligently orchestrate room allocation, availability, and housekeeping in real time; eliminate booking conflicts and streamline guest flow, delivering seamless check-ins, optimized occupancy, and operational precision beyond traditional systems.</p>
            </div>
          </Tilt3D>
          <Tilt3D maxTilt={7} className='bg-[#0B1C47] md:h-[454px]  rounded-[1.25rem]'>
            <div className="w-9/12 mx-auto mask-b-from-50% mask-b-to-75% relative">
              <div className='xl:h-[350px] lg:h-[290px] md:h-[370px] relative xl:-top-3 lg:-top-1 md:3top-3 -top-3'>
                <img
                  src="/images/assets/img@lato-feat-3.webp"
                  alt="Product design dashboard"
                  className="h-[200px] w-full mx-auto rounded-[20px] object-cover md:h-[260px] lg:h-auto"
                />
              </div>
            </div>
            <div className='w-11/12 mx-auto relative md:-top-[5rem] -top-[2rem]'>
              <p className='font-intersemibold text-white text-[1.125rem] text-center mb-3'>Membership Subscription</p>
              <p className='font-inter text-white/70 text-base text-center'>Design and manage flexible membership plans with automated billing, benefits control, and cross-location validity, unlocking recurring revenue while delivering personalized guest experiences and long-term customer retention.</p>
            </div>
          </Tilt3D>
          <Tilt3D maxTilt={7} className='bg-[#0B1C47] md:h-[454px] rounded-[1.25rem]'>
            <div className="w-9/12 mx-auto mask-b-from-50% mask-b-to-75% relative xl:top-7 lg:top-10 md:top-7 top-10 xl:left-18 lg:left-14.5 md:left-40 left-[15%] mt-1 overflow-hidden flex items-center">
              <div className="xl:h-[350px] lg:h-[280px] md:h-[370px] ">
                <img
                  src="/images/assets/img@lato-feat-4.webp"
                  alt="Product design dashboard"
                  className="h-[200px] xl:w-8/12 lg:w-8/12 md:w-full x-auto rounded-[16px] object-cover md:h-[260px] xl:h-auto lg:h-auto"
                />

              </div>
            </div>
            <div className='w-10/12 mx-auto relative xl:-top-[4rem] lg:-top-[1.8rem] md:-top-[3.8rem] -top-[1.8rem]'>
              <p className='font-intersemibold text-white text-[1.125rem] text-center mb-3'>Inventory Management</p>
              <p className='font-inter text-white/70 text-base text-center'>Track, allocate, and optimize inventory across departments with precision, inking stock usage directly to operations, reducing waste, preventing shortages, and enabling data-driven procurement decisions in real time.</p>
            </div>
          </Tilt3D>

        </div>
      </SectionShell>

      <section className="relative bg-[url('/images/assets/bg@terra-conclusion.webp')] bg-cover bg-center bg-no-repeat min-h-[575px] flex items-center justify-center md:pb-[125px] pb-[3rem]">
        <SectionShell>
          <p className={sectionEyebrow}>Conclusion</p>
          <h2 className={`section-title mt-[14px]`}>Results</h2>
          <div className="mt-[52px] grid gap-[22px] xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-2">
            {
              results.map((item, index) => (
                <div key={item.title + index} className="min-h-[257px] rounded-[21.03px] px-[27px] py-[28px] bg-[url('/images/assets/bg@terra-results.webp')] bg-cover bg-center bg-no-repeat">
                  <TitleText text={item.title} fontWeight='interxbold' size='text-[1.25rem]' className="text-white mb-14" />
                  <p className="font-inter text-[17px] leading-[1.34] tracking-[-0.34px] text-[#D5DDF0]">{item.description}</p>
                </div>
              ))
            }
          </div>
        </SectionShell>
      </section>

      <section className="">
        <ProjectsPage />
      </section>

    </main>
  )
}

export default LatoniluxPage
