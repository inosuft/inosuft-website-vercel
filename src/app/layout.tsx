import type { Metadata } from "next";
import "/public/fonts/webfont/inter/style.css";
import "/public/fonts/webfont/mona/style.css";
import "/public/fonts/webfont/clash/style.css";
import "/public/fonts/webfont/freizet/style.css";
import "/public/fonts/webfont/hostgro/style.css";
// import '/public/fonts/icons/fa/all.min.css'
import '/public/fonts/icons/fad/css/all.min.css'
import '/public/fonts/icons/fe/fe.css'
import '/public/fonts/icons/po/po.css'
import '/public/fonts/icons/cp/style.css'
import "/public/css/globals.css";
import "/public/css/mobile.css";
import "/public/css/custom.css";
import "/public/css/brand.css";
import { Suspense } from "react";
import AppState from "@/context/app/appState";
import Navbar from "@/components/partials/navs/Navbar";
import Footer from "@/components/partials/navs/Footer";
import Snow3DOverlay from "@/components/app/Snow3DOverlay";

export const metadata: Metadata = {
    title: "Inosuft Website",
    description: "Tailored solutions that are built according to your business needs. Yes! that’s how we work with you. From ideation, to implementation, consistent growth and management, We’ve got you covered on all fronts.",
    keywords: "Inosuft, Inosuft Website, Inosuft Solutions, Inosuft Services, Inosuft Software"
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <meta charSet="UTF-8" />
                <meta name="viewport"
                    content="width=device-width, initial-scale=1" />
                <meta httpEquiv="X-UA-Compatible" content="ie=edge" />
                <meta httpEquiv="Content-Language" content="en" />
                <meta name="msapplication-TileImage" content="images/fav/ms-icon-144x144.png" />
                <meta name="theme-color" content="#0D242A" />
                <meta name="msapplication-TileColor" content="#" />
                <meta name="theme-color" content="#fff" />
                <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
                <meta name="apple-mobile-web-app-capable" content="yes" />
                <meta name="mobile-web-app-capable" content="yes" />
                <meta name="HandheldFriendly" content="True" />
                <meta name="MobileOptimized" content="320" />
                <meta name="description" content="inosuft" />
                <meta name="Keywords" content="inosuft"></meta>

                {/* Fav icons */}
                <link rel="apple-touch-icon" sizes="180x180" href="/images/fav/apple-touch-icon.png" />
                <link rel="icon" type="image/png" sizes="32x32" href="/images/fav/favicon-32x32.png" />
                <link rel="icon" type="image/png" sizes="16x16" href="/images/fav/favicon-16x16.png" />
                {/* <link rel="icon" type="icon" href="/images/fav/favicon.ico"></link> */}
            </head>
            <body
                suppressHydrationWarning
                className={`antialiased body`}
            >
                <Suspense fallback={<></>}>
                    <AppState>
                        {/* <Snow3DOverlay /> */}
                        <Navbar
                            className="max-h-[84px]"
                            links={[
                                // {
                                //     name: 'services', label: 'Services', url: '/services',

                                // },
                                {
                                    name: 'about', label: 'About', url: '/about',

                                },
                                {
                                    name: 'works', label: 'Works', url: '/projects',

                                },
                                {
                                    name: 'products', label: 'Products', url: '/products',

                                },
                                {
                                    name: 'aidlc', label: 'AIDLC', url: '/aidlc',

                                },
                                {
                                    name: 'contact', label: 'Contact', url: '/contact',

                                },
                                // {
                                //     name: 'blog', label: 'Blog', url: '/blog',

                                // },

                            ]}
                        />
                        {children}
                        <Footer
                            links={[
                                { name: 'about', label: 'About', url: '/about',},
                                { name: 'book', label: 'Book a demo', url: '/about',},
                            ]}
                        />
                    </AppState>
                </Suspense>
            </body>
        </html>
    );
}
