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
  { title: '2× faster skill evaluation', description: 'Evaluate skills twice as fast through structured assessments and real-world tasks that deliver accurate, practical, and measurable capability validation.' },
  { title: 'Visible Career Progression', description: 'By architecting skill analytics and structured roadmaps, the platform transforms abstract effort into measurable career data, providing high-resolution visibility into professional progression.' },
  { title: 'Improved Workforce Insights', description: 'By mapping individual competencies, businesses gain a high-resolution audit of team strengths, pinpointing exact skill gaps to optimize organizational growth trajectories. ' },
]

const PacitudePage = () => {

  const services = [
    'Product Strategy',
    'UX Research',
    'Product Design',
    'System Architecture',
    'Platform Development',
  ]

  return (
    <main className="overflow-hidden bg-[#01091E] text-white">
      {/* banner */}
      <section className="relative pb-[96px] pt-[7.5rem] lg:pb-[195px] lg:pt-[12rem] bg-[url('/images/assets/bg@terra-banner.webp')] bg-cover bg-center bg-no-repeat">

        <Wrapper both>
          <div className="relative mx-auto max-w-[1440px]">
            <h1 className="text-center font-interbold text-[1.8rem] leading-[1.095] tracking-[-0.8px] text-white md:text-[50px] md:tracking-[-1px]">
              Pacitude
            </h1>
            <p className="mx-auto mt-[23px] max-w-[615px] text-center font-inter text-lg leading-loose tracking-[-0.32px] text-white">
              Pacitude is a structured talent-growth and capability intelligence platform designed to bring intentionality to learning and workforce development.
            </p>
            <div className="flex justify-center mt-[2rem]">
              <a
                href="https://pacitude.com/"
                className="inline-flex h-[58px] md:w-[118px] w-[290px] items-center justify-center rounded-[4px] bg-[linear-gradient(90deg,_#8F36F6_0%,_#5FC3E2_100%)] font-interbold text-[15px] text-white lg:w-[167px]"
              >
                View Live
              </a>
            </div>

            <Tilt3D className="mt-[56px] lg:mt-[88px]" glare maxTilt={5}>
              <div className="overflow-hidden rounded-[20px] bg-white">
                <img
                  src='../../../images/assets/bg@pacitude-banner.webp'
                  alt="Latonilux hero"
                  className="full-img"
                />
              </div>
            </Tilt3D>
          </div>
        </Wrapper>
      </section>

      {/* overview */}

      <SectionShell className="py-12 md:py-[118px]">
        <div className="grid gap-[48px] lg:grid-cols-[47%_48%] lg:justify-between">
          <div>
            <p className={'colored-text'}>Overview</p>
            <TitleText text='Cultivating excellent minds  ecosystem' className={`section-title`} />

            <div className="md:pr-12">

              <p className={`section-body mt-[31px] text-white/90`}>
                Pacitude is a structured talent-growth and capability intelligence platform designed to bring intentionality to learning and workforce development. It connects Assessments, Roadmaps, Tasks, and Analytics into a unified system that enables measurable skill progression. By automating validation, tracking performance trends, and aligning growth with defined milestones, Pacitude transforms fragmented learning efforts into a data-driven development journey for both individuals and organizations.
              </p>

            </div>
          </div>

          <div className="grid xl:grid-cols-2 lg:grid-cols-1 md:grid-cols-2 md:gap-[35px] gap-6 md:pt-[32px]">

            <div className="rounded-[10px] border border-[#1349C5] bg-transparent px-[20px] h-fit py-6 flex flex-col justify-center">
              <p className="font-inter text-[18px] tracking-[-0.36px] text-[#728CD0]">
                Client:
              </p>
              <img
                src="/images/assets/pacitude-logo-white.svg"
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

            <div className="rounded-[10px] border border-[#1349C5] bg-transparent px-[20px] h-fit py-6 flex flex-col justify-center xl:mt-16">
              <p className="font-inter text-[18px] tracking-[-0.36px] text-[#728CD0] mb-6">
                Technologies:
              </p>
              <div className="md:mt-[12px] space-y-[1rem]">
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

        <div className="md:mt-[80px] mt-6 grid gap-[28px] lg:grid-cols-2 lg:gap-[36px]">
          <Tilt3D maxTilt={7}>
            <div className="rounded-[20px] bg-[#10265E] p-[22px] md:h-[520px] flex items-center justify-center">
              <div className="rounded-[4px] bg-white/50 p-2.5 border border-white">
                <img
                  src={'/images/assets/img@pacitude-overview-1.webp'}
                  alt={'overview 1'}
                  className="w-full object-cover md:h-[250px] lg:h-[328px] rounded-[4px]"
                />
              </div>
            </div>
          </Tilt3D>
          <Tilt3D maxTilt={7}>
            <div className="rounded-[20px] bg-[#10265E] p-[22px] md:h-[520px] flex items-center justify-center">
              <div className="rounded-[4px] bg-white/50 p-2.5 border border-white">
                <img
                  src={'/images/assets/img@pacitude-overview-2.webp'}
                  alt={'overview 1'}
                  className="w-full object-cover md:h-[330px] lg:h-[429px] rounded-[4px]"
                />
              </div>
            </div>
          </Tilt3D>
        </div>
      </SectionShell>

      {/* Client Request */}

      <SectionShell className="pb-[64px]">
        <div className='mb-10'>
          <TitleText text='Client Request &amp; Business Goals' className={`section-title mt-[13px] mb-7`} />
          <p className={`section-body mb-7`}>
            When conceptualizing Pacitude, the primary challenge was fragmented talent development and the lack of measurable growth systems. Traditional learning environments often fail to provide structured validation, clear progression paths, or visibility into real workforce capabilities. Pacitude was designed to solve this by introducing a unified growth framework. The platform brings assessments, tasks, learning roadmaps, and analytics into a single structured system, ensuring every activity contributes to measurable skill progression and actionable capability insights for both talents and organisations.
          </p>

          <p className='text-white text-[1.25rem] font-intersemibold mb-2'>Our Role</p>
          <p className={`section-body`}>
            We defined Pacitude as a modular, intelligence-driven growth engine built on structured validation and analytics. From product architecture to UX strategy, the emphasis was on clarity, scalability, and measurable outcomes. By aligning technical architecture with user-centered design principles, we established a foundation that supports intentional learning, workforce visibility, and long-term platform evolution.
          </p>

        </div>

        <div className="">
          <Tilt3D maxTilt={7}>
            <div className="">
              <img
                src="/images/assets/img@pacitude-client.webp"
                alt="Pacitude view"
                className="full-img rounded-[20px]"
              />
            </div>
          </Tilt3D>
        </div>
      </SectionShell>

      {/* Challenges */}

      <SectionShell className="md:pb-[84px]">
        <div>
          <TitleText text='Challenges and Solutions' className={`section-title mt-[13px] mb-7`} />
        </div>

        <div className="mt-[36px]">
          <div className='grid gap-[28px] xl:grid-cols-[53%_42%] justify-between mb-8 bg-[#03133B] rounded-[1.25rem] min-h-[390px] md:pb-0 pb-12'>

            <div className="h-[320px] w-full md:h-full pl-8 p-5">
              <div className='mb-8 mt-6'>
                <p className={'font-intermedium text-base leading-[1.095] tracking-[-0.36px] text-[#3257B8]'}>Challenges</p>
                <h2 className={`font-intersemibold text-[18px] text-white tracking-[-1px] mt-[13px]`}> Structuring growth within fragmented learning paths</h2>
                <p className={`font-inter base text-white/80 tracking-[-1px] mt-[13px]`}>Talents often rely on scattered resources, inconsistent mentorship, and generic courses. This leads to unclear progression and weak skill validation, making it difficult to measure real competence or sustain intentional growth.</p>
              </div>
              <div>
                <p className={'font-intermedium text-base leading-[1.095] tracking-[-0.36px] text-[#3257B8]'}>Solution</p>
                <p className={`font-inter base text-white/80 tracking-[-1px] mt-[13px]`}>Pacitude introduces a unified growth loop connecting assessments, roadmaps, tasks, and analytics. By aligning validation checkpoints with skill tracking, it transforms scattered learning into a structured, milestone-driven development system.</p>
              </div>
            </div>
            <Tilt3D glare maxTilt={7}>
              <div className="bg-[#031646] rounded-r-[1.25rem] h-full flex items-center md:px-0 px-8 xl:py-0 lg:py-10 md:py-6 py-4">
                <img
                  src="/images/assets/img@pacitude-challenge-1.webp"
                  alt="Pacitude challenge 1"
                  className="md:h-[320px] xl:w-8/12 mx-auto rounded-[20px] object-fit md:h-[328px]"
                />
              </div>
            </Tilt3D>

          </div>

          <div className='grid gap-[28px] xl:grid-cols-[53%_42%] justify-between mb-8 bg-[#03133B] rounded-[1.25rem] min-h-[390px] md:pb-0 pb-12'>

            <div className="xl:h-[320px] w-full md:h-full pl-8 p-5">
              <div className='mb-8 mt-6'>
                <p className={'font-intermedium text-base leading-[1.095] tracking-[-0.36px] text-[#3257B8]'}>Challenges</p>
                <p className={`font-intersemibold text-[18px] text-white tracking-[-1px] mt-[13px]`}>Turning skill evaluation into actionable development.</p>
                <p className={`font-inter base text-white/80 tracking-[-1px] mt-[13px]`}>Traditional assessments often produce scores without clear guidance on what to improve next. This leaves talents unsure how to translate results into practical learning direction or real skill development.</p>
              </div>
              <div>
                <p className={'font-intermedium text-base leading-[1.095] tracking-[-0.36px] text-[#3257B8]'}>Solution</p>
                <p className={`font-inter base text-white/80 tracking-[-1px] mt-[13px]`}>Pacitude connects assessment outcomes to AI-generated roadmaps and real-world tasks. Results feed into GrowthCore analytics, turning static scores into clear next steps and measurable skill progression.</p>
              </div>
            </div>
            <Tilt3D maxTilt={7}>
              <div className="bg-[#031646] rounded-r-[1.25rem] h-full flex items-center md:px-0 px-8 xl:py-0 lg:py-6 md:py-6 py-4">
                <img
                  src="/images/assets/img@pacitude-challenge-2.webp"
                  alt="Pacitude challenge 2"
                  className="h-[320px] xl:w-10/12 mx-auto rounded-[20px] object-fit md:h-[243px]"
                />
              </div>
            </Tilt3D>

          </div>

        </div>
      </SectionShell>

      <Divider show={false} padding={{ enable: true, top: 'pt-[2rem]', bottom: 'pb-[2rem]' }} />

      {/* UI Design */}

      <SectionShell className="md:pb-[56px]">
        <TitleText text='UI Design' fontWeight='intersemibold' className={'section-title'} />
        <div className="space-y-5 mb-20">
          <p className='font-inter text-white/80 text-[1.05rem]'>With the design direction established, we created detailed interfaces across Pacitude’s core modules: Assessments, Roadmaps, Tasks, and Analytics. Each screen was structured to support smooth transitions across the growth workflow while maintaining clarity and consistency.</p>
          <p className='font-inter text-white/80 text-[1.05rem]'>Due to Pacitude’s modular and AI-driven architecture, design decisions were refined through close collaboration with engineering. This ensured feasibility while preserving a cohesive, scalable interface aligned with Pacitude’s measurable growth framework.</p>
        </div>
        <div className="md:mt-[22px] grid md:grid-cols-2 grid-cols-1 md:gap-x-[2rem] gap-y-5 md:gap-[36px]">
          <Tilt3D maxTilt={7}>
            <img
              src="/images/assets/img@pacitude-ui-1.webp"
              alt="Product design dashboard"
              className="h-[300px] w-full rounded-[20px] object-cover md:h-[30vh] xl:h-[446px] lg:h-[30vh]"
            />
          </Tilt3D>
          <Tilt3D maxTilt={7}>
            <img
              src="/images/assets/img@pacitude-ui-2.webp"
              alt="Ui design phone flow"
              className="h-[300px] w-full rounded-[16px] object-cover md:h-[30vh] xl:h-[446px] lg:h-[30vh]"
            />
          </Tilt3D>
          <Tilt3D maxTilt={7} className='col-span-2'>
            <img
              src="/images/assets/img@pacitude-ui-3.webp"
              alt="Ui design phone flow"
              className="h-[300px] w-full rounded-[16px] object-cover md:h-[430px] lg:h-[90vh]"
            />
          </Tilt3D>
          <Tilt3D maxTilt={7} className='col-span-2'>
            <img
              src="/images/assets/img@pacitude-ui-4.webp"
              alt="Ui design phone flow"
              className="h-[300px] w-full rounded-[16px] object-cover md:h-[430px] lg:h-[90vh]"
            />
          </Tilt3D>
        </div>
      </SectionShell>

      <Divider show={false} padding={{ enable: true, top: 'pt-[3rem]', bottom: 'pb-[3rem]' }} />

      {/* Key Project Features */}
      <SectionShell className="">

        <TitleText text="Key Project's Feature" fontWeight='intersemibold' className={'section-title'} />

        <div className="mt-[22px] grid md:grid-cols-2 grid-cols-1 gap-16 justify-between items-center">

          <div className='md:w-11/12 md:order-1 order-1'>
            <h2 className={`font-intersemibold text-[18px] text-white tracking-[-0.5px] mt-[13px] mb-6`}>Assessments</h2>
            <p className={`font-inter base text-white/80 tracking-[-0.5px] leading-loose`}>Evaluate skills with structured, AI-powered assessments designed across careers, fields, and difficulty levels. Each assessment reveals strengths, exposes skill gaps, and generates detailed performance breakdowns. With timed attempts, anti-cheat controls, and historical tracking, Pacitude ensures every result is accurate, measurable, and actionable for continuous growth.</p>
          </div>

          <Tilt3D maxTilt={7} className='bg-[#12174D] rounded-[1.25rem] md:order-2 order-2'>
            <div className="w-10/12 w-fit mx-auto mask-b-from-50% mask-b-to-70% relative xl:top-10 lg:top-18 md:top-10 overflow-hidden flex items-center">
              <div className="xl:h-[422px] md:h-[320px] lg:h-[350px]">
                <img
                  src="/images/assets/img@pacitude-feat-1.webp"
                  alt="Product design dashboard"
                  className="h-[200px] w-full mx-auto rounded-[20px] object-cover md:h-[220px] xl:h-auto lg:h-[350px]"
                />

              </div>
            </div>
          </Tilt3D>

          <Tilt3D maxTilt={7} className='bg-[#12174D] rounded-[1.25rem] md:order-3 order-4'>
            <div className="w-10/12 mx-auto mask-b-from-50% mask-b-to-70% relative xl:top-10 lg:top-18 md:top-15 overflow-hidden flex items-center">
              <div className="xl:h-[422px] md:h-[350px] lg:h-[350px]">
                <img
                  src="/images/assets/img@pacitude-feat-2.webp"
                  alt="Product design dashboard"
                  className="h-[200px] w-full mx-auto rounded-[20px] object-cover md:h-[220px] xl:h-auto lg:h-[350px]"
                />

              </div>
            </div>
          </Tilt3D>

          <div className='md:w-11/12 md:order-4 order-3'>
            <h2 className={`font-intersemibold text-[18px] text-white tracking-[-0.5px] mt-[13px] mb-6`}>Tasks</h2>
            <p className={`font-inter base text-white/80 tracking-[-0.5px] leading-loose`}>Work on real-world tasks that simulate actual industry challenges. Submit projects, code, or deliverables and receive AI-powered feedback alongside expert reviews. Tasks are structured with deadlines, milestones, and scoring, enabling talents to validate skills practically while building a portfolio of proven, high-quality work.</p>
          </div>

          <div className='md:w-11/12 md:order-5 order-5'>
            <h2 className={`font-intersemibold text-[18px] text-white tracking-[-0.5px] mt-[13px] mb-6`}>Personalized Roadmaps</h2>
            <p className={`font-inter base text-white/80 tracking-[-0.5px] leading-loose`}>Follow AI-generated, milestone-based learning paths tailored to your career goals. Each roadmap breaks down complex growth into structured steps, combining resources, tasks, and validation assessments. Progress is tracked automatically, ensuring every milestone completed moves you closer to mastery with clarity and intentional direction.</p>
          </div>

          <Tilt3D maxTilt={7} className='bg-[#12174D] rounded-[1.25rem] overflow-hidden md:order-6 order-6'>
            <div className="w-10/12 mx-auto  relative xl:top-5 lg:top-10 md:top-10 overflow-hidden flex items-center">
              <div className="xl:h-[422px] md:h-[350px] lg:h-[350px]">
                <img
                  src="/images/assets/img@pacitude-feat-3.webp"
                  alt="Product design dashboard"
                  className="h-[250px] w-full mx-auto rounded-[20px] object-cover md:h-[260px] xl:h-auto lg:h-[350px]"
                />

              </div>
            </div>
          </Tilt3D>


          <Tilt3D maxTilt={7} className='bg-[#12174D] rounded-[1.25rem] md:order-7 order-8'>
            <div className="w-10/12 mx-auto mask-b-from-50% mask-b-to-70% relative xl:top-10 lg:top-18 md:top-15 overflow-hidden flex items-center">
              <div className="xl:h-[422px] md:h-[390px] lg:h-[350px]">
                <img
                  src="/images/assets/img@pacitude-feat-4.webp"
                  alt="Product design dashboard"
                  className="h-[200px] w-full mx-auto rounded-[20px] object-cover md:h-[220px] xl:h-auto lg:h-[350px]"
                />

              </div>
            </div>
          </Tilt3D>

          <div className='w-11/12 md:order-8 order-7'>
            <h2 className={`font-intersemibold text-[18px] text-white tracking-[-0.5px] mt-[13px] mb-6`}>Gamified Learning Experience</h2>
            <p className={`font-inter base text-white/80 tracking-[-0.5px] leading-loose`}>Stay motivated with a dynamic gamification system that rewards every action. Earn points, unlock badges, maintain streaks, and climb leaderboards as you complete assessments, tasks, and milestones. Pacitude transforms growth into a rewarding journey, reinforcing consistency, engagement, and long-term skill development through measurable progression.</p>
          </div>


        </div>

      </SectionShell>

      <Divider show={false} padding={{ enable: true, top: 'pt-[3rem]', bottom: 'pb-[3rem]' }} />

      {/* Results */}
      <section className="relative bg-[url('/images/assets/bg@terra-conclusion.webp')] bg-cover bg-center bg-no-repeat min-h-[575px] flex items-center justify-center">
        <SectionShell>
          <p className={sectionEyebrow}>Conclusion</p>
          <h2 className={`section-title mt-[14px]`}>Results</h2>
          <div className="mt-[52px] grid gap-[22px] lg:grid-cols-3">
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

      {/* Key Improvements */}
      <SectionShell className="border-b border-[#061333] py-12 md:py-[125px]">
        <h2 className={`section-title max-w-[801px]`}>Key Improvement</h2>
        <p className={`section-body mt-[32px] max-w-[1220px]`}>
          Pacitude delivers a unified platform for skill assessment, practical validation, and career development. By combining assessments, tasks, analytics, and AI-driven roadmaps, it transforms how talent growth is measured and developed. The result is a system where individuals understand their capabilities, organizations gain workforce insight, and learning becomes structured and measurable.
        </p>

        <div className="mt-[44px] flex justify-center lg:mt-[56px]">
          <a
            href="https://pacitude.com/"
            target='_blank'
            rel="noopener noreferrer"
            className="inline-flex h-[58px] xl:w-[118px] lg:w-6/12 md:w-6/12 w-full items-center justify-center rounded-[4px] bg-[linear-gradient(90deg,_#8F36F6_0%,_#5FC3E2_100%)] font-interbold text-[15px] text-white lg:w-[167px]"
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

export default PacitudePage
