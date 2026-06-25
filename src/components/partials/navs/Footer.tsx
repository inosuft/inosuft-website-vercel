'use client'

import Link from 'next/link'
import { IFooter } from '@/utils/interfaces.util'
import Wrapper from '@/components/ui/Wrapper'

const Footer = (_props: IFooter) => {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#0A0E22] text-white">
      <Wrapper both>
        <div className="mx-auto max-w-[1440px] pb-[56px] pt-[3rem] lg:pb-[5rem] lg:pt-[4.5rem]">
          <div className="grid gap-[44px] lg:grid-cols-[316px_1fr] lg:gap-[189px]">
            <div>
              <img
                src="/images/assets/logo-white.svg"
                alt="Inosuft"
                className="h-[30px] w-auto lg:h-[45px]"
              />
            </div>

            <div className="grid gap-[36px] md:grid-cols-3 md:gap-[48px]">
              <div>
                <h3 className="font-interbold text-[20px] text-white">Services</h3>
                <div className="mt-[22px] space-y-[18px] lg:mt-[31px] lg:space-y-[27px]">
                  <Link href="/services" className="block font-inter text-[16px] text-[#ACBBE0]">
                    Software
                  </Link>
                  <Link href="/services" className="block font-inter text-[16px] text-[#ACBBE0]">
                    Design
                  </Link>
                  <Link href="/contact" className="block font-inter text-[16px] text-[#ACBBE0]">
                    Download Brochure
                  </Link>
                </div>
              </div>

              <div>
                <h3 className="font-interbold text-[20px] text-white">Explore</h3>
                <div className="mt-[22px] space-y-[18px] lg:mt-[31px] lg:space-y-[27px]">
                  <Link href="/services" className="block font-inter text-[16px] text-[#ACBBE0]">
                    Services
                  </Link>
                  <Link href="/about" className="block font-inter text-[16px] text-[#ACBBE0]">
                    About
                  </Link>
                  <Link href="/projects" className="block font-inter text-[16px] text-[#ACBBE0]">
                    Works
                  </Link>
                  <Link href="/aidlc" className="block font-inter text-[16px] text-[#ACBBE0]">
                    AIDLC
                  </Link>
                  <Link href="/blog" className="block font-inter text-[16px] text-[#ACBBE0]">
                    Blogs
                  </Link>
                  <Link href="/contact" className="block font-inter text-[16px] text-[#ACBBE0]">
                    Contact
                  </Link>
                </div>
              </div>

              <div>
                <h3 className="font-interbold text-[20px] text-white">Say Hello</h3>
                <div className="mt-[22px] space-y-[18px] lg:mt-[31px] lg:space-y-[27px]">
                  <a
                    href="tel:+2348137031202"
                    className="block font-inter text-[16px] text-[#ACBBE0]"
                  >
                    Line: +234 813 703 1202
                  </a>
                  <a
                    href="mailto:hello@inosuft.com"
                    className="block font-inter text-[16px] text-[#ACBBE0]"
                  >
                    Email: hello@inosuft.com
                  </a>
                </div>

                <div className="mt-[24px] flex items-center gap-[24px] lg:mt-[28px]">
                  <a
                    href="https://x.com"
                    aria-label="X"
                    className="flex h-[38.89px] w-[38.89px] items-center justify-center rounded-full bg-[#119AF0] text-white"
                  >
                    <i className="fa-brands fa-twitter text-[15px]" />
                  </a>
                  <a
                    href="https://instagram.com"
                    aria-label="Instagram"
                    className="flex h-[38.89px] w-[38.89px] items-center justify-center rounded-full bg-[#E336A4] text-white"
                  >
                    <i className="fa-brands fa-instagram text-[15px]" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    aria-label="LinkedIn"
                    className="flex h-[38.89px] w-[38.89px] items-center justify-center rounded-full bg-[#1976D2] text-white"
                  >
                    <i className="fa-brands fa-linkedin-in text-[15px]" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Wrapper>

      <div className="border-t border-[#151F52]">
        <Wrapper both>
          <div className="mx-auto flex max-w-[1440px] flex-col gap-[16px] py-[28px] font-inter text-[14px] leading-[1.635] text-[#ACBBE0] lg:flex-row lg:items-center lg:justify-between lg:py-[36px]">
            <p>{`Copyright @${year}, Inosuft Technologies.`}</p>
            <Link href="/" className="text-[#ACBBE0]">
              Privacy Policy
            </Link>
            <Link href="/" className="text-[#ACBBE0]">
              Term of Use
            </Link>
            <Link href="/" className="text-[#ACBBE0]">
              Cookies Policy
            </Link>
            <Link href="/" className="text-[#ACBBE0]">
              Manage Cookies
            </Link>
          </div>
        </Wrapper>
      </div>
    </footer>
  )
}

export default Footer
