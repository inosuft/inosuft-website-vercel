import PageBanner from '@/components/app/PageBanner'
import React from 'react'
import ContactForm from './ContactForm'

const page = () => {
  return (
    <>
      <div className="xl:min-h-screen">
        <PageBanner title="Got an idea? Let's talk!" desc='We turn bold ideas into successful products' bgImage='../../../images/assets/bg@page-banner.webp' />
        <div>
          <ContactForm />
        </div>
      </div>
    </>
  )
}

export default page
