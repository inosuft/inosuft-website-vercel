import Link from "next/link";
import React, { useEffect, useState, useContext } from "react"

interface ILogo {
    width?: number,
    height?: number,
    className?: string,
    url?: string
}

const Logo = (props: ILogo) => {

    const {
        width = 208,
        height = 54,
        className,
        url = '/'
    } = props;

    useEffect(() => {

    }, [])

    return (
        <>
            <Link href={url}>
                <img
                    className={ className ? className : '' }
                    src={'../../../images/assets/logo-white.svg'} alt="logo"
                    style={{
                        width: `${width}px`,
                        height: `${height}px`
                    }}
                />
            </Link>
        </>
    )
};

export default Logo;
