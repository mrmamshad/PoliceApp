import React from 'react';
import SiteLayout from '../layouts/SiteLayout';

const mockBlogs = [
  {
    title: 'Engineering Excellence in Modern Construction',
    excerpt: 'How advanced methods and strict QA deliver long-lasting outcomes.',
    img: "https://images.unsplash.com/photo-1487956382158-bb926046304a?q=80&w=1600&auto=format&fit=crop",
    date: 'Sep 15, 2025',
  },
  {
    title: 'Choosing Premium Materials: A Field Guide',
    excerpt: 'Key considerations for steel, concrete, and finishing elements.',
    img: "https://plus.unsplash.com/premium_photo-1674747086512-5f73de8f7350?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    date: 'Sep 05, 2025',
  },
  {
    title: 'Client-Centered Delivery Playbook',
    excerpt: 'Stakeholder alignment, transparency, and delivery discipline.',
    img: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1600&auto=format&fit=crop",
    date: 'Aug 28, 2025',
  },
  {
    title: 'Safety First: Building a Zero-Incident Culture',
    excerpt: 'Practical steps to implement safety standards across sites.',
    img: "https://images.unsplash.com/photo-1566870210123-8f4544a1e4c1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    date: 'Aug 12, 2025',
  },
  {
    title: 'Sustainable Design for Bangladesh',
    excerpt: 'Blending efficiency and aesthetics for tropical environments.',
    img: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1600&auto=format&fit=crop",
    date: 'Jul 22, 2025',
  },
];

export default function BlogsPage() {
  return (
    <SiteLayout>
      <section className="bg-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <h1 className="mb-10 text-4xl font-extrabold text-gray-900 md:text-5xl">Our Blogs</h1>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {mockBlogs.map((b, idx) => (
              <article key={idx} className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img src={b.img} alt={b.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <div className="mb-2 text-sm font-semibold text-gray-600">{b.date}</div>
                  <h3 className="text-xl font-extrabold text-gray-900">{b.title}</h3>
                  <p className="mt-2 text-gray-700">{b.excerpt}</p>
                  <button className="mt-4 text-red-700 font-semibold hover:underline">Read more</button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
