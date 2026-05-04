'use client'
import Logo from "@/components/ui/Logo";
import Link from "next/link";
import React, { useEffect, useState, useContext, Fragment } from "react"
import Button from "../buttons/Button";
import Icon from "../icons/Icon";
import { INavbar } from "@/utils/interfaces.util";
import helper from "@/utils/helper.util";
import GetStartedModal from "@/components/app/GetStartedModal";
import Wrapper from "@/components/ui/Wrapper";


const Navbar = (props: INavbar) => {

    const {
        isSticky = true,
        className = '',
        links,
    } = props;

    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [headerBg, setHeaderBg] = useState<string>('');

    const [show, setShow] = useState<boolean>(false);

    useEffect(() => {

    }, [])

    useEffect(() => {
        if (window.scrollY > 100) {
            setHeaderBg('bg-pacitude-black');
        }

        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';

        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    const handleScroll = () => {
        if (window.scrollY > 100) {
            setHeaderBg('bg-pacitude-black');
        } else {
            setHeaderBg('');
        }
    };

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const toggleShow = (e: any) => {
        if (e) { e.preventDefault() }
        setShow(!show)
    }

    const cc = () => {

        let result = `navbar w-full bg-color-black ${isSticky ? 'fixed z-100' : ''} transition-all duration-[0.25s]`

        if (className) {
            result = result + ` ${className}`
        }

        return result;

    }


    return (
        <>
            <header className={`${cc()} ${headerBg}`}>


                <Wrapper both>
                    <nav className="flex min-h-[72px] w-full items-center justify-between gap-3 bg-color-black py-3 sm:min-h-[77px] sm:gap-4 sm:py-4">

                        {/* Logo */}
                        <div className="logo flex-shrink-0">
                            <Logo width={96} height={40} className="h-auto w-[96px] sm:w-[109px]" />
                        </div>

                        {/* Desktop Navigation Links - Centered */}
                        {/* Hidden on small/medium screens, shown as flex on large screens */}
                        <div className="hidden lg:flex justify-center">
                            {
                                links.length > 0 &&
                                <ul className="navbar-links w-[100%] flex items-center gap-x-[3rem]">
                                    {
                                        links.map((link, index) =>
                                            <Fragment key={link.name + index}>
                                                <li className="link-item">
                                                    <Link href={link.onClick ? '' : link.url}
                                                        className="nav-link font-hostgro text-base text-white"
                                                        onClick={(e) => {
                                                            if (link.onClick) {
                                                                e.preventDefault();
                                                                link.onClick(e);
                                                            }
                                                        }}
                                                    >{helper.capitalizeWord(link.label)}</Link>
                                                </li>
                                            </Fragment>
                                        )
                                    }
                                </ul>
                            }
                        </div>

                        {/* Desktop Right nav - Far Right */}
                        {/* Hidden on small/medium screens, shown as block on large screens */}
                        <div className="nav-right hidden lg:block">
                            <Button
                                type="primary"
                                semantic="blue"
                                size="rg"
                                block={false}
                                loading={false}
                                className="form-button min-w-[130px]"
                                text={{
                                    label: `Get In Touch`,
                                    size: 14,
                                    weight: 'semibold'
                                }}
                                url=""
                                onClick={(e) => { toggleShow(e)}}
                            />
                        </div>

                        {/* Mobile/Tablet Menu Icon (Hamburger) - Visible on small/medium screens */}
                        <div className="block lg:hidden">
                            <button
                                type="button"
                                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                                aria-expanded={isOpen}
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-colors duration-200 hover:bg-white/10"
                                onClick={toggleMenu}
                            >
                                <Icon
                                    type="feather"
                                    className="text-white"
                                    name={isOpen ? 'x' : 'menu'}
                                    size={20}
                                    clickable={false}
                                />
                            </button>
                        </div>


                    </nav>
                </Wrapper>

                {/* Sidebar Backdrop */}
                <div
                    className={`fixed inset-0 bg-pag-950 bg-opacity-75 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100 block' : 'opacity-0 hidden'
                        } lg:hidden`}
                    onClick={(e) => toggleMenu()} // Close sidebar when clicking outside
                ></div>

                <div
                    className={`fixed top-0 left-0 z-50 flex h-full w-[min(88vw,22rem)] flex-col shadow-[0_18px_50px_rgba(0,0,0,0.35)] transform transition-transform duration-300 ease-in-out
                    ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:hidden`}
                >
                    <div className="flex items-center justify-between border-b border-pag-800 px-4 py-4">
                        {/* <span className="font-clash-semibold text-[20px] text-pab-950">pacitude</span> */}
                        <div className="logo flex-shrink-0">
                            <Logo width={96} height={40} className="h-auto w-[96px]" />
                        </div>
                        <button
                            type="button"
                            aria-label="Close menu"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-pag-200 text-pab-950"
                            onClick={toggleMenu}
                        >
                            <Icon
                                type="feather"
                                className="text-white"
                                name={'x'}
                                size={18}
                                clickable={false}
                            />
                        </button>
                    </div>
                    <div className="flex flex-col overflow-y-auto p-4">
                        {
                            links.length > 0 &&
                            <ul className="navbar-links flex w-full flex-col gap-y-2">
                                {
                                    links.map((link, index) =>
                                        <Fragment key={link.name + index}>
                                            <li className="link-item">
                                                <Link href={link.onClick ? '' : link.url}
                                                    className="nav-link flex min-h-12 items-center rounded-xl px-3 py-3 font-hostgro-medium text-[15px] text-white transition-colors duration-200 hover:bg-white/60"
                                                    onClick={(e) => {
                                                        if (link.onClick) {
                                                            e.preventDefault();
                                                            link.onClick(e);
                                                        }
                                                        setIsOpen(false);
                                                    }}
                                                >{helper.capitalizeWord(link.label)}</Link>
                                            </li>
                                        </Fragment>
                                    )
                                }
                            </ul>
                        }
                        <div className="mt-auto pt-6">
                            <Button
                                type="primary"
                                semantic="blue"
                                size="rg"
                                block={true}
                                loading={false}
                                className="form-button min-h-12 w-full"
                                text={{
                                    label: `Get In Touch`,
                                    size: 14,
                                    weight: 'bold'
                                }}
                                onClick={(e) => {
                                    setIsOpen(false);
                                    toggleShow(e);
                                }}
                            />
                        </div>
                    </div>
                </div>


            </header>
        </>
    )
};

export default Navbar;
