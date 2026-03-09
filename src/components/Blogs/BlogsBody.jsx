import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  Clock3,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Mail,
} from 'lucide-react'
import home from '../../assets/homestay.jpg'
import Footer from '../Footer'

function BlogsBody() {
  const brand = '#1447e6'
  const postsPerPage = 4

  const blogs = useMemo(
    () => [
      {
        id: 1,
        category: 'Neighborhood Spotlight',
        title: 'Spotlight: The Rising Elegance of Lido Beach Area',
        excerpt:
          "Discover why Mogadishu's most iconic coastline is becoming the premier destination for luxury rentals and vibrant community living.",
        author: 'Ahmed Warsame',
        role: 'Local Property Expert',
        date: 'Apr 15, 2024',
        readTime: '5 min read',
        image: home,
        featured: true,
      },
      {
        id: 2,
        category: 'Legal Advice',
        title: 'Understanding Lease Agreements in Somalia',
        excerpt:
          'Protecting your rights: what every tenant needs to check before signing a long-term rental contract.',
        author: 'Asha Nur',
        role: 'Housing Advisor',
        date: 'Apr 12, 2024',
        readTime: '4 min read',
        image: home,
      },
      {
        id: 3,
        category: 'Renter Guides',
        title: '5 Tips for First-Time Renters',
        excerpt:
          'Navigating the competitive Mogadishu market as a newcomer. A step-by-step guide to finding your first home.',
        author: 'Mohamed Ali',
        role: 'Rental Consultant',
        date: 'Apr 10, 2024',
        readTime: '6 min read',
        image: home,
      },
      {
        id: 4,
        category: 'Market Trends',
        title: 'Why Hodan District is Booming',
        excerpt:
          'Examining growth and infrastructure projects that are turning Hodan into a commercial and residential hub.',
        author: 'Khadija Omar',
        role: 'Market Analyst',
        date: 'Apr 8, 2024',
        readTime: '5 min read',
        image: home,
      },
      {
        id: 5,
        category: 'Renter Guides',
        title: 'Budgeting for Utilities in 2024',
        excerpt:
          'A realistic breakdown of water, electricity, and internet costs in different Mogadishu districts.',
        author: 'Abdirahman Noor',
        role: 'Finance Writer',
        date: 'Apr 6, 2024',
        readTime: '4 min read',
        image: home,
      },
      {
        id: 6,
        category: 'Neighborhood Spotlight',
        title: 'Top 5 Up-and-Coming Neighborhoods in Mogadishu for 2024',
        excerpt:
          'A closer look at the districts attracting young professionals, families, and investors this year.',
   
        date: 'Apr 3, 2024',
        readTime: '8 min read',
        image: home,
      },
    ],
    []
  )

  const featuredPost = blogs.find((post) => post.featured) || blogs[0]
  const regularPosts = blogs.filter((post) => post.id !== featuredPost.id)

  const [search, setSearch] = useState('')
  const [email, setEmail] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const filteredPosts = useMemo(() => {
    const query = search.trim().toLowerCase()

    if (!query) return regularPosts

    return regularPosts.filter(
      (post) =>
        post.title.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query)
    )
  }, [regularPosts, search])

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / postsPerPage))

  const paginatedPosts = useMemo(() => {
    const start = (currentPage - 1) * postsPerPage
    return filteredPosts.slice(start, start + postsPerPage)
  }, [filteredPosts, currentPage])

  const pageNumbers = useMemo(() => {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }, [totalPages])

  React.useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages)
  }, [currentPage, totalPages])

  const handleSearchChange = (e) => {
    setSearch(e.target.value)
    setCurrentPage(1)
  }

  const featuredSidebar = [
    {
      id: 101,
      title: 'Ocean View Villa, Lido',
      price: '$2,000/mo',
      image: home,
      beds: 4,
      baths: 3,
      status: 'Premium',
    },
    {
      id: 102,
      title: 'Central Hodan Studio',
      price: '$450/mo',
      image: home,
      beds: 1,
      baths: 1,
      status: 'Featured',
    },
  ]

  const topics = ['Beachfront', 'Security', 'Investment', 'Relocation', 'Commercial', 'Luxury']

  return (
    <div>
    <section className="bg-[#f8fafc] py-10 sm:py-12 lg:py-16">
      <div className="mx-auto container p-4">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0">
            <div className="overflow-hidden rounded-[2px] border border-slate-200 bg-white shadow-sm">
              <div className="grid gap-0 md:grid-cols-[1.2fr_1fr]">
                <div className="relative">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="h-[250px] w-full object-cover sm:h-[320px] md:h-full"
                  />
                </div>

                <div className="flex flex-col justify-center p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white"
                      style={{ backgroundColor: `${brand}15`, color: brand }}
                    >
                      {featuredPost.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-500">
                      <Clock3 className="h-3.5 w-3.5" />
                      {featuredPost.readTime}
                    </span>
                  </div>

                  <Link to={`/blogs/${featuredPost.id}`}>
                    <h2 className="mt-4 text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
                      {featuredPost.title}
                    </h2>
                  </Link>

                  <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
                    {featuredPost.excerpt}
                  </p>

                  <div className="mt-5 flex items-center gap-3">
                   
                    
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {paginatedPosts.map((post) => (
                <article
                  key={post.id}
                  className="overflow-hidden rounded-[2px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <Link to={`/blogs/${post.id}`} className="block">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-52 w-full object-cover"
                    />
                  </Link>

                  <div className="p-4">
                    <p
                      className="text-[11px] font-semibold uppercase tracking-wide"
                      style={{ color: brand }}
                    >
                      {post.category}
                    </p>

                    <Link to={`/blogs/${post.id}`} className="block">
                      <h3 className="mt-2 text-lg font-bold leading-snug text-slate-900">
                        {post.title}
                      </h3>
                    </Link>

                    <p className="mt-3 text-sm leading-6 text-slate-500">
                      {post.excerpt}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {paginatedPosts.length === 0 && (
              <div className="mt-6 rounded-[2px] border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
                <h3 className="text-lg font-bold text-slate-900">No blog posts found</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Try a different keyword in your archive search.
                </p>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[2px] border border-slate-200 bg-white text-slate-400 shadow-sm disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              {pageNumbers.map((page) => {
                const active = page === currentPage
                return (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    className="flex h-10 min-w-[40px] cursor-pointer items-center justify-center rounded-[2px] border px-3 text-sm font-semibold shadow-sm"
                    style={{
                      borderColor: active ? brand : '#e2e8f0',
                      backgroundColor: active ? brand : '#ffffff',
                      color: active ? '#ffffff' : '#475569',
                    }}
                  >
                    {page}
                  </button>
                )
              })}

              <button
                type="button"
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[2px] border border-slate-200 bg-white text-slate-400 shadow-sm disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[2px] border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <h3 className="text-sm font-bold text-slate-900">Search the Archive</h3>

              <div className="mt-4 flex items-center gap-2 rounded-[2px] border border-slate-200 bg-slate-50 px-3 py-3">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={handleSearchChange}
                  placeholder="Keywords..."
                  className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            <div
              className="overflow-hidden rounded-[2px] p-4 text-white shadow-sm sm:p-5"
              style={{ backgroundColor: '#071a44' }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold">New This Week</h3>
                  <p className="mt-1 text-[11px] uppercase tracking-wide text-white/70">
                    Hand-picked rentals
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                {featuredSidebar.map((item) => (
                  <div key={item.id} className="overflow-hidden rounded-[2px] bg-white/5">
                    <div className="relative">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-32 w-full object-cover"
                      />
                      <span
                        className="absolute right-2 top-2 rounded-full px-2 py-1 text-[10px] font-semibold text-white"
                        style={{ backgroundColor: brand }}
                      >
                        {item.status}
                      </span>
                    </div>

                    <div className="p-3">
                      <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                      <p className="mt-2 text-xs text-white/70">
                        {item.beds} Beds
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-sm font-bold text-white">{item.price}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="mt-5 inline-flex w-full cursor-pointer items-center justify-center rounded-[2px] bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:opacity-95"
              >
                View Featured List
              </button>
            </div>

            <div className="rounded-[2px] border border-slate-200 bg-white p-4 text-center shadow-sm sm:p-5">
              <div
                className="mx-auto flex h-12 w-12 items-center justify-center rounded-full text-white"
                style={{ backgroundColor: brand }}
              >
                <Mail className="h-5 w-5" />
              </div>

              <h3 className="mt-4 text-lg font-bold text-slate-900">Weekly Market Updates</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Join 2,500+ subscribers for the latest rental listings and market advice.
              </p>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="mt-4 w-full rounded-[2px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none"
              />

              <button
                type="button"
                className="mt-3 inline-flex w-full cursor-pointer items-center justify-center rounded-[2px] px-4 py-3 text-sm font-semibold text-white transition hover:opacity-95"
                style={{ backgroundColor: brand }}
              >
                Subscribe Now
              </button>

              <div className="mt-6">
                <h4 className="text-sm font-bold text-slate-900">Popular Topics</h4>
                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  {topics.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      className="cursor-pointer rounded-[2px] bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-200"
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
    <Footer/>
    </div>
  )
}

export default BlogsBody