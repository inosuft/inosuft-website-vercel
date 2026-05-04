import React, { FC, ReactNode } from 'react'

interface IWrapper {
  right?: string
  left?: string,
  both?: boolean,
  children: ReactNode
}

const Wrapper: FC<IWrapper> = ({ right, left, both, children }) => {
  return (
      <div className={`mx-auto w-full ${both ? 'px-5 sm:px-6 md:px-10 lg:px-12 xl:px-28' : ''} ${left ? left : ''} ${right ? right : ''}`}>
        {children}
      </div>
  )
}

export default Wrapper
