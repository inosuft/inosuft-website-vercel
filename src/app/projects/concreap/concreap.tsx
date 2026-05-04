'use client'
import Tilt3D from '@/components/ui/Tilt3D'
import Wrapper from '@/components/ui/Wrapper'
import TitleText from '@/components/Animations/TitleText'
import Divider from '@/components/ui/Divider'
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
]

const results = [
  { title: 'Universal learning', description: 'Centralized resources and low-cost programs remove barriers to entry, providing learners with organized, clear pathways to master new skills and achieve goals.' },
  { title: 'Clearer growth pathways', description: 'Well-designed, structured programs provide a logical framework that empowers individuals to navigate through specific, clearly defined stages of professional learning and sustainable career growth.' },
  { title: 'Centralized Growth Engine', description: 'A single, unified platform creates a seamless infrastructure for ongoing skill acquisition, peer-to-peer collaboration, and the architecting of long-term intellectual development.' },
]

const ConcreapPage = () => {

  const services = [
    'Branding',
    'Product Strategy',
    'Analytics & Reporting',
    'Platform Architecture',
    'UX & Product Design',
    'Learning Platform Development',
  ]
  return (
    <main className="overflow-hidden bg-[#01091E] text-white">
      {/* banner */}
      <section className="relative pb-[96px] pt-[7.5rem] lg:pb-[195px] lg:pt-[12rem] bg-[url('/images/assets/bg@terra-banner.webp')] bg-cover bg-center bg-no-repeat">

        <Wrapper both>
          <div className="relative mx-auto max-w-[1440px]">
            <h1 className="text-center font-interbold text-[1.8rem] leading-[1.095] tracking-[-0.8px] text-white md:text-[50px] md:tracking-[-1px]">
              Cultivating excellent minds through a unified learning ecosystem
            </h1>

            <div className="flex justify-center mt-[2rem]">
              <a
                href="https://concreap.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[58px] md:w-[118px] w-[290px] items-center justify-center rounded-[4px] bg-[linear-gradient(90deg,_#8F36F6_0%,_#5FC3E2_100%)] font-interbold text-[15px] text-white lg:w-[167px]"
              >
                View Live
              </a>
            </div>

            <Tilt3D className="mt-[56px] lg:mt-[88px]" glare maxTilt={5}>
              <div className="overflow-hidden rounded-[20px] bg-white">
                <img
                  src='../../../images/assets/bg@concreap-banner.webp'
                  alt="Concreap hero"
                  className="full-img"
                />
              </div>
            </Tilt3D>
          </div>
        </Wrapper>
      </section>

      {/* overview */}

      <SectionShell className="py-12 md:py-[118px]">
        <div className="grid gap-[48px] lg:grid-cols-[51%_47%] lg:justify-between">
          <div>
            <p className={'colored-text'}>Overview</p>
            <TitleText text='Cultivating excellent minds ecosystem' className={`section-title`} />

            <div className="md:pr-12">

              <p className={`section-body mt-[31px] text-white/90`}>
                Concreap is a platform designed to develop exceptional talent through structured education, programs, and knowledge resources. It brings together learning, content, career pathways, and community-driven initiatives into one ecosystem that helps individuals grow intellectually and professionally. By combining digital learning infrastructure with curated programs, Concreap creates a non-traditional pathway for nurturing top-tier talent across technology, innovation, and critical thinking. </p>

            </div>
          </div>

          <div className="grid gap-[24px] xl:grid-cols-2 lg:grid-cols-1 md:grid-cols-2 md:gap-[35px] lg:pt-[32px]">
            <div className="client">
              <p className="font-inter text-[18px] tracking-[-0.36px] text-[#728CD0]">
                Client:
              </p>
              <img
                src="/images/assets/concreap-colored-logo.svg"
                alt="Concreap"
                className="mt-2 w-[120px]"
              />
              <p className="mt-5 font-inter text-[18px] tracking-[-0.36px] text-[#728CD0]">
                Services:
              </p>
              <ul className="mt-[12px] list-disc space-y-[6px] pl-[24px] font-inter text-[17px] leading-[1.6] tracking-[-0.36px] text-white">
                {
                  services.map((item, index) => (
                    <li key={item + index}>{item}</li>
                  ))
                }
              </ul>
            </div>

            <div className="tech">
              <p className="font-inter text-[18px] tracking-[-0.36px] mb-5 text-[#728CD0]">
                Technologies:
              </p>
              <div className="mt-[12px] space-y-[1rem]">
                {techStack.map((item) => (
                  <div key={item.name} className="flex items-center gap-[12px]">
                    <img src={item.img} alt={item.name} className="h-[22px] w-[22px] rounded-[4px]" />
                    <p className="font-inter text-[15px] tracking-[-0.3px] text-white">
                      {item.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="md:mt-[80px] mt-12 grid gap-[28px] lg:grid-cols-2 lg:gap-[36px]">
          <Tilt3D maxTilt={7}>
            <article className="rounded-[20px] bg-[#10265E] p-[22px] md:h-[520px] flex items-center justify-center">
              <img
                src={'/images/assets/img@concreap-overview1.webp'}
                alt={'overview 1'}
                className="w-full object-cover md:h-[430px] lg:h-[475px] rounded-[4px] border-14 border-[#0C0835]/50"
              />
            </article>
          </Tilt3D>
          <Tilt3D maxTilt={7}>
            <article className="rounded-[20px] bg-[#10265E] p-[22px] md:h-[520px] flex items-center justify-center">
              <img
                src={'/images/assets/img@concreap-overview-2.webp'}
                alt={'overview 1'}
                className="w-full object-cover md:h-[430px] lg:h-[475px] rounded-[4px] border-14 border-[#0C0835]/50"
              />
            </article>
          </Tilt3D>
        </div>
      </SectionShell>

      {/* Client Request */}

      <SectionShell className="pb-[64px]">
        <div className='mb-10'>
          <TitleText text='Client Request &amp; Business Goals' className={`section-title mt-[13px] mb-7`} />
          <p className={`section-body mb-7`}>
            Concreap was created to address the lack of structured systems for nurturing exceptional talent. Traditional learning paths often lack clear progression, practical skill development, and cohesive platforms that connect education with real-world opportunities.
            The goal was to build a unified ecosystem that combines learning programs, content, and career pathways into one platform—enabling structured talent development for students, graduates, and professionals.
          </p>

          <p className='text-white text-[1.25rem] font-intersemibold mb-2'>Our Role</p>
          <p className={`section-body`}>
            We helped define Concreap as a scalable digital learning ecosystem. Our work focused on product strategy, platform architecture, and user experience design to support structured programs, knowledge delivery, and long-term platform growth.
          </p>

        </div>

        <div className="">
          <Tilt3D maxTilt={7}>
            <div className="">
              <img
                src="/images/assets/bg@concreap-request.webp"
                alt="Concreap request view"
                className="full-img rounded-[20px]"
              />
            </div>
          </Tilt3D>
        </div>
      </SectionShell>

      {/* Challenges */}

      <SectionShell className="md:pb-[84px] pb-6">
        <div>
          <TitleText text='Challenges and Solutions' className={`section-title mt-[13px] mb-7`} />
        </div>

        <div className="mt-[36px]">
          <div className='grid gap-[28px] lg:grid-cols-[53%_42%] justify-between mb-8 bg-[#03133B] rounded-[1.25rem]'>

            <div className="min-h-[320px] w-full md:min-h-[386px] pl-8 p-5">
              <div className='mb-8 mt-6'>
                <p className={'font-intermedium text-base leading-[1.095] tracking-[-0.36px] text-[#3257B8]'}>Challenges</p>
                <h2 className={`font-intersemibold text-[18px] text-white tracking-[-1px] mt-[13px]`}>Accessible Growth Infrastructure</h2>
                <p className={`font-inter base text-white/80 tracking-[-1px] mt-[13px]`}>Access to quality learning and development programs is often limited by high costs and inaccessible structures, making it difficult for many talented individuals to pursue meaningful growth opportunities.  Many platforms struggle with reconciliation accuracy, delayed settlements, and limited visibility into payment f</p>
              </div>
              <div>
                <p className={'font-intermedium text-base leading-[1.095] tracking-[-0.36px] text-[#3257B8]'}>Solution</p>
                <p className={`font-inter base text-white/80 tracking-[-1px] mt-[13px]`}>Concreap was designed to provide structured learning programs and knowledge resources at affordable fees, making high-quality education and talent development more accessible while maintaining strong learning standards and values. By centralizing transaction monitoring, settlement workflows, and wallet management, the platform improves financial visibility and operational efficiency.</p>
              </div>
            </div>
            <Tilt3D maxTilt={7}>
              <div className="overflow-hidden bg-[#031646] rounded-r-[1.25rem] md:rounded-bl-0 rounded-bl-[1.25rem]">
                <img
                  src="/images/assets/img@concreap-challenge1.webp"
                  alt="Concreap challenge 1"
                  className="h-[320px] w-full rounded-[20px] object-cover md:min-h-[386px]"
                />
              </div>
            </Tilt3D>

          </div>

          <div className='grid gap-[28px] lg:grid-cols-[53%_42%] justify-between mb-8 bg-[#03133B] rounded-[1.25rem] pb:0 pb-8'>

            <div className="md:min-h-[320px] w-full md:min-h-[386px] pl-8 p-5">
              <div className='mb-8 md:mt-6'>
                <p className={'font-intermedium text-base leading-[1.095] tracking-[-0.36px] text-[#3257B8]'}>Challenges</p>
                <h2 className={`font-intersemibold text-[18px] text-white tracking-[-1px] mt-[13px]`}>Cohesive Growth Architecture</h2>
                <h2 className={`font-inter base text-white/80 tracking-[-1px] mt-[13px]`}>Many learning initiatives operate in isolation, but by architecting a unified system, we transform fragmented resources into a cohesive infrastructure that provides clear, intentional pathways toward sustainable intellectual development and advanced, long-term professional mastery.</h2>
              </div>
              <div>
                <p className={'font-intermedium text-base leading-[1.095] tracking-[-0.36px] text-[#3257B8]'}>Solution</p>
                <h2 className={`font-inter base text-white/80 tracking-[-1px] mt-[13px]`}> We created a unified platform that connects programs, learning resources, and community initiatives into one ecosystem, enabling continuous development and a culture grounded in excellence, critical thinking, and strong values.</h2>
              </div>
            </div>
            <Tilt3D maxTilt={7}>
              <div className="overflow-hidden bg-[#031646] rounded-r-[1.25rem] md:rounded-bl-0 rounded-bl-[1.25rem]">
                <img
                  src="/images/assets/img@concreap-challenge-2.webp"
                  alt="Concreap challenge 1"
                  className="h-[320px] w-full rounded-[20px] object-cover md:min-h-[386px]"
                />
              </div>
            </Tilt3D>

          </div>

        </div>
      </SectionShell>

      {/* Product Design */}

      <SectionShell className="md:pb-[56px]">
        <TitleText text='Product Design' fontWeight='intersemibold' className={'section-title'} />
        <p className='font-inter text-white/70 text-[1.05rem] md:mb-22 mb-12'>Aligned with Concreap’s mission of cultivating excellent minds, the product design was approached as an ecosystem rather than isolated screens. We designed clear flows connecting programs, content, and community participation to ensure a structured, accessible, and consistent user experience.</p>
        <div className="mt-[22px] grid gap-[28px] lg:grid-cols-2 lg:gap-[36px]">
          <div className='bg-[url("/images/assets/bg@concreap-product.webp")] bg-cover bg-center bg-no-repeat rounded-[1.25rem]'>
            <img
              src="/images/assets/img@concreap-product-1.webp"
              alt="Product design dashboard"
              className="h-[300px] w-full rounded-[20px] object-cover md:h-[430px] md:h-[520px]"
            />
          </div>
          <div className='h-[300px] md:min-h-[520px] bg-[url("/images/assets/bg@concreap-product-2.webp")] bg-cover bg-center bg-no-repeat rounded-[1.25rem]'></div>
        </div>
      </SectionShell>

      <Divider show={false} padding={{ enable: true, top: 'pt-[2rem]', bottom: 'pb-[2rem]' }} />

      {/* Design Direction */}

      <SectionShell className="md:pb-[56px]">
        <TitleText text='Design Direction' fontWeight='intersemibold' className={'section-title'} />
        <p className='font-inter text-white/70 text-[1.05rem] mb-20'>Before refining the interface, we established a clear visual direction focused on clarity, accessibility, and structured learning. The design prioritizes simplicity and strong hierarchy to help users easily navigate programs, content, and learning resources.Accessibility was a key focus throughout this stage. From the outset, the design needed to be inherently accessible, ensuring usability for all users. This requirement introduced certain constraints on visual choices, guiding the design team toward solutions that balanced creativity with inclusivity.</p>
        <div className="mt-[22px] grid gap-[28px] lg:grid-cols-2 lg:gap-[30px] bg-[#0B1C47] rounded-[1.25rem] md:min-h-[516px] md:px-12 px-5 md:py-10 py-5">
          <Tilt3D maxTilt={7} className='md:mt-[2rem]'>
            <div className='bg-[#0C0835]/50 rounded-[12px] p-2.5'>
              <img
                src="/images/assets/img@concreap-dir-1.webp"
                alt="Product design dashboard"
                className="h-[300px] w-full rounded-[6px] object-cover md:h-[340px] lg:h-[340px]"
              />
            </div>
          </Tilt3D>
          <Tilt3D maxTilt={7}>
            <div className='bg-[#0C0835]/50 rounded-[12px] p-2.5'>
              <img
                src="/images/assets/img@concreap-dir-2.webp"
                alt="Product design dashboard"
                className="h-[300px] w-full rounded-[6px] object-cover md:h-[340px] lg:h-[340px]"
              />
            </div>
          </Tilt3D>
        </div>
      </SectionShell>

      <Divider show={false} padding={{ enable: true, top: 'pt-[2rem]', bottom: 'pb-[2rem]' }} />

      {/* UI Design */}

      <SectionShell className="md:pb-[56px]">
        <TitleText text='UI Design' fontWeight='intersemibold' className={'section-title'} />
        <div className="space-y-5 mb-20">
          <p className='font-inter text-white/80 text-[1.05rem]'>Once the core was set, we designed the interface for users, from merchants to partners. We focused on clear views of transaction history, wallet balances, and compliance alerts.</p>
          <p className='font-inter text-white/80 text-[1.05rem]'>By working closely with the engineering team, we made sure the design was built to handle real data without slowing down. The result is a simple, high-performance dashboard that makes managing complex finance feel intuitive.</p>
        </div>
        <div className="mt-[22px] grid md:grid-cols-2 grid-cols-1 md:gap-x-[2rem] gap-y-5 md:gap-[36px]">
          <Tilt3D maxTilt={7}>
            <img
              src="/images/assets/img@concreap-ui-1.webp"
              alt="Product design dashboard"
              className="h-[300px] w-full rounded-[20px] object-cover md:h-[30vh] xl:h-[446px] lg:h-[30vh]"
            />
          </Tilt3D>
          <Tilt3D maxTilt={7}>
            <img
              src="/images/assets/img@concreap-ui-2.webp"
              alt="Ui design phone flow"
              className="h-[300px] w-full rounded-[16px] object-cover md:h-[30vh] xl:h-[446px] lg:h-[30vh]"
            />
          </Tilt3D>
          <Tilt3D maxTilt={7} className='col-span-2'>
            <img
              src="/images/assets/img@concreap-ui-3.webp"
              alt="Ui design phone flow"
              className="h-[300px] w-full rounded-[16px] object-cover md:h-[430px] lg:h-[40vh]"
            />
          </Tilt3D>
          <Tilt3D maxTilt={7} className='col-span-2'>
            <img
              src="/images/assets/img@concreap-ui-4.webp"
              alt="Ui design phone flow"
              className="h-[300px] w-full rounded-[16px] object-cover md:h-[430px] lg:h-[40vh]"
            />
          </Tilt3D>
        </div>
      </SectionShell>

      <Divider show={false} padding={{ enable: true, top: 'md:pt-[3rem]', bottom: 'pb-[3rem]' }} />

      {/* Key Project Features */}
      <SectionShell className="">

        <TitleText text="Key Project's Feature" fontWeight='intersemibold' className={'section-title'} />

        <div className="mt-[22px] grid lg:grid-cols-2 gap-16 justify-between items-center">

          <div className='md:w-11/12 xl:order-1 order-1'>
            <h2 className={`font-intersemibold text-[18px] text-white tracking-[-0.5px] mt-[13px] mb-6`}>Structured Learning Programs</h2>
            <p className={`font-inter base text-white/80 tracking-[-0.5px] leading-loose`}>By architecting curated programs with modular progression stages, we have structured activities into discrete development goals, establishing a high-resolution framework that facilitates guided, step-by-step participation across all initiatives to ensure learners navigate a granular, logical pathway from foundational concepts to advanced professional expertise within a robust, unified growth ecosystem.</p>
          </div>

          <Tilt3D maxTilt={7} className='bg-[#12174D] rounded-[1.25rem] xl:order-2 lg:order-2 md:order-2 order-2'>
            <div className="xl:w-10/12 mx-auto mask-b-from-50% mask-b-to-70% relative xl:top-10 lg:top-13 md:top-15 top-0 overflow-hidden flex items-center">
              <div className="md:h-[422px] md:w-full">
                <img
                  src="/images/assets/img@concreap-feat-1.webp"
                  alt="Product design dashboard"
                  className="md:h-[200px] w-full mx-auto rounded-[20px] object-cover md:h-[460px] xl:h-auto lg:h-[340px]"
                />

              </div>
            </div>
          </Tilt3D>

          <Tilt3D maxTilt={7} className='bg-[#12174D] rounded-[1.25rem] xl:order-3 lg:order-4 md:order-4 order-4'>
            <div className="w-10/12 mx-auto mask-b-from-50% mask-b-to-70% relative xl:top-10 lg:top-17 md:top-10 overflow-hidden flex items-center">
              <div className="md:h-[422px] h-[300px] md:w-full">
                <img
                  src="/images/assets/img@concreap-feat-2.webp"
                  alt="Product design dashboard"
                  className="md:h-[200px] w-full mx-auto rounded-[20px] object-cover md:h-[860px] lg:h-auto"
                />

              </div>
            </div>
          </Tilt3D>

          <div className='md:w-11/12 xl:order-4 lg:order-3 md:order-3 order-3'>
            <h2 className={`font-intersemibold text-[18px] text-white tracking-[-0.5px] mt-[13px] mb-6`}>Accessible Learning Ecosystem</h2>
            <p className={`font-inter base text-white/80 tracking-[-0.5px] leading-loose`}>By centralizing every resource into one affordable hub, we have replaced fragmented, high-cost hurdles with a clear growth system, making it simple for anyone to access organized content and continuous opportunities for development without the usual financial or navigational stress, ensuring that high-quality learning is finally within reach for every aspiring professional looking to build a better future.</p>
          </div>

          <div className='md:w-11/12 md:order-5 order-5'>
            <h2 className={`font-intersemibold text-[18px] text-white tracking-[-0.5px] mt-[13px] mb-6`}>Performance Tracking</h2>
            <p className={`font-inter base text-white/80 tracking-[-0.5px] leading-loose`}>Our performance architecture is pivotal to talent development, transforming abstract progress into granular data points. Within a unified dashboard, users can audit their growth through real-time metrics, verifiable badges, and skill-specific milestones, providing a high-resolution view of their trajectory and ensuring every effort is architected into a quantifiable professional advantage.</p>
          </div>

          <Tilt3D maxTilt={7} className='bg-[#12174D] rounded-[1.25rem] md:order-6 order-6'>
            <div className="w-10/12 mx-auto mask-b-from-50% mask-b-to-70% relative xl:top-10 lg:top-17 md:top-10 overflow-hidden flex items-center">
              <div className="md:h-[422px] h-[300px] md:w-full">
                <img
                  src="/images/assets/img@concreap-feat-3.webp"
                  alt="Product design dashboard"
                  className="md:h-[200px] w-full mx-auto rounded-[20px] object-cover md:h-[360px] lg:h-auto"
                />

              </div>
            </div>
          </Tilt3D>

        </div>

      </SectionShell>

      <Divider show={false} padding={{ enable: true, top: 'md:pt-[3rem]', bottom: 'pb-[3rem]' }} />

      <section className="relative bg-[url('/images/assets/bg@terra-conclusion.webp')] bg-cover bg-center bg-no-repeat min-h-[575px] flex items-center justify-center md:pb-[125px] pb-[3rem]">
        <SectionShell>
          <p className={sectionEyebrow}>Conclusion</p>
          <h2 className={`section-title mt-[14px]`}>Results</h2>
          <div className="mt-[52px] grid gap-[22px] xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-2">
            {
              results.map((item, index) => (
                <div key={item.title + index} className="min-h-[257px] rounded-[21.03px] px-[27px] py-[28px] bg-[url('/images/assets/bg@terra-results.webp')] bg-cover bg-center bg-no-repeat">
                  <TitleText text={item.title} fontWeight='interxbold' size='text-[1.2rem]' className="text-white mb-14" />
                  <p className="font-inter text-base leading-[1.34] tracking-[-0.34px] text-[#D5DDF0]">{item.description}</p>
                </div>
              ))
            }
          </div>
        </SectionShell>
      </section>

      <Divider show={false} padding={{ enable: true, top: 'xl:pt-[3rem]', bottom: 'xl:pb-[3rem]' }} />

      <SectionShell className="border-b border-[#061333] py-[2rem] md:py-[4rem]">
        <h2 className={`section-title`}>Key Improvement</h2>
        <p className={`section-body mt-[32px] md:max-w-[1220px]`}>
          Concreap is a non-traditional ecosystem designed to build excellent minds through research and innovation. By moving away from standard classroom theory, we provide a digital platform where students and professionals access practical training, expert mentorship, and clear career paths. The result is a community-driven space where learning is affordable, unconventional, and built to solve real-world problems.
          <br />
          <br />
          By combining accessible education, curated content, and value-driven development, the platform creates an environment where individuals can grow intellectually and professionally while participating in a broader culture of learning and innovation.
        </p>

        <div className="mt-[44px] flex justify-center lg:mt-[56px]">
          <a
            href="https://www.concreap.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[58px] xl:w-[118px] lg:w-6/12 md:w-6/12 w-full items-center justify-center rounded-[4px] bg-[linear-gradient(90deg,_#8F36F6_0%,_#5FC3E2_100%)] font-interbold text-[15px] text-white"
          >
            View Live
          </a>
        </div>
      </SectionShell>

      <section className="">
        <ProjectsPage />
      </section>

    </main>
  )
}

export default ConcreapPage
