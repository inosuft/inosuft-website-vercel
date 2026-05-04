import React, { FC } from 'react'
import Wrapper from './Wrapper'

interface ISectionShell {
    children: React.ReactNode
    className?: string
}

const SectionShell:FC<ISectionShell> = ({ children, className = '', }) => {
    return (
        <>
            <Wrapper both>
                <section className={`mx-auto max-w-[1440px] ${className}`}>
                    {children}
                </section>
            </Wrapper>
        </>
    )
}

export default SectionShell