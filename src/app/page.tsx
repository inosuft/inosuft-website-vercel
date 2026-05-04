'use client'
import React, { useEffect, useState, useContext, useRef } from "react"
import NodeStreamsPage from "./home/page";
import Navbar from "@/components/partials/navs/Navbar";
import Footer from "@/components/partials/navs/Footer";
import ProjectsPage from "./projects/page";

const HomePage = ({ }) => {

    const aboutRef = useRef<HTMLDivElement>(null)
    const bookRef = useRef<HTMLDivElement>(null)

    useEffect(() => {

    }, [])

    return (
        <>
            
            <NodeStreamsPage />
            
        </>
    )
};

export default HomePage;
