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
  { title: 'Faster Integration', description: 'Unified APIs enable developers to quickly integrate payments, wallets, and settlements into their applications, reducing complexity and allowing businesses to launch financial features in minutes.' },
  { title: 'Reliable Infrastructure', description: 'Highly scalable micro service architecture ensures reliable transaction processing, high availability, and system resilience across payment, wallet, and settlement services.' },
  { title: 'Operational Transparency', description: 'Real-time monitoring, reconciliation, and analytics provide businesses with complete visibility into transactions, balances, and settlement performance.' },
]

const VacepayPage = () => {
  return (
    <main className="overflow-hidden bg-[#01091E] text-white">
      {/* banner */}
      <section className="relative xl:pt-[10.5rem] lg:pt-[15rem] md:pt-[12rem] md:pb-[195px] md:pt-[8rem] pt-[8rem] bg-[url('/images/assets/bg@terra-banner.webp')] bg-cover bg-center bg-no-repeat">

        <Wrapper both>
          <div className="relative mx-auto max-w-[1440px]">
            <h1 className="md:max-w-10/12 w-full mx-auto md:text-center font-interbold text-[1.8rem] leading-[1.095] tracking-[-0.8px] text-white md:text-[50px] md:tracking-[-1px]">
              Vacepay
            </h1>
            <p className="mx-auto mt-[23px] max-w-[615px] text-center font-inter text-[16px] leading-[1.095] tracking-[-0.32px] text-white">
              Unifying payment, compliance, and settlement complexity
            </p>
            <div className="flex justify-center mt-[2rem]">
              <a
                href="https://vacepay.com/"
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
                  src='/images/assets/img@vace-banner.webp'
                  alt="Vacepay hero"
                  className="full-img"
                />
              </div>
            </Tilt3D>
          </div>
        </Wrapper>
      </section>

      {/* overview */}

      <SectionShell className="py-[4rem] md:py-[118px]">
        <div className="grid md:gap-[48px] lg:grid-cols-[47%_48%] lg:justify-between">
          <div>
            <p className={'colored-text'}>Overview</p>
            <TitleText text='Unifying payment, compliance, and settlement complexity' className={`section-title`} />

            <p className={`section-body mt-[31px] text-white/90`}>
              Vacepay is a unified, API-first financial infrastructure platform that helps developers, fintechs, and enterprises build and scale payments across Africa. It combines multi-rail payment routing, wallets, KYC/KYB, AML monitoring, automated settlements, and real-time analytics into a single modular system, secure, observable, and built for scale.
            </p>
          </div>

          <div className="grid gap-[1rem] xl:grid-cols-2 lg:grid-cols-1 md:grid-cols-2 md:gap-[35px] lg:pt-[32px]">
            <div className="rounded-[10px] border border-[#1349C5] bg-transparent px-[20px] h-fit flex flex-col justify-center py-6">
              <p className="font-inter text-[18px] tracking-[-0.36px] text-[#728CD0]">
                Client:
              </p>
              <img
                src="/images/assets/vace-logo.webp"
                alt="Vacepay"
                className="mt-2 w-[120px]"
              />
              <p className="mt-6 font-inter text-[18px] tracking-[-0.36px] text-[#728CD0]">
                Services:
              </p>
              <ul className="mt-[12px] list-disc space-y-[6px] pl-[22px] font-inter text-[15px] leading-[1.6] tracking-[-0.36px] text-white">
                {
                  services.map((item, index) => (
                    <li key={item + index}>{item}</li>
                  ))
                }
              </ul>
            </div>

            <div className="rounded-[10px] border border-[#1349C5] bg-transparent px-[20px] h-fit flex flex-col justify-center xl:mt-16 py-6">
              <p className="font-inter text-[18px] tracking-[-0.36px] text-[#728CD0]">
                Technologies:
              </p>
              <div className="mt-[12px] space-y-[1rem] mb-4">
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

        <div className="mt-12 md:mt-[80px] grid gap-[28px] lg:grid-cols-2 lg:gap-[36px]">
          <Tilt3D maxTilt={7}>
            <div className="rounded-[20px] bg-[#10265E] p-[22px] xl:h-[520px] lg:h-[30vh] md:h-[520px] h-[300px] flex items-center bg-[url('/images/assets/img@vace-overview.webp')] bg-cover bg-center bg-no-repeat"></div>
          </Tilt3D>
          <Tilt3D maxTilt={7}>
            <div className="rounded-[20px] bg-[#10265E] p-[22px] xl:h-[520px] lg:h-[30vh] md:h-[520px] h-[300px] flex items-center bg-[url('/images/assets/img@vace-overview-2.webp')] bg-cover bg-center bg-no-repeat"></div>
          </Tilt3D>
        </div>
      </SectionShell>

      {/* Client Request */}

      <SectionShell className="md:pb-[64px] pb-12">
        <div className='mb-10'>
          <TitleText text='Client Request &amp; Business Goals' className={`section-title mt-[13px] mb-7`} />
          <p className={`section-body mb-7`}>
            Vacepay set out to build its financial infrastructure platform with the aim of unifying payments, wallets, compliance, and settlements into a single scalable platform. The existing ecosystem was fragmented, with multiple PSP integrations, manual reconciliation, and limited real-time visibility.
            Through product and architecture discovery, the team designed an API-first micro service platform that simplifies payment orchestration while meeting strict regulatory and security standards.
          </p>
          <p className={`section-body mb-7`}>
            The platform also introduced intelligent routing, automated AML checks, double-entry ledger integrity, and real-time analytics to support fintechs and digital businesses at scale.
          </p>

          <p className='text-white text-[1.25rem] font-intersemibold mb-2'>Our Role</p>
          <p className={`section-body`}>
            We architected Vacepay’s core infrastructure, covering payment orchestration, wallet management, compliance automation, and analytics. A modular, event-driven framework was designed using secure APIs and observable services. The result is a unified financial backbone that delivers performance, transparency, and operational control.
          </p>

        </div>

        <Tilt3D>
          <div className='xl:h-screen h-[40vh] bg-[url("/images/assets/img@vace-client.webp")] bg-cover bg-center bg-no-repeat rounded-[1.25rem]'></div>
        </Tilt3D>
      </SectionShell>

      {/* Challenges */}

      <SectionShell className="md:pb-[84px] pb-4">
        <div>
          <TitleText text='Challenges and Solutions' className={`section-title mt-[13px] mb-7`} />
        </div>

        <div className="mt-[36px]">
          <div className='grid gap-[28px] lg:grid-cols-[42%_53%] justify-between mb-8'>
            <Tilt3D maxTilt={7}>
              <img
                src="/images/assets/img@vace-challenge-1.webp"
                alt="Vacepay dashboard flow"
                className="h-[320px] w-full rounded-[20px] object-cover md:h-[386px]"
              />
            </Tilt3D>
            <div className="md:h-[320px] w-full rounded-[16px] md:h-[386px] bg-[#03133B] pl-8 p-5">
              <div className='mb-8 md:mt-6'>
                <p className={'font-intermedium text-base leading-[1.095] tracking-[-0.36px] text-[#3257B8]'}>Challenges</p>
                <h2 className={`font-intersemibold text-[18px] text-white tracking-[-1px] mt-[13px]`}>Orchestrating multiple payment providers reliably.</h2>
                <p className={`font-inter base text-white/80 tracking-[-1px] mt-[13px]`}>Vacepay needed to integrate diverse PSPs, banks, and regional payment rails while maintaining consistent performance and uptime. Managing routing logic, failover handling, and settlement accuracy across providers introduced operational complexity.</p>
              </div>
              <div>
                <p className={'font-intermedium text-base leading-[1.095] tracking-[-0.36px] text-[#3257B8]'}>Solution</p>
                <p className={`font-inter base text-white/80 tracking-[-1px] mt-[13px]`}>We implemented a modular provider adapter framework with dynamic routing rules managed through ControlSphere. Real-time latency metrics and SLA scoring informed routing decisions, ensuring high availability, optimized costs, and seamless failover without service disruption.</p>
              </div>
            </div>

          </div>
          <div className='grid gap-[28px] lg:grid-cols-[42%_53%] justify-between mb-8'>

            <Tilt3D glare maxTilt={7}>
              <div className="overflow-hidden rounded-[20px]">
                <img
                  src="/images/assets/img@vace-challenge-2.webp"
                  alt="Terraswitch dashboard flow"
                  className="h-[320px] w-full rounded-[16px] object-cover md:h-[386px]"
                />
              </div>
            </Tilt3D>
            <div className="md:h-[320px] w-full rounded-[16px] md:h-[386px] bg-[#03133B] pl-8 p-5">
              <div className='mb-8 md:mt-6'>
                <p className={'font-intermedium text-base leading-[1.095] tracking-[-0.36px] text-[#3257B8]'}>Challenges</p>
                <h2 className={`font-intersemibold text-[18px] text-white tracking-[-1px] mt-[13px]`}>Embedding compliance without slowing transactions.</h2>
                <p className={`font-inter base text-white/80 tracking-[-1px] mt-[13px]`}>Strict AML/KYC requirements require real-time screening across every transaction. The difficulty was enforcing regulatory controls without introducing latency or degrading user experience.</p>
              </div>
              <div>
                <p className={'font-intermedium text-base leading-[1.095] tracking-[-0.36px] text-[#3257B8]'}>Solution</p>
                <p className={`font-inter base text-white/80 tracking-[-1px] mt-[13px]`}>We integrated ComplyX directly into the transaction lifecycle using hybrid gRPC and RabbitMQ flows. High-risk events trigger automated case creation and fund locking while compliant transactions proceed within</p>
              </div>
            </div>
          </div>

        </div>
      </SectionShell>

      {/* Research Process */}

      <SectionShell className="relative mb-20">
        <TitleText text='Research Process' className={`section-title mt-[13px] mb-7`} />
        <h2 className={`text-base mt-[14px]`}>
          We studied how money moves through Vacepay to find the smoothest path for users. Our team audited the system to remove friction and restructured the data to make it more logical. By mapping out simple user flows for complex transactions, we ensured the platform is both powerful for developers and easy for businesses to navigate.          </h2>
        <div className="process">
          <div className="process-card">
            <Icon size={32} type='feather' name='file-text' className="icon" />
            <p className="info">Documentation Analysis</p>
          </div>
          <div className="process-card">
            <Icon size={32} type='polio' name='doc-search' className="icon" />
            <p className="info">UX Audit</p>
          </div>
          <div className="process-card">
            <Icon size={32} type='polio' name='git-fork' className="icon" />
            <p className="info">Information Architecture</p>
          </div>
          <div className="process-card">
            <Icon size={32} type='feather' name='activity' className="icon" />
            <p className="info">User Flow</p>
          </div>
        </div>
      </SectionShell>

      {/* Product Design */}

      <SectionShell className="md:pb-[56px]">
        <TitleText text='Product Design' fontWeight='intersemibold' className={'section-title'} />
        <p className='font-inter text-white/70 text-[1.05rem] md:mb-22 mb-12'>To accelerate delivery, we anchored design decisions on the finalized service architecture rather than abstract wireframes. The information structure of PayFlow, VaultNexus, ComplyX, and TrueData directly informed navigation, role-based views, and dashboard segmentation.</p>
        <div className="mt-[22px] grid gap-[28px] lg:grid-cols-2 lg:gap-[36px]">
          <Tilt3D glare maxTilt={7}>
            <img
              src="/images/assets/img@vace-prod-1.webp"
              alt="Product design dashboard"
              className="h-[300px] w-full rounded-[20px] object-cover md:h-[430px] lg:h-[520px]"
            />
          </Tilt3D>
          <Tilt3D glare maxTilt={7}>
            <img
              src="/images/assets/img@vace-prod-2.webp"
              alt="Product design phone flow"
              className="h-[300px] w-full rounded-[16px] object-cover md:h-[430px] lg:h-[520px]"
            />
          </Tilt3D>
        </div>
      </SectionShell>

      <Divider show={false} padding={{ enable: true, top: 'pt-[2rem]', bottom: 'pb-[2rem]' }} />

      {/* Design Direction */}

      <SectionShell className="md:pb-[56px]">
        <TitleText text='Design Direction' fontWeight='intersemibold' className={'section-title'} />
        <p className='font-inter text-white/70 text-[1.05rem] mb-20'>Before refining visual systems, we defined a clear direction centered on trust, clarity, and performance. Financial infrastructure demands confidence, so the interface prioritizes legibility, structured data hierarchy, and minimal friction.
          Accessibility and operational transparency guided every decision. Color, spacing, and typography reinforce system states (success, pending, flagged, and reconciled), enabling users to interpret complex financial information quickly and accurately.
        </p>
        <Tilt3D>
          <div className='xl:h-screen h-[35vh] bg-[url("/images/assets/img@vace-dir.webp")] bg-cover bg-center bg-no-repeat rounded-[1.25rem]'></div>
        </Tilt3D>
      </SectionShell>

      <Divider show={false} padding={{ enable: true, top: 'pt-[2rem]', bottom: 'pb-[2rem]' }} />

      {/* UI Design */}

      <SectionShell className="md:pb-[56px]">
        <TitleText text='UI Design' fontWeight='intersemibold' className={'section-title'} />
        <div className="space-y-5 mb-20">
          <p className='font-inter text-white/80 text-[1.05rem]'>With the infrastructure defined, interfaces were designed for operators, merchants, and partners. Screens focused on transaction visibility, wallet balances, reconciliation status, and compliance alerts.</p>
          <p className='font-inter text-white/80 text-[1.05rem]'>Close collaboration between product, engineering, and governance teams ensured interfaces aligned with backend constraints while remaining clear and usable, resulting in intuitive, data-rich operational dashboards</p>
        </div>
        <div className="mt-[22px] grid md:grid-cols-2 grid-cols-1 md:gap-x-[2rem] gap-y-5">
          <Tilt3D maxTilt={7}>
            <img
              src="/images/assets/img@vace-ui-1.webp"
              alt="Product design dashboard"
              className="h-[300px] w-full rounded-[20px] object-cover md:h-[30vh] xl:h-[446px] lg:h-[30vh]"
            />
          </Tilt3D>
          <Tilt3D maxTilt={7}>
            <img
              src="/images/assets/img@vace-ui-2.webp"
              alt="Ui design phone flow"
              className="h-[300px] w-full rounded-[16px] object-cover md:h-[30vh] xl:h-[446px] lg:h-[30vh]"
            />
          </Tilt3D>
          <Tilt3D maxTilt={7}>
            <img
              src="/images/assets/img@vace-ui-3.webp"
              alt="Ui design phone flow"
              className="h-[300px] w-full rounded-[16px] object-cover md:h-[30vh] xl:h-[446px] lg:h-[30vh]"
            />
          </Tilt3D>
          <Tilt3D maxTilt={7}>
            <img
              src="/images/assets/img@vace-ui-4.webp"
              alt="Ui design phone flow"
              className="h-[300px] w-full rounded-[16px] object-cover md:h-[30vh] xl:h-[446px] lg:h-[30vh]"
            />
          </Tilt3D>
          <Tilt3D maxTilt={7} className='col-span-2'>
            <img
              src="/images/assets/img@vace-ui-4.webp"
              alt="Ui design phone flow"
              className="h-[300px] w-full rounded-[16px] object-cover md:h-[430px] lg:h-[40vh]"
            />
          </Tilt3D>
        </div>
      </SectionShell>

      <Divider show={false} padding={{ enable: true, top: 'pt-[3rem]', bottom: 'pb-[3rem]' }} />

      {/* Key Project Features */}
      <SectionShell className="md:pb-[56px] pb-12">
        <TitleText text="Key Project's Feature" fontWeight='intersemibold' className={'section-title'} />
        <div className="mt-[22px] grid gap-[1rem] lg:grid-cols-2 lg:gap-[2.5rem]">

          <Tilt3D maxTilt={7} className='bg-[#0B1C47] md:h-[454px] pt-[2rem] rounded-[1.25rem]'>
            <div className="xl:w-9/12 w-full mx-auto mask-b-from-50% mask-b-to-75% relative top-1 md:left-0 left-[33%] mt-1 overflow-hidden flex items-center">
              <div className="xl:h-[350px] md:h-[300px] lg:h-[350px] md:w-full">
                <img
                  src="/images/assets/img@vace-feat-1.webp"
                  alt="Product design dashboard"
                  className="h-[240px] md:w-6/12 lg:w-8/12 mx-auto rounded-[20px] object-cover md:h-[300px] lg:h-auto"
                />
              </div>
            </div>

            <div className='w-11/12 mx-auto relative md:-top-[5.3rem] -top-[2rem]'>
              <p className='font-intersemibold text-white text-[1.125rem] text-center mb-3'>Wallet Management</p>
              <p className='font-inter text-white/70 text-base text-center'>Businesses need clear visibility into balances and transaction flows across payment channels. We built unified wallets with real-time monitoring and structured ledgers.</p>
            </div>
          </Tilt3D>
          <Tilt3D maxTilt={7} className='bg-[#0B1C47] md:h-[454px]  rounded-[1.25rem]'>
            <div className="xl:w-9/12 mx-auto mask-b-from-50% mask-b-to-65% relative top-8 xl:left-0 lg:left-0 md:left-47 left-[20%] mt-1 overflow-hidden flex items-center">
              <div className="xl:h-[350px] md:h-[400px] h-[270px]">
                <img
                  src="/images/assets/img@vace-feat-2.webp"
                  alt="Product design dashboard"
                  className="h-[200px] xl:w-10/12 lg:w-10/12 w-full mx-auto rounded-[20px] object-cover md:h-[360px] lg:h-auto"
                />
              </div>
            </div>

            <div className='w-11/12 mx-auto relative xl:-top-[3rem] lg:-top-[5.5rem] md:-top-[5.5rem] -top-[2rem]'>
              <p className='font-intersemibold text-white text-[1.125rem] text-center mb-3'>Settlement & Reconciliation</p>
              <p className='font-inter text-white/70 text-base text-center'>Implemented automated settlement workflows and reconciliation tools to ensure accurate financial tracking across payment providers.</p>
            </div>
          </Tilt3D>
          <Tilt3D maxTilt={7} className='bg-[#0B1C47] md:h-[454px] rounded-[1.25rem]'>
            <div className="xl:w-9/12 mx-auto mask-b-from-50% mask-b-to-75% relative top-8 xl:left-0 lg:left-0 md:left-39 left-[25%] mt-1 overflow-hidden flex items-center">
              <div className="md:h-[350px] h-[270px]">
                <img
                  src="/images/assets/img@vace-feat-3.webp"
                  alt="Product design dashboard"
                  className="h-[200px] xl:w-11/12 mx-auto rounded-[20px] object-cover md:h-[460px] lg:h-auto"
                />
              </div>
            </div>
            <div className='w-11/12 mx-auto relative -top-[3rem]'>
              <p className='font-intersemibold text-white text-[1.125rem] text-center mb-3'>Transactions & Chargebacks</p>
              <p className='font-inter text-white/70 text-base text-center'>Built centralized transaction monitoring with status tracking, reporting, and simplified dispute and chargeback management workflows.</p>
            </div>
          </Tilt3D>
          <Tilt3D maxTilt={7} className='bg-[#0B1C47] md:h-[454px]  rounded-[1.25rem]'>
            <div className="xl:w-9/12 mx-auto mask-b-from-50% mask-b-to-75% relative top-8 xl:left-0 lg:left-0 md:left-0 left-0 mt-1 overflow-hidden flex items-center">
              <div className="md:h-[350px] h-[230px] md:w-full">
                <img
                  src="/images/assets/img@vace-feat-4.webp"
                  alt="Product design dashboard"
                  className="h-fit xl:w-full w-9/12 mx-auto rounded-[20px] object-cover md:h-[260px] lg:h-auto"
                />
              </div>
            </div>
            <div className='w-10/12 mx-auto relative md:-top-[4rem] -top-[2rem]'>
              <p className='font-intersemibold text-white text-[1.125rem] text-center mb-3'>Payment Links</p>
              <p className='font-inter text-white/70 text-base text-center'>Enabled instant payment link generation, multi-channel sharing, and secure hosted checkout for simple business payment acceptance.</p>
            </div>
          </Tilt3D>

        </div>

      </SectionShell>

{/* Results */}
      <section className="relative bg-[url('/images/assets/bg@terra-conclusion.webp')] bg-cover bg-center bg-no-repeat min-h-[575px] flex items-center justify-center xl:pb-0 lg:pb-12 md:pb-12 ">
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

      <SectionShell className="border-b border-[#061333] py-12 xl:py-[125px]">
        <h2 className={`section-title max-w-[801px]`}>Key Improvement</h2>
        <p className={`section-body mt-[32px] max-w-[1220px]`}>
          Vacepay provides a unified financial infrastructure for modern digital payments.
          By combining payment orchestration, wallet management, compliance, and analytics into a single platform, it removes the complexity of integrating multiple financial services.
          <br />
          <br />
          Businesses gain real-time transaction visibility and scalable infrastructure to build and grow financial products faster.
        </p>

        <div className="mt-[44px] flex justify-center lg:mt-[56px]">
          <a
            href="https://vacepay.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[58px] xl:w-[118px] lg:w-6/12 md:w-6/12 w-full items-center justify-center rounded-[4px] bg-[linear-gradient(90deg,_#8F36F6_0%,_#5FC3E2_100%)] font-interbold text-[15px] text-white lg:w-[167px]"
          >
            View Live
          </a>
        </div>
      </SectionShell>

      <section className="xl:py-[125px]">
        <ProjectsPage />
      </section>

    </main>
  )
}

export default VacepayPage
