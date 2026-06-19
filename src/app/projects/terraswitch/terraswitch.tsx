'use client'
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
  { title: '2x increase in user efficiency', description: 'Businesses can process and monitor payments more efficiently through centralized transaction monitoring and streamlined workflows across the platform.' },
  { title: 'Improved settlement', description: 'Automated settlement workflows provide clearer financial visibility, helping businesses track payment flows and settlements with greater accuracy.' },
  { title: 'Reduced reconciliation complexity', description: 'Automation reduces manual reconciliation work, simplifying payment operations and improving overall operational control for merchants.' },
]

const TerraswitchPage = () => {
  return (
    <main className="overflow-hidden bg-[#01091E] text-white">
      {/* banner */}
      <section className="relative pb-[96px] pt-[7.5rem] lg:pb-[195px] lg:pt-[8rem] bg-[url('/images/assets/bg@terra-banner.webp')] bg-cover bg-center bg-no-repeat">

        <Wrapper both>
          <div className="relative mx-auto max-w-[1440px]">
            <h1 className="text-center font-interbold text-[40px] leading-[1.095] tracking-[-0.8px] text-white md:text-[50px] md:tracking-[-1px]">
              Terraswitch
            </h1>
            <p className="mx-auto mt-[23px] max-w-[615px] text-center font-inter text-[16px] leading-[1.095] tracking-[-0.32px] text-white">
              An award wining fintech platform with premium design, seamless
              functionality and intelligent UX.
            </p>

            <Tilt3D className="mt-[56px] lg:mt-[88px]" maxTilt={5}>
              <div className="overflow-hidden rounded-[20px] bg-white">
                <img
                  src='../../../images/assets/bg@terra-1.webp'
                  alt="Terraswitch hero"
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

            <TitleText text='Overcoming all GRC challenges in one place' className={`section-title`} />

            <p className={`section-body mt-[31px] text-white/90`}>
              The collaborative governance, risk, and compliance (GRC)
              assessment platform that helps the entire organization come
              together to enhance cybersecurity. It automates complex risk
              management tasks to improve data collection, risk identification,
              and regulatory compliance. Isora is trusted by information
              security teams at over 20% of high research activity universities
              (R1) in the United States.
            </p>
          </div>

          <div className="grid gap-[24px] xl:grid-cols-2 lg:grid-cols-2 md:grid-cols-2 md:gap-[35px] lg:pt-[32px]">
            <div className="rounded-[10px] border border-[#1349C5] bg-transparent px-[20px] h-fit py-6 flex flex-col justify-center">
              <p className="font-inter text-[18px] tracking-[-0.36px] text-[#728CD0]">
                Client:
              </p>
              <img
                src="/images/assets/icon@terra-colored-logo.svg"
                alt="Terraswitch"
                className="mt-2 w-[120px]"
              />
              <p className="mt-6 font-inter text-[18px] tracking-[-0.36px] text-[#728CD0]">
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
              <p className="font-inter text-[18px] tracking-[-0.36px] text-[#728CD0]">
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

        <div className="mt-[80px] grid gap-[28px] lg:grid-cols-2 lg:gap-[36px]">
          <Tilt3D maxTilt={7}>
            <article className="rounded-[20px] bg-[#10265E] p-[22px] md:h-[520px] flex items-center">
              <div className=" bg-[#10265E]">
                <img
                  src={'/images/assets/bg@terra-2.webp'}
                  alt={'Business account onboarding'}
                  className="w-full object-cover md:h-[430px] lg:h-[320px] rounded-[20px]"
                />
              </div>
            </article>
          </Tilt3D>
          <Tilt3D maxTilt={7}>
            <article className="rounded-[20px] bg-[#10265E] p-[22px] md:h-[520px] overflow-hidden">
              <div className="bg-[url('/images/assets/bg@terra-3.webp')] bg-cover bg-center rounded-[20px] bg-no-repeat md:h-[500px] h-[270px] relative -left-5"></div>
            </article>
          </Tilt3D>
        </div>
      </SectionShell>

      {/* Client Request */}

      <SectionShell className="pb-[64px]">
        <div className='mb-10'>
          <TitleText text='Client Request &amp; Business Goals' className={`section-title mt-[13px] mb-7`} />
          <p className={`section-body mb-7`}>
            Terraswitch needed a web product that would instantly communicate
            trust, simplify payment operations, and give merchants a clearer
            path through account onboarding, payment collection, and business
            management. The experience had to feel premium while still making
            complex payment workflows easy to understand and act on.
          </p>

          <p className='text-white text-[1.25rem] font-intersemibold mb-2'>Our Role</p>
          <p className={`section-body`}>
            We architected the core infrastructure for Terraswitch, from payment routing and wallet management to automated compliance and real-time data. We built a fast, modular framework using secure APIs and event-driven services. The result is a powerful financial backbone that allows fintechs and digital brands to scale across Africa with performance, transparency, and ease
          </p>

        </div>

        <div className="">
          <Tilt3D maxTilt={7}>
            <div className="">
              <img
                src="/images/assets/bg@terra-4.webp"
                alt="Terraswitch checkout mobile view"
                className="full-img rounded-[20px]"
              />
            </div>
          </Tilt3D>
        </div>
      </SectionShell>

      {/* Challenges */}

      <SectionShell className="pb-[84px]">
        <div>
          <TitleText text='Challenges and Solutions' className={`section-title mt-[13px] mb-7`} />
        </div>

        <div className="mt-[36px]">

          <div className='grid gap-[28px] xl:grid-cols-[42%_53%] justify-between mb-8'>

            <Tilt3D maxTilt={7}>
              <div className="overflow-hidden rounded-[20px]">
                <img
                  src="/images/assets/bg@terra-5.webp"
                  alt="Terraswitch dashboard flow"
                  className="h-full w-full rounded-[20px] object-cover md:h-[420px]"
                />
              </div>
            </Tilt3D>

            <div className="h-fit w-full rounded-[16px] xl:min-h-[386px] bg-[#03133B] pl-8 p-5">

              <div className='mb-8 md:my-6'>
                <p className={'font-intermedium text-base leading-[1.095] tracking-[-0.36px] text-[#3257B8]'}>Challenges</p>
                <h2 className={`font-intersemibold text-[18px] text-white tracking-[-1px] mt-[13px]`}>Enhancing usability within a legacy backend.</h2>
                <h2 className={`font-inter base text-white/80 tracking-[-1px] mt-[13px]`}>Payment infrastructure often involves fragmented systems, making it difficult for businesses to manage transactions, settlements, and disputes efficiently. Many platforms struggle with reconciliation accuracy, delayed settlements, and limited visibility into payment flows.</h2>
              </div>

              <div>
                <p className={'font-intermedium text-base leading-[1.095] tracking-[-0.36px] text-[#3257B8]'}>Solution</p>
                <h2 className={`font-intersemibold text-[18px] text-white tracking-[-1px] mt-[13px]`}>Enhancing usability within a legacy backend.</h2>
                <h2 className={`font-inter base text-white/80 tracking-[-1px] mt-[13px]`}>Terraswitch was designed as a unified payment infrastructure platform that simplifies how businesses process payments, manage settlements, and handle disputes. By centralizing transaction monitoring, settlement workflows, and wallet management, the platform improves financial visibility and operational efficiency.</h2>
              </div>

            </div>

          </div>

          <div className='grid gap-[28px] xl:grid-cols-[42%_53%] justify-between mb-8'>

            <Tilt3D maxTilt={7}>
              <div className="md:overflow-hidden rounded-[20px]">
                <img
                  src="/images/assets/bg@terra-6.webp"
                  alt="Terraswitch dashboard flow"
                  className="h-[320px] w-full rounded-[16px] object-cover md:h-[386px]"
                />
              </div>
            </Tilt3D>
            <div className="h-full w-full rounded-[16px] xl:h-[386px] bg-[#03133B] pl-8 p-5">
              <div className='mb-8 md:my-6'>
                <p className={'font-intermedium text-base leading-[1.095] tracking-[-0.36px] text-[#3257B8]'}>Challenges</p>
                <h2 className={`font-intersemibold text-[18px] text-white tracking-[-1px] mt-[13px]`}>Building for scale</h2>
                <h2 className={`font-inter base text-white/80 tracking-[-1px] mt-[13px]`}>As payment platforms scale, processing large volumes of transactions without performance degradation becomes challenging. Systems must maintain speed, reliability, and consistency even during peak transaction periods.</h2>
              </div>
              <div>
                <p className={'font-intermedium text-base leading-[1.095] tracking-[-0.36px] text-[#3257B8]'}>Solution</p>
                <h2 className={`font-intersemibold text-[18px] text-white tracking-[-1px] mt-[13px]`}>Enhancing usability within a legacy backend.</h2>
                <h2 className={`font-inter base text-white/80 tracking-[-1px] mt-[13px]`}>Terraswitch uses a scalable, event-driven infrastructure that supports high transaction throughput while maintaining reliability and low latency. This ensures the platform can handle growing transaction volumes without compromising performance.</h2>
              </div>
            </div>
          </div>

        </div>
      </SectionShell>

      {/* Research Process */}

      <SectionShell className=" mb-20">
        <TitleText text='Research Process' className={`section-title mt-[13px] mb-7`} />
        <h2 className={`text-base mt-[14px]`}>
          We studied how money moves through Terraswitch to find the smoothest path for users. Our team audited the system to remove friction and restructured the data to make it more logical. By mapping out simple user flows for complex transactions, we ensured the platform is both powerful for developers and easy for businesses to navigate.        </h2>
        <div className="process">
          <div className="process-card text-center">
            <Icon size={32} type='feather' name='file-text' className="icon" />
            <p className="info">Documentation Analysis</p>
          </div>
          <div className="process-card text-center">
            <Icon size={32} type='polio' name='doc-search' className="icon" />
            <p className="info">UX Audit</p>
          </div>
          <div className="process-card text-center">
            <Icon size={32} type='polio' name='git-fork' className="icon" />
            <p className="info">Information Architecture</p>
          </div>
          <div className="process-card text-center">
            <Icon size={32} type='feather' name='activity' className="icon" />
            <p className="info">User Flow</p>
          </div>
        </div>
      </SectionShell>

      {/* Product Design */}

      <SectionShell className="pb-[56px]">
        <TitleText text='Product Design' fontWeight='intersemibold' className={'section-title'} />
        <p className='font-inter text-white/70 text-[1.05rem] mb-22'>To speed up delivery, we based design decisions on the core service architecture. The structure of the platform, handling payments, secure wallets, compliance, and real-time data, directly shaped the navigation, user roles, and dashboard layouts. This ensured the interface was built to match the way the technology actually works.</p>
        <div className="mt-[22px] grid gap-[28px] lg:grid-cols-2 lg:gap-[36px]">
          <Tilt3D maxTilt={7}>
            <img
              src="/images/assets/bg@terra-prod1.webp"
              alt="Product design dashboard"
              className="h-[300px] w-full rounded-[20px] object-cover md:h-[430px] lg:h-[520px]"
            />
          </Tilt3D>
          <Tilt3D maxTilt={7}>
            <img
              src="/images/assets/bg@terra-prod2.webp"
              alt="Product design phone flow"
              className="h-[300px] w-full rounded-[16px] object-cover md:h-[430px] lg:h-[520px]"
            />
          </Tilt3D>
        </div>
      </SectionShell>

      <Divider show={false} padding={{ enable: true, top: 'pt-[2rem]', bottom: 'pb-[2rem]' }} />

      {/* Design Direction */}

      <SectionShell className="pb-[56px]">
        <TitleText text='Design Direction' fontWeight='intersemibold' className={'section-title'} />
        <p className='font-inter text-white/70 text-[1.05rem] mb-3'>We focused on three things: trust, clarity, and speed. Financial tools must feel secure, so we built a clean interface that’s easy to read and fast to use.</p>
        <p className='font-inter text-white/70 text-[1.05rem] mb-20'>Every detail, from colors to fonts, was chosen to show exactly what’s happening with your money. Whether a payment is successful, pending, or flagged, you’ll see it clearly and can act instantly without the stress.</p>
        <div className="mt-[22px] grid md:gap-[28px] gap-[3rem] lg:grid-cols-2 md:gap-[30px] bg-[#0B1C47] rounded-[1.25rem] md:min-h-[516px] h-fit md:px-12 px-6 md:py-10 py-5">
          <Tilt3D maxTilt={7} className='mt-[2rem]'>
            <p className='font-intersemibold text-white text-[1.25rem] text-center mb-2'>1st Iteration</p>
            <div className='border border-white/50 bg-[#636e89] rounded-[12px] p-2.5'>
              <img
                src="/images/assets/bg@terra-dash.webp"
                alt="Product design dashboard"
                className="h-[300px] w-full rounded-[6px] object-cover md:h-[340px] lg:h-[340px]"
              />
            </div>
          </Tilt3D>
          <Tilt3D maxTilt={7}>
            <p className='font-intersemibold text-white text-[1.25rem] text-center mb-2'>2nd Iteration</p>
            <div className='border border-white/50 bg-[#636e89] rounded-[12px] p-2.5'>
              <img
                src="/images/assets/bg@terra-dash2.webp"
                alt="Product design dashboard"
                className="h-[300px] w-full rounded-[6px] object-cover md:h-[340px] lg:h-[340px]"
              />
            </div>
          </Tilt3D>
        </div>
      </SectionShell>

      <Divider show={false} padding={{ enable: true, top: 'pt-[2rem]', bottom: 'pb-[2rem]' }} />

      {/* UI Design */}

      <SectionShell className="pb-[56px]">

        <TitleText text='UI Design' fontWeight='intersemibold' className={'section-title'} />

        <div className="space-y-5 mb-20">
          <p className='font-inter text-white/80 text-[1.05rem]'>Once the core was set, we designed the interface for users, from merchants to partners. We focused on clear views of transaction history, wallet balances, and compliance alerts.</p>
          <p className='font-inter text-white/80 text-[1.05rem]'>By working closely with the engineering team, we made sure the design was built to handle real data without slowing down. The result is a simple, high-performance dashboard that makes managing complex finance feel intuitive.</p>
        </div>

        <div className="mt-[22px] grid md:grid-cols-2 grid-cols-1 md:gap-[36px] gap-y-[2rem]">
          <Tilt3D maxTilt={7}>
            <img
              src="/images/assets/img@terra-ui-design1.webp"
              alt="Product design dashboard"
              className="h-[300px] w-full rounded-[20px] object-cover md:h-[30vh] xl:h-[446px] lg:h-[40vh]"
            />
          </Tilt3D>
          <Tilt3D maxTilt={7}>
            <img
              src="/images/assets/img@terra-ui-design2.webp"
              alt="Ui design phone flow"
              className="h-[300px] w-full rounded-[16px] object-cover md:h-[30vh] xl:h-[446px] lg:h-[40vh]"
            />
          </Tilt3D>
          <Tilt3D maxTilt={7} className='col-span-2'>
            <img
              src="/images/assets/img@terra-ui-design3.webp"
              alt="Ui design phone flow"
              className="h-[300px] w-full rounded-[16px] object-cover md:h-[40vh] xl:h-[90vh] lg:h-[40vh]"
            />
          </Tilt3D>
        </div>
      </SectionShell>

      <Divider show={false} padding={{ enable: true, top: 'md:pt-[3rem]', bottom: 'md:pb-[3rem]' }} />

      {/* Key Project Features */}
      <SectionShell className="pb-[56px]">

        <TitleText text="Key Project's Feature" fontWeight='intersemibold' className={'section-title'} />

        <div className="mt-[22px] grid gap-[1rem] lg:grid-cols-2 lg:gap-[2.5rem]">

          <Tilt3D maxTilt={7} className='bg-[#0B1C47] md:h-[454px] pt-[2rem] rounded-[1.25rem] pb-0 pb-[1rem]'>
            <div className="w-8/12 mx-auto mb-11">
              <img
                src="/images/assets/img@terra-kpf1.webp"
                alt="Product design dashboard"
                className="h-[150px] mx-auto rounded-[20px] object-cover md:h-[260px] lg:h-[220px]"
              />
            </div>
            <div className='w-11/12 mx-auto'>
              <p className='font-intersemibold text-white text-[1.125rem] text-center mb-3'>Payment Processing Infrastructure</p>
              <p className='font-inter text-white/70 text-base text-center'>The team designed a scalable payment processing system capable of handling high transaction volumes with secure integrations across multiple payment channels.</p>
            </div>
          </Tilt3D>

          <Tilt3D maxTilt={7} className='bg-[#0B1C47] md:h-[454px]  rounded-[1.25rem]'>
            <div className="w-9/12 mx-auto mask-b-from-50% mask-b-to-75% relative mt-1">
              <img
                src="/images/assets/img@terra-kpf2.png"
                alt="Product design dashboard"
                className="h-[200px] w-full mx-auto rounded-[20px] object-cover xl:h-[260px] lg:h-[300px] md:h-[300px]"
              />
            </div>
            <div className='w-11/12 mx-auto relative xl:-top-[5rem] -top-[2rem]'>
              <p className='font-intersemibold text-white text-[1.125rem] text-center mb-3'>Automated Settlement & Reconciliation</p>
              <p className='font-inter text-white/70 text-base text-center'>Implemented automated settlement workflows and reconciliation tools to ensure accurate financial tracking across payment providers.</p>
            </div>
          </Tilt3D>

          <Tilt3D maxTilt={7} className='bg-[#0B1C47] md:h-[454px]  rounded-[1.25rem]'>
            <div className="md:w-9/12 mx-auto mask-b-from-50% mask-b-to-75% relative mt-5">
              <img
                src="/images/assets/img@terra-kpf3.webp"
                alt="Product design dashboard"
                className="md:h-[200px] w-full mx-auto rounded-[20px] object-cover xl:h-[260px] lg:h-[300px] md:h-[300px]"
              />
            </div>
            <div className='w-11/12 mx-auto relative xl:-top-[3rem] -top-[1.5rem]'>
              <p className='font-intersemibold text-white text-[1.125rem] text-center mb-3'>Transaction Monitoring & Chargeback Management</p>
              <p className='font-inter text-white/70 text-base text-center'>Developed a centralized dashboard for transaction visibility, reporting, and streamlined dispute handling.</p>
            </div>
          </Tilt3D>

          <Tilt3D maxTilt={7} className='bg-[#0B1C47] md:h-[454px]  rounded-[1.25rem]'>
            <div className="w-7/12 mx-auto mask-b-from-70% mask-b-to-80% relative mt-5">
              <img
                src="/images/assets/img@terra-kpf4.webp"
                alt="Product design dashboard"
                className="h-[200px] w-full mx-auto rounded-[20px] object-cover xl:h-[260px] lg:h-[300px] md:h-[300px]"
              />
            </div>
            <div className='w-10/12 mx-auto relative xl:-top-[3rem] -top-[1.5rem]'>
              <p className='font-intersemibold text-white text-[1.125rem] text-center mb-3'>Checkout & Payment Collection</p>
              <p className='font-inter text-white/70 text-base text-center'>Built a secure hosted checkout and payment link system to simplify payment acceptance for merchants.</p>
            </div>
          </Tilt3D>

        </div>

      </SectionShell>

      {/* Results */}
      <section className="relative bg-[url('/images/assets/bg@terra-conclusion.webp')] bg-cover bg-center bg-no-repeat min-h-[575px] flex items-center justify-center">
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

      <SectionShell className="border-b border-[#061333] pt-[3rem] md:pt-[125px] md:pb-[125px]">
        <h2 className={`section-title max-w-[801px]`}>Key Improvement</h2>
        <p className={`section-body mt-[32px] max-w-[1220px]`}>
          Terraswitch provides a unified financial switching infrastructure that
          simplifies how businesses build and operate payment systems. By
          combining payment routing, wallet management, compliance automation,
          settlement workflows, and analytics into a single platform,
          Terraswitch removes the complexity of integrating and managing
          multiple financial providers.
          <br />
          <br />
          Businesses gain real-time visibility into transactions, improved
          operational control, and a more reliable way to process payments at
          scale. This unified approach allows teams to launch, manage, and
          scale financial products faster while maintaining performance,
          transparency, and regulatory compliance.
        </p>

        <div className="mt-[44px] flex justify-center lg:mt-[56px]">
          <a
            href="https://www.terraswitch.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[58px] xl:w-[138px] lg:w-6/12 md:w-6/12 w-full items-center justify-center rounded-[4px] bg-[linear-gradient(90deg,_#8F36F6_0%,_#5FC3E2_100%)] font-interbold text-[15px] text-white lg:w-[167px]"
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

export default TerraswitchPage
