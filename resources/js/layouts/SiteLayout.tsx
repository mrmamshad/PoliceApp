import { Link } from '@inertiajs/react';
import { Facebook, Linkedin, Search, Twitter, Youtube } from 'lucide-react';
import React, { useState } from 'react';

interface Props {
    children: React.ReactNode;
}

export default function SiteLayout({ children }: Props) {
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <div className="min-h-screen bg-white">
            {/* Header (BIDA style) */}
            <header className="bg-stone-50">
                {/* Top row (sticky) */}
                <div className="sticky top-0 z-50 bg-stone-50">
                    <div className="container mx-auto flex items-center justify-between px-4 py-4 md:py-6">
                        {/* Logo + Title */}
                        <Link href="/">
                            <div className="flex items-center gap-3 md:gap-5">
                                {/* Logo */}
                                <img
                                    src="/Logo/ptcDL LOGO 14.02.23-2.png"
                                    alt="Logo"
                                    className="h-12 w-auto md:h-20"
                                />
                                <div className="leading-[1.05]">
                                    <div className="font-['Roboto'] text-lg leading-[1.02] font-bold tracking-wide text-gray-900 drop-shadow-[0_4px_10px_rgba(0,0,0,0.05)] md:text-4xl">
                                        Police Trust
                                    </div>
                                    <div className="text-sm font-semibold text-gray-900 md:text-xl">
                                        Construction & Development Ltd.
                                    </div>
                                </div>
                            </div>
                        </Link>
                        {/* Desktop actions */}
                        <div className="hidden items-center gap-5 md:flex">
                            <button className="rounded-md bg-red-800 px-6 py-3 text-base font-semibold text-white hover:bg-red-900 md:text-lg">
                                BOOK AN APPOINTMENT
                            </button>
                            <button className="flex items-center gap-2 rounded-md border border-gray-800 px-5 py-3 text-base font-semibold text-gray-900 md:text-lg">
                                <Search size={20} />
                                SEARCH
                            </button>
                        </div>
                        {/* Mobile hamburger */}
                        <button
                            className="inline-flex items-center justify-center rounded-md border border-gray-300 p-2 text-gray-800 md:hidden"
                            aria-label="Toggle menu"
                            onClick={() => setMenuOpen((v) => !v)}
                        >
                            {/* simple burger icon */}
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="h-6 w-6"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
                                />
                            </svg>
                        </button>
                    </div>
                    {/* Divider (inside sticky) */}
                    <div className="border-b-2 border-black/40" />
                </div>
            </header>

            {/* Bottom nav row (not sticky) */}
            <nav className="bg-stone-50">
                <div className="container mx-auto px-4">
                    {/* Desktop nav */}
                    <ul className="hidden items-center justify-between py-5 md:flex md:justify-start md:gap-8">
                        {[
                            { label: 'HOME', href: '/' },
                            { label: 'PROJECTS', href: '#' },
                            { label: 'OUR PROFILE', href: '#' },
                            { label: 'ABOUT US', href: '/about' },
                            { label: 'CONTACT US', href: '/contact' },
                            { label: 'NOTICE', href: '#' },
                            { label: 'BLOGS', href: '/blogs' },
                        ].map((item, idx, arr) => {
                            const isActive =
                                typeof window !== 'undefined' &&
                                window.location.pathname === item.href;
                            return (
                                <li
                                    key={item.label}
                                    className="flex items-center gap-8"
                                >
                                    {item.href === '#' ? (
                                        <span className="text-lg font-semibold tracking-wide text-gray-900">
                                            {item.label}
                                        </span>
                                    ) : (
                                        <Link
                                            href={item.href}
                                            className={`${isActive ? 'text-red-700' : 'text-gray-900'} text-lg font-semibold tracking-wide`}
                                        >
                                            {item.label}
                                        </Link>
                                    )}
                                    {idx < arr.length - 1 && (
                                        <span
                                            className="hidden h-7 w-px bg-black/30 md:block"
                                            aria-hidden="true"
                                        />
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                    {/* Mobile nav dropdown */}
                    <div
                        className={`md:hidden ${menuOpen ? 'block' : 'hidden'}`}
                    >
                        <ul className="space-y-2 py-4">
                            {[
                                { label: 'HOME', href: '/' },
                                { label: 'PROJECTS', href: '#' },
                                { label: 'OUR PROFILE', href: '#' },
                                { label: 'ABOUT US', href: '/about' },
                                { label: 'BLOGS', href: '/blogs' },
                                { label: 'CONTACT US', href: '/contact' },
                                { label: 'NOTICE', href: '#' },
                            ].map((item) => {
                                const isActive =
                                    typeof window !== 'undefined' &&
                                    window.location.pathname === item.href;
                                return item.href === '#' ? (
                                    <li key={item.label} className="px-1">
                                        <span className="block rounded-md px-2 py-2 text-base font-semibold text-gray-900">
                                            {item.label}
                                        </span>
                                    </li>
                                ) : (
                                    <li key={item.label} className="px-1">
                                        <Link
                                            href={item.href}
                                            onClick={() => setMenuOpen(false)}
                                            className={`block rounded-md px-2 py-2 text-base font-semibold ${isActive ? 'bg-red-50 text-red-700' : 'text-gray-900'}`}
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                        <div className="flex items-center gap-3 pb-4">
                            <button className="flex-1 rounded-md bg-red-800 px-4 py-3 text-sm font-semibold text-white hover:bg-red-900">
                                BOOK AN APPOINTMENT
                            </button>
                            <button className="flex flex-1 items-center justify-center gap-2 rounded-md border border-gray-800 px-4 py-3 text-sm font-semibold text-gray-900">
                                <Search size={18} />
                                SEARCH
                            </button>
                        </div>
                    </div>
                </div>
                <div className="border-b-2 border-black/40" />
            </nav>

            <main>{children}</main>

            {/* Footer */}
            <footer className="bg-stone-50 pt-12 text-gray-900">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-3">
                        {/* Left: Brand + Address */}
                        <div>
                            <div className="mb-6 flex items-start gap-5">
                                <img
                                    src="/Logo/ptcDL LOGO 14.02.23-2.png"
                                    alt="Logo"
                                    className="h-20 w-auto"
                                />
                                <div>
                                    <h3 className="text-2xl leading-tight font-extrabold md:text-3xl">
                                        BANGLADESH INVESTMENT
                                        <br />
                                        DEVELOPMENT AUTHORITY
                                    </h3>
                                </div>
                            </div>
                            {/* Socials */}
                            <div className="mb-6 flex items-center gap-3">
                                <a
                                    href="#"
                                    className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-black text-white hover:bg-black/90"
                                    aria-label="LinkedIn"
                                >
                                    <Linkedin size={20} />
                                </a>
                                <a
                                    href="#"
                                    className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-black text-white hover:bg-black/90"
                                    aria-label="Facebook"
                                >
                                    <Facebook size={20} />
                                </a>
                                <a
                                    href="#"
                                    className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-black text-white hover:bg-black/90"
                                    aria-label="X"
                                >
                                    <Twitter size={20} />
                                </a>
                                <a
                                    href="#"
                                    className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-black text-white hover:bg-black/90"
                                    aria-label="YouTube"
                                >
                                    <Youtube size={20} />
                                </a>
                            </div>
                            <div className="space-y-2 text-[15px]">
                                <div>Chief Adviser’s Office</div>
                                <div>Biniyog Bhaban, E-6/B, Agargaon,</div>
                                <div>Sher-e-Bangla Nagar, Dhaka-1207</div>
                                <div>+880-2-44826795-99 | info@bida.gov.bd</div>
                            </div>
                        </div>

                        {/* Middle: Important Links */}
                        <div>
                            <h4 className="mb-4 text-xl font-extrabold md:text-2xl">
                                IMPORTANT LINKS
                            </h4>
                            <ul className="space-y-3 text-[15px]">
                                <li>
                                    <a href="#" className="hover:underline">
                                        Chief Adviser’s Office
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:underline">
                                        Ministry of Finance
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:underline">
                                        National Trade Portal
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:underline">
                                        Doing Business
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:underline">
                                        Setting Up in Bangladesh
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Right: More Links */}
                        <div>
                            <ul className="space-y-3 pt-2 text-[15px]">
                                <li>
                                    <a
                                        href="#"
                                        className="font-semibold text-red-700 hover:underline"
                                    >
                                        Bangladesh Bank
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:underline">
                                        National Board of Revenue
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:underline">
                                        BEZA
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:underline">
                                        BEPZA
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:underline">
                                        BHTPA
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:underline">
                                        Privacy Policy of Shuveccha
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                {/* Bottom Red Bar */}
                <div className="mt-8 bg-red-800 text-white">
                    <div className="container mx-auto px-4 py-5 text-center text-sm font-medium md:text-base">
                        © 2025 Bangladesh Investment Development Authority. All
                        rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
}
