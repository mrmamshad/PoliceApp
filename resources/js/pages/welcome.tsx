import {
    Building2,
    ChevronLeft,
    ChevronRight,
    MapPin,
    RefreshCcw,
    Ruler,
    Settings,
    TestTube,
    Warehouse,
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import SiteLayout from '../layouts/SiteLayout';
import { motion } from "framer-motion";


// ডাটা সোর্স (পরে আসল কন্টেন্ট/ইমেজ দিলে শুধু এরে গুলো আপডেট করলেই হবে)
const whyInvestCards = [
    {
        id: 'gateway',
        lines: ['GATEWAY TO SOUTH', 'AND SOUTHEAST ASIA'],
        desc: 'Bangladesh’s strategic location connects 3+ billion consumers with unmatched market access and logistics.',
        bg: "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600')",
    },
    {
        id: 'workforce',
        lines: ['WORLD’S 8TH LARGEST', 'WORKFORCE'],
        desc: 'Large, young and reliable workforce powering inclusive, digitally-driven economic growth.',
        bg: "url('https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=1600')",
    },
    {
        id: 'consumer',
        lines: ['9TH LARGEST CONSUMER', 'MARKET BY 2030'],
        desc: 'Rapidly emerging as a high-growth consumer and investment destination by 2030.',
        bg: "url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1600')",
    },
];
// Home Blogs teaser data (static images for reliability)
const homeBlogs = [
    {
        title: 'Engineering Excellence in Modern Construction',
        date: 'Sep 15, 2025',
        excerpt: 'How advanced methods and strict QA deliver long-lasting outcomes.',
        img: "https://images.unsplash.com/photo-1487956382158-bb926046304a?q=80&w=1600&auto=format&fit=crop",
    },
    {
        title: 'Choosing Premium Materials: A Field Guide',
        date: 'Sep 05, 2025',
        excerpt: 'Key considerations for steel, concrete, and finishing elements.',
        img: "https://images.unsplash.com/photo-1611491064644-a9ff17219a53?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
        title: 'Client-Centered Delivery Playbook',
        date: 'Aug 28, 2025',
        excerpt: 'Stakeholder alignment, transparency, and delivery discipline.',
        img: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1600&auto=format&fit=crop",
    },
    {
        title: 'Safety First: Building a Zero-Incident Culture',
        date: 'Aug 12, 2025',
        excerpt: 'Practical steps to implement safety standards across sites.',
        img: "https://images.unsplash.com/photo-1566870210123-8f4544a1e4c1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U2FmZXR5JTIwRmlyc3QlM0ElMjBCdWlsZGluZyUyMGElMjBaZXJvJTIwfGVufDB8fDB8fHww",
    },
];

// কাউন্ট-আপ কম্পোনেন্ট (ডিপেনডেন্সি ছাড়া স্মুথ অ্যানিমেশন)
const AnimatedCounter: React.FC<{
    target: number;
    duration?: number; // ms
    format?: (v: number) => string;
}> = ({ target, duration = 1200, format }) => {
    const [value, setValue] = useState(0);
    const ref = useRef<HTMLSpanElement | null>(null);
    const started = useRef(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !started.current) {
                        started.current = true;
                        const start = performance.now();
                        const startVal = 0;
                        const animate = (t: number) => {
                            const p = Math.min((t - start) / duration, 1);
                            const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
                            const current =
                                startVal + (target - startVal) * eased;
                            setValue(current);
                            if (p < 1) requestAnimationFrame(animate);
                        };
                        requestAnimationFrame(animate);
                    }
                });
            },
            { threshold: 0.3 },
        );
        io.observe(el);
        return () => io.disconnect();
    }, [target, duration]);

    const display = format ? format(value) : Math.floor(value).toString();
    return (
        <span ref={ref} className="tabular-nums">
            {display}
        </span>
    );
};

const bidaHelps = [
    {
        title1: 'CONSTRUCTION',
        title2: 'SERVICES',
        desc: 'নির্মাণ সংক্রান্ত সব ধাপ নিয়ে তাৎক্ষণিক দিকনির্দেশনা ও সাপোর্ট পান।',
        icon: Building2,
        iconBg: 'bg-rose-100',
    },
    {
        title1: 'LAND DEVELOPMENT',
        title2: 'SOLUTIONS',
        desc: 'ভূমি উন্নয়ন সংক্রান্ত অ্যাপয়েন্টমেন্ট ও পরামর্শ সেবা সহজে বুক করুন।',
        icon: MapPin,
        iconBg: 'bg-rose-100',
    },
    {
        title1: 'INTERIOR DESIGN',
        title2: 'CONSULTANCY',
        desc: 'ইন্টেরিয়র প্রজেক্টের পর সার্ভিস, ট্রাবলশুট ও ফলো-আপ সাপোর্ট পান।',
        icon: Ruler,
        iconBg: 'bg-rose-100',
    },
    {
        title1: 'RETROFITTING',
        title2: 'SOLUTIONS',
        desc: 'বিদ্যমান ভবনের আধুনিকায়ন ও কমার্শিয়াল সেটআপে পূর্ণ সহায়তা।',
        icon: RefreshCcw,
        iconBg: 'bg-rose-100',
    },
    {
        title1: 'STEEL BUILDING',
        title2: '(PEB) SOLUTIONS',
        desc: 'ডমেস্টিক স্টিল বিল্ডিং প্রজেক্টে পরিকল্পনা থেকে বাস্তবায়ন পর্যন্ত সাপোর্ট।',
        icon: Warehouse,
        iconBg: 'bg-rose-100',
    },
    {
        title1: 'ELECTRO-MECHANICALS',
        title2: 'PROJECTS',
        desc: 'ইলেকট্রো-মেকানিক্যাল প্রজেক্টে পূর্ণাঙ্গ টেকনিক্যাল ও অপারেশনাল ফ্যাসিলিটেশন।',
        icon: Settings,
        iconBg: 'bg-rose-100',
    },
    {
        title1: 'SALT TEST',
        title2: 'SURVEY',
        desc: 'নির্মাণের পূর্বে নির্ভরযোগ্য সল্ট টেস্ট ও সার্ভে সেবা গ্রহণ করুন।',
        icon: TestTube,
        iconBg: 'bg-rose-100',
    },
];

type Opportunity = {
    title: string;
    img: string; // background-image url('...')
    stats: string[]; // hover details
};

const opportunities: Opportunity[] = [
    {
        title: 'SEMICONDUCTOR',
        img: "url('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1600')",
        stats: [
            '$1T Global market by 2033',
            '$8M+ Exports in 2024',
            '20K+ Graduates in EEE & CSE',
        ],
    },
    {
        title: 'RENEWABLE ENERGY',
        img: "url('https://images.unsplash.com/photo-1509395176047-4a66953fd231?q=80&w=1600')",
        stats: [
            '6M+ Solar home systems installed',
            '7% Annual power demand growth',
            '20% Renewable target by 2030',
        ],
    },
    {
        title: 'IT & IT-ENABLED SERVICES',
        img: "url('https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600')",
        stats: [
            '#9 Globally in total mobile connections',
            '$2.1B IT services market by 2025',
            '650K+ Registered freelancers',
        ],
    },
    {
        title: 'PLASTICS',
        img: "url('https://images.unsplash.com/photo-1520975954732-35dd222996f2?q=80&w=1600')",
        stats: [
            '6000+ Factories',
            '$3B Domestic market',
            '20% Annual market growth',
        ],
    },
    {
        title: 'LIGHT ENGINEERING',
        img: "url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600')",
        stats: [
            '80K Enterprises',
            '$8.2B Domestic demand',
            '28.3% CAGR (2017-22)',
        ],
    },
    {
        title: 'LEATHER & FOOTWEAR',
        img: "url('https://images.unsplash.com/photo-1553530979-7ee1b3b1a89d?q=80&w=1600')",
        stats: [
            '#8 Largest global producer',
            '3600+ Units',
            '45% YoY export growth (CY24)',
        ],
    },
    {
        title: 'AGRIBUSINESS',
        img: "url('https://images.unsplash.com/photo-1447078806655-40579c2520d6?q=80&w=1600')",
        stats: [
            '70M+ Metric tons annual agri output',
            '13% CAGR in agro performance',
            '$7.3B Packaged food market',
        ],
    },
];

// Why Trust Us data
const trustItems = [
    {
        bg: "url('https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1600&auto=format&fit=crop')",
        title: 'Golden Ratio in Design Principles',
        body: 'We believe great construction is more than just building structures; it is about creating harmony between functionality and aesthetics. By following globally recognised design concepts such as the golden ratio, our projects maintain timeless balance and proportion. This ensures that every building we deliver is not only durable but also visually appealing and architecturally sound.',
    },
    {
        bg: "url('https://plus.unsplash.com/premium_photo-1674273913289-8123021e022e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        title: 'Premium Quality Materials',
        body: 'The foundation of lasting construction lies in the quality of materials used. We maintain strict control over sourcing, ensuring that only the best construction materials are selected for each project. From reinforced steel to finishing elements, every material is tested for strength, safety, and sustainability, so our clients can trust in the reliability and long-term performance of their investment.',
    },
    {
        bg: "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop')",
        title: 'Commitment to Client-Centered Service',
        body: 'We recognize that every client has unique needs and aspirations. From the first consultation to the final handover, we maintain open communication and a transparent process to keep clients involved at every stage. By combining technical excellence with personalized service, we not only deliver projects on time and within budget but also exceed expectations in quality and overall experience.',
    },
    {
        bg: "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=1600&auto=format&fit=crop')",
        title: 'Expert Architectural and Engineering Guidance',
        body: 'Our strength lies in the expertise we bring to every project. We consult and collaborate with renowned architects and engineers from institutions such as BUET, who contribute their knowledge and innovative ideas. This academic and professional backing ensures our designs and technical solutions are precise, efficient, and aligned with international standards.',
    },
];

// Accolades data
const accolades = [
    {
        logo: 'https://1000logos.net/wp-content/uploads/2025/01/Red-Robin-Logo-500x281.png',
        highlight: 'ONE OF THE FRONTIER 5 ECONOMIES',
        source: '— JP MORGAN',
    },
    {
        logo: 'https://1000logos.net/wp-content/uploads/2023/05/Robinson-Helicopter-Company-Logo-500x281.png',
        highlight: 'A NEXT-11 NATION WITH HIGH ECONOMIC POTENTIAL',
        source: '— GOLDMAN SACHS',
    },
    {
        logo: 'https://1000logos.net/wp-content/uploads/2024/12/Washington-State-University-Logo-500x281.png',
        highlight: '28TH & 23RD LARGEST ECONOMY OF WORLD BY 2030 & 2050',
        source: '— PWC',
    },
    {
        logo: 'https://1000logos.net/wp-content/uploads/2024/10/MLB-World-Series-Logo-500x281.png',
        highlight: '12TH ECONOMIC POWER OF THE WORLD IN 2050',
        source: '— UBS',
    },
    {
        logo: 'https://1000logos.net/wp-content/uploads/2024/06/KeVita-Logo-500x281.png',
        highlight: 'LOW COST AND HIGH-RETURN MANUFACTURING DESTINATION IN ASIA',
        source: '— JETRO',
    },
    {
        logo: 'https://1000logos.net/wp-content/uploads/2022/09/United-Launch-Alliance-Logo-500x281.png',
        highlight: '25TH LARGEST ECONOMY BY 2035',
        source: '— CEBR, UK',
    },
];
// হিরো হাইলাইটস (ভিডিওর উপর চিপ আকারে দেখাব)
const heroHighlights = [
    '6%+ AVERAGE GDP GROWTH (2010–2024)',
    '34M MAC POPULATION',
    'YOUNG DYNAMIC WORKFORCE – MEDIAN AGE OF 26 YEARS',
];

const LandingPage = () => {
    return (
        <SiteLayout>
            {/* Header & Nav are provided by SiteLayout */}

{/* Hero Section (Video background) */}
<section className="relative text-white overflow-hidden">
  {/* Background video */}
  <video
    className="absolute inset-0 z-0 h-full w-full object-cover"
    autoPlay
    loop
    muted
    playsInline
    src="/Videos/video.mp4"
  />
  <div className="absolute inset-0 z-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
  
  <div className="relative z-10 container mx-auto px-4 py-16 sm:py-24 md:py-32 lg:py-36">
    <div className="max-w-5xl">
      <h1
        className="mb-2 text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight font-extrabold tracking-wide text-white uppercase drop-shadow-[0_4px_10px_rgba(0,0,0,0.65)]"
        style={{ textShadow: '0 3px 8px rgba(0,0,0,.55)' }}
      >
        BANGLADESH
      </h1>
      <h2
        className="mb-6 sm:mb-8 text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight font-black tracking-wider text-white uppercase drop-shadow-[0_3px_8px_rgba(0,0,0,0.6)]"
        style={{ textShadow: '0 2px 6px rgba(0,0,0,.6)' }}
      >
        THE RISING STAR OF ASIA
      </h2>
      
      <div className="mb-6 sm:mb-8 md:mb-10 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-3 sm:gap-4 md:gap-6">
        {heroHighlights.map((t, i) => (
          <div key={i} className="flex items-center w-full sm:w-auto">
            {i !== 0 && (
              <span className="mx-4 hidden sm:inline-block h-6 w-px bg-white/70" />
            )}
            <span className="rounded-full bg-white/10 px-3 py-2 text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap backdrop-blur w-full sm:w-auto text-center">
              {t}
            </span>
          </div>
        ))}
      </div>
      
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <button className="rounded-lg bg-red-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-red-800 text-sm sm:text-base w-full sm:w-auto">
          CORE OFFERING
        </button>
        <button className="rounded-lg border border-white/80 px-6 py-3 font-semibold text-white transition-all hover:bg-white hover:text-black text-sm sm:text-base w-full sm:w-auto">
          BOOK AN APPOINTMENT
        </button>
      </div>
    </div>
  </div>
</section>

            {/* Investment Impact Stats */}
            <section className="bg-gray-50 py-12 sm:py-16">
                <div className="container mx-auto px-4">
                    <div className="mb-12 text-center">
                        <h2 className="mb-5 text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900">
                            OUR ACHIEVEMENTS SO FAR
                        </h2>
                        <div className="inline-flex flex-wrap items-center gap-2 sm:gap-3 rounded-full border bg-white px-3 py-1.5 sm:px-5 sm:py-2 text-gray-700 shadow-sm text-xs sm:text-sm">
                            <span className="whitespace-nowrap">THROUGH BIDA-FACILITATED PROJECTS</span>
                            <span className="hidden sm:inline-block h-5 w-[1px] bg-gray-300" />
                            <span className="hidden sm:inline font-semibold text-gray-900">
                                OUR ACHIEVEMENTS SO FAR
                            </span>
                        </div>
                    </div>
                    <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 sm:gap-8 md:gap-10 md:grid-cols-4">
                        <div className="text-center">
                            <div className="mb-1 text-3xl sm:text-4xl font-extrabold text-red-800 md:text-6xl">
                                <AnimatedCounter
                                    target={4900}
                                    format={(v) => `${(v / 1000).toFixed(1)}K`}
                                />
                            </div>
                            <div className="text-xs sm:text-sm tracking-wide text-gray-700 uppercase">
                                COMPLETED PROJECTS
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="mb-1 text-3xl sm:text-4xl font-extrabold text-red-800 md:text-6xl">
                                <AnimatedCounter
                                    target={368}
                                    format={(v) => `${Math.floor(v)}`}
                                />
                            </div>
                            <div className="text-xs sm:text-sm tracking-wide text-gray-700 uppercase">
                                CERTIFIED EXPERTS
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="mb-1 text-3xl sm:text-4xl font-extrabold text-red-800 md:text-6xl">
                                <AnimatedCounter
                                    target={379}
                                    format={(v) => `${Math.floor(v)}`}
                                />
                            </div>
                            <div className="text-xs sm:text-sm tracking-wide text-gray-700 uppercase">
                                YEARS IN BUSINESS
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="mb-1 text-3xl sm:text-4xl font-extrabold text-red-800 md:text-6xl">
                                <AnimatedCounter
                                    target={347000}
                                    format={(v) => `${Math.round(v / 1000)}K+`}
                                />
                            </div>
                            <div className="text-xs sm:text-sm tracking-wide text-gray-700 uppercase">
                                CLIENT SATISFACTION
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why trust us */}
            <section className="bg-white py-12 sm:py-16">
                <div className="container mx-auto px-4">
                    <div className="mb-12 text-center">
                        <h2 className="mb-8 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-800">
                            WHY TRUST US ?
                        </h2>
                    </div>
                    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-2">
                        {trustItems.map((item, idx) => (
                            <div
                                key={idx}
                                className="group relative h-[18rem] sm:h-[20rem] md:h-[24rem] overflow-hidden rounded-2xl border border-gray-200 shadow-sm"
                            >
                                {/* Background Image */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                    style={{
                                        backgroundImage:
                                            item.bg ||
                                            (whyInvestCards[idx] &&
                                                whyInvestCards[idx].bg),
                                    }}
                                />
                                {/* Overlay for readability */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                                {/* Content */}
                                <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8 text-white md:p-10">
                                    {/* Title always visible */}
                                    <h3 className="text-xl sm:text-2xl leading-snug font-extrabold drop-shadow-[0_3px_6px_rgba(0,0,0,0.6)] md:text-3xl">
                                        {item.title}
                                    </h3>
                                    {/* Description appears on hover */}
                                    <p className="mt-3 translate-y-3 text-xs sm:text-sm opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:text-base">
                                        {item.body}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How Can BIDA Help */}

            <section className="bg-stone-50 py-12 sm:py-16">
                <div className="container mx-auto px-4">
                    <div className="mb-12 text-center">
                        <h2 className="mb-3 text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900">
                            HOW CAN POLICE HELP
                        </h2>
                        <p className="text-xl text-gray-700">
                            EXPLORE HOW BIDA SUPPORTS EVERY STEP OF YOUR
                            INVESTMENT JOURNEY
                        </p>
                    </div>
                    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-3">
                        {bidaHelps.map((item, idx) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={idx}
                                    className={`group relative overflow-hidden rounded-[20px] border border-gray-200 bg-white transition-all duration-500 ease-out hover:-translate-y-1 hover:bg-red-800 hover:shadow-xl ${
                                        idx % 3 === 0 || idx % 3 === 2
                                            ? 'rounded-tr-[120px]'
                                            : ''
                                    }`}
                                >
                                    <div className="flex min-h-[280px] flex-col p-10">
                                        <div className="mb-5">
                                            <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-red-700 text-red-700 transition-all duration-300 ease-out group-hover:border-white group-hover:text-white">
                                                <Icon className="h-7 w-7" />
                                            </div>
                                        </div>
                                        <div className="mt-auto">
                                            <h3 className="text-xl font-extrabold tracking-wide text-gray-900 transition-colors duration-300 ease-out group-hover:text-white">
                                                {item.title1}
                                            </h3>
                                            <h4 className="text-xl font-extrabold tracking-wide text-gray-900 transition-colors duration-300 ease-out group-hover:text-white">
                                                {item.title2}
                                            </h4>
                                            <p className="mt-3 text-base text-gray-600 transition-colors duration-300 ease-out group-hover:text-red-50">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    <div className="mt-10 text-center">
                        <button className="rounded-lg bg-red-700 px-8 py-3 font-medium text-white transition-colors hover:bg-red-800">
                            EXPLORE BIDA'S SERVICES
                        </button>
                    </div>
                </div>
            </section>

            {/* Investment Opportunities (Arched Carousel) */}
            <section className="bg-white py-12 sm:py-16">
                <div className="container mx-auto px-4">
                    <div className="mb-12 text-center">
                        <h2 className="mb-8 text-2xl sm:text-3xl font-bold text-gray-800">
                            NOTABLE PROJECTS
                        </h2>
                    </div>
                    <div className="relative mx-auto max-w-7xl">
                        {/* Carousel viewport */}
                        <div
                            className="flex snap-x snap-mandatory gap-8 overflow-x-auto scroll-smooth px-1 pb-6 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                            ref={(el) => {
                                // attach to window for arrow handlers
                                (window as any)._oppScroller = el;
                            }}
                        >
                            {opportunities.map((op, idx) => (
                                <div
                                    key={idx}
                                    className="group relative h-[520px] w-[300px] shrink-0 cursor-pointer snap-start md:w-[360px] lg:h-[560px] lg:w-[400px]"
                                >
                                    {/* Arched shape using big top radius */}
                                    <div className="absolute inset-0 overflow-hidden rounded-t-[200px] rounded-b-[28px] shadow-lg">
                                        <div
                                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                            style={{ backgroundImage: op.img }}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                                        <div className="relative z-10 flex h-full flex-col justify-end p-7 text-white md:p-8">
                                            {/* Title */}
                                            <div className="transition-transform duration-500 group-hover:-translate-y-4">
                                                <h3 className="text-2xl leading-tight font-extrabold drop-shadow-[0_2px_6px_rgba(0,0,0,0.7)] md:text-3xl">
                                                    {op.title}
                                                </h3>
                                            </div>
                                            {/* Details on hover */}
                                            <ul className="mt-4 translate-y-5 space-y-1.5 text-sm opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:text-base">
                                                {op.stats.map((s, i) => (
                                                    <li
                                                        key={i}
                                                        className="leading-snug"
                                                    >
                                                        {s}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Arrows */}
                        <button
                            aria-label="Previous"
                            onClick={() =>
                                (window as any)._oppScroller &&
                                (window as any)._oppScroller.scrollBy({
                                    left: -400,
                                    behavior: 'smooth',
                                })
                            }
                            className="absolute top-1/2 -left-6 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gray-300 bg-white shadow-lg hover:bg-gray-50 md:flex"
                        >
                            <ChevronLeft className="text-gray-800" />
                        </button>
                        <button
                            aria-label="Next"
                            onClick={() =>
                                (window as any)._oppScroller &&
                                (window as any)._oppScroller.scrollBy({
                                    left: 400,
                                    behavior: 'smooth',
                                })
                            }
                            className="absolute top-1/2 -right-6 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gray-300 bg-white shadow-lg hover:bg-gray-50 md:flex"
                        >
                            <ChevronRight className="text-gray-800" />
                        </button>
                    </div>

                    <div className="mt-10 text-center">
                        <button className="rounded-lg bg-red-700 px-8 py-3 font-medium text-white transition-colors hover:bg-red-800">
                            EXPLORE ALL SECTORS
                        </button>
                    </div>
                </div>
            </section>

            {/* Key Investors (Marquee) */}
            <section className="bg-stone-50 py-12 sm:py-16">
                <style>{`
                    @keyframes marqueeLTR {
                    from { transform: translateX(-100%); }
                    to { transform: translateX(100%); }
                    }
                    @keyframes marqueeRTL {
                    from { transform: translateX(100%); }
                    to { transform: translateX(-100%); }
                    }
                    
                    .marquee-container {
                    display: flex;
                    animation-iteration-count: infinite;
                    animation-timing-function: linear;
                    }
                    
                    .marquee-ltr {
                    animation: marqueeLTR 30s linear infinite;
                    }
                    
                    .marquee-rtl {
                    animation: marqueeRTL 32s linear infinite;
                    }
                `}</style>

                <div className="container mx-auto px-4">
                    <div className="mb-10 text-center">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900">
                            OUR CLIENTS
                        </h2>
                    </div>

                    {/* Row 1 → Left ➡ Right - Multiple copies for continuous animation */}
                    <div className="relative overflow-hidden py-4">
                        <div className="marquee-container marquee-ltr whitespace-nowrap">
                            {/* Multiple sets for continuous scrolling */}
                            {Array.from({ length: 4 }, (_, setIndex) =>
                                [
                                    'https://upload.wikimedia.org/wikipedia/en/thumb/8/85/Insignia_of_Dhaka_Metropolitan_Police_%28DMP%29.svg/1200px-Insignia_of_Dhaka_Metropolitan_Police_%28DMP%29.svg.png',
                                    'https://riverpolice.portal.gov.bd/themes/responsive_npf/img/logo/riverpolice.png',
                                    'https://www.tbsnews.net/sites/default/files/styles/big_2/public/images/2025/06/04/industrial-police.jpg',
                                    'https://ptctangail.police.gov.bd/wp-content/uploads/2021/05/15492180_1839241932980724_7274842805368529486_n.jpg',
                                    'https://lh6.googleusercontent.com/proxy/nt6dtTPdNNlMHUGuNRKlM5WHvgLfsJY1cdaYlRsvjtNwzVopbi6AXa43tBH2s9FixjJqLhi7wUPC8Pc3Hn3wcKR3_Fvzv9BNNA',
                                ].map((src, i) => (
                                    <img
                                        key={`r1-set${setIndex}-${i}`}
                                        src={src}
                                        alt="Client logo"
                                        className="mx-8 h-12 object-contain opacity-90 transition-all duration-300 hover:scale-110 hover:opacity-100 md:h-16"
                                    />
                                )),
                            ).flat()}
                        </div>
                    </div>

                    {/* Row 2 → Right ➡ Left - Multiple copies for continuous animation */}
                    <div className="relative overflow-hidden py-4">
                        <div className="marquee-container marquee-rtl whitespace-nowrap">
                            {/* Multiple sets for continuous scrolling */}
                            {Array.from({ length: 4 }, (_, setIndex) =>
                                [
                                    'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Old_Emblem_of_the_Criminal_Investigation_Department_%28Bangladesh%29.svg/250px-Old_Emblem_of_the_Criminal_Investigation_Department_%28Bangladesh%29.svg.png',
                                    'https://images.seeklogo.com/logo-png/39/1/armed-police-battalion-apbn-logo-png_seeklogo-397869.png',
                                    'https://upload.wikimedia.org/wikipedia/en/6/69/SpecialBranch.png',
                                    'https://polwelbd.com/images/751620197111.png',
                                ].map((src, i) => (
                                    <img
                                        key={`r2-set${setIndex}-${i}`}
                                        src={src}
                                        alt="Client logo"
                                        className="mx-8 h-12 object-contain opacity-90 transition-all duration-300 hover:scale-110 hover:opacity-100 md:h-16"
                                    />
                                )),
                            ).flat()}
                        </div>
                    </div>
                </div>
            </section>

            {/* Accolades */}
            <section className="bg-stone-50 py-12 sm:py-16">
                <div className="container mx-auto px-4">
                    <div className="mb-12 text-center">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900">
                            ACCOLADES
                        </h2>
                    </div>
                    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-3">
                        {accolades.map((a, i) => (
                            <div
                                key={i}
                                className="flex min-h-[460px] flex-col justify-between border border-gray-200 bg-white p-10 shadow-sm md:min-h-[520px]"
                            >
                                <div className="flex items-start justify-between">
                                    <img
                                        src={a.logo}
                                        alt="logo"
                                        className="h-10 object-contain md:h-12"
                                    />
                                    <span className="text-4xl font-black text-red-800 md:text-5xl">”</span>
                                </div>
                                <h3 className="mt-6 text-2xl leading-snug font-extrabold text-gray-900 md:text-3xl">
                                    {a.highlight}
                                </h3>
                                <div className="mt-8 text-sm font-semibold text-gray-700">{a.source}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Blogs */}
            <section className="bg-white py-12 sm:py-16">
                <div className="container mx-auto px-4">
                    <div className="mb-10 text-center">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900">OUR BLOGS</h2>
                    </div>
                    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {homeBlogs.slice(0,4).map((b, i) => (
                            <article key={i} className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                                <div className="aspect-[16/9] w-full overflow-hidden">
                                    <img src={b.img} alt={b.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                </div>
                                <div className="p-6">
                                    <div className="mb-2 text-sm font-semibold text-gray-600">{b.date}</div>
                                    <h3 className="text-xl font-extrabold text-gray-900">{b.title}</h3>
                                    <p className="mt-2 text-gray-700 line-clamp-2">{b.excerpt}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                    <div className="mt-10 text-center">
                        <a href="/blogs" className="inline-block rounded-lg bg-red-700 px-8 py-3 font-medium text-white transition-colors hover:bg-red-800">More Blogs</a>
                    </div>
                </div>
            </section>

            {/* Floating Social Buttons */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="fixed right-4 bottom-6 hidden sm:flex flex-col gap-3"
            >
                {/* WhatsApp Button */}
                <a
                    href="https://wa.me/8801781513106" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full bg-green-500 hover:bg-green-600 shadow-lg transition"
                >
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
                        alt="WhatsApp"
                        className="w-6 h-6 sm:w-7 sm:h-7"
                    />
                </a>

                {/* Facebook Button */}
                <a
                    href="https://www.facebook.com/mamshad.redgaara" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg transition"
                >
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
                        alt="Facebook"
                        className="w-6 h-6 sm:w-7 sm:h-7"
                    />
                </a>
            </motion.div>
        </SiteLayout>
    );
};

export default LandingPage;
