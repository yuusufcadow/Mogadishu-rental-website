import React, { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { CalendarDays, Clock3, ChevronRight, BedDouble, Bath, MapPin } from 'lucide-react'
import home from '../../assets/homestay.jpg'
import Footer from '../Footer'
import BlogsHero from './BlogsHero'

function BlogDetails() {
  const { id } = useParams()
  const brand = '#1447e6'

  const blogs = useMemo(
    () => [
      {
        id: 1,
        category: 'Neighborhood Spotlight',
        title: 'Spotlight: The Rising Elegance of Lido Beach Area',
        author: 'Ahmed Warsame',
        date: 'Apr 15, 2024',
        readTime: '5 min read',
        image: home,
        intro:
          "Mogadishu's coastline is undergoing a major transformation, and Lido Beach is at the center of that change. With rising demand for modern homes, better infrastructure, and premium amenities, this district is becoming one of the city's most desirable residential areas.",
        sections: [
          {
            heading: '1. Why Lido Beach Is Attracting Attention',
            text:
              'Lido combines ocean views, lifestyle appeal, and a growing number of modern developments. It appeals to families, professionals, and investors looking for both comfort and long-term value.',
          },
          {
            heading: '2. A Strong Rental Market',
            text:
              'Rental demand in the area has continued to grow as more residents seek well-designed homes close to the coastline, restaurants, and leisure spaces.',
          },
          {
            heading: '3. Lifestyle and Community Appeal',
            text:
              'The neighborhood offers a blend of relaxed coastal atmosphere and convenient urban access, making it attractive for renters who want both beauty and functionality.',
          },
          {
            heading: '4. Investment Potential',
            text:
              'As infrastructure improves and more premium homes enter the market, Lido Beach stands out as one of the strongest districts for future value growth.',
          },
        ],
      },
      {
        id: 2,
        category: 'Legal Advice',
        title: 'Understanding Lease Agreements in Somalia',
        author: 'Asha Nur',
        date: 'Apr 12, 2024',
        readTime: '4 min read',
        image: home,
        intro:
          'Before signing a rental agreement, tenants should carefully review terms related to rent, duration, notice periods, responsibilities, and dispute resolution.',
        sections: [
          {
            heading: '1. Review Payment Terms',
            text:
              'Make sure the monthly rent, deposit requirements, and payment schedule are clearly written in the agreement.',
          },
          {
            heading: '2. Understand Responsibilities',
            text:
              'Check who is responsible for repairs, utility payments, and maintenance before committing to the contract.',
          },
          {
            heading: '3. Confirm the Notice Period',
            text:
              'A clear notice period helps both landlords and tenants manage ending or renewing a lease properly.',
          },
        ],
      },
      {
        id: 3,
        category: 'Renter Guides',
        title: '5 Tips for First-Time Renters',
        author: 'Mohamed Ali',
        date: 'Apr 10, 2024',
        readTime: '6 min read',
        image: home,
        intro:
          'Renting for the first time can feel overwhelming, but a structured approach helps you choose better and avoid common mistakes.',
        sections: [
          {
            heading: '1. Set a Realistic Budget',
            text:
              'Include rent, utilities, transport, and emergency expenses when planning your monthly housing cost.',
          },
          {
            heading: '2. Visit Before Deciding',
            text:
              'Photos can look different from reality. A visit gives you a better sense of location, safety, and condition.',
          },
          {
            heading: '3. Ask the Right Questions',
            text:
              'Check about water, electricity backup, security, and maintenance support before making a commitment.',
          },
        ],
      },
      {
        id: 4,
        category: 'Market Trends',
        title: 'Why Hodan District is Booming',
        author: 'Khadija Omar',
        date: 'Apr 8, 2024',
        readTime: '5 min read',
        image: home,
        intro:
          'Hodan continues to attract attention thanks to infrastructure growth, improved roads, and a strong mix of residential and commercial development.',
        sections: [
          {
            heading: '1. Expanding Infrastructure',
            text:
              'Road access, services, and commercial investment are helping the district become more attractive every year.',
          },
          {
            heading: '2. Mixed-Use Growth',
            text:
              'The district offers both residential living and easy access to offices, shops, and business centers.',
          },
          {
            heading: '3. Strong Demand',
            text:
              'Families and professionals continue to look for rental options here because of convenience and long-term value.',
          },
        ],
      },
      {
        id: 5,
        category: 'Renter Guides',
        title: 'Budgeting for Utilities in 2024',
        author: 'Abdirahman Noor',
        date: 'Apr 6, 2024',
        readTime: '4 min read',
        image: home,
        intro:
          'Understanding monthly costs beyond rent helps renters plan more effectively and avoid unnecessary financial pressure.',
        sections: [
          {
            heading: '1. Electricity Costs',
            text:
              'Electricity use varies significantly depending on backup systems, appliances, and neighborhood pricing.',
          },
          {
            heading: '2. Water and Waste Services',
            text:
              'Always confirm whether these are included in the rent or billed separately each month.',
          },
          {
            heading: '3. Internet Planning',
            text:
              'Fiber internet may cost more but often provides better stability for work and study.',
          },
        ],
      },
      {
        id: 6,
        category: 'Neighborhood Spotlight',
        title: 'Top 5 Up-and-Coming Neighborhoods in Mogadishu for 2024',
        author: 'Ahmed Warsame',
        date: 'Apr 3, 2024',
        readTime: '8 min read',
        image: home,
        intro:
          'Mogadishu is experiencing a transformative period of urban development. As the city expands, several neighborhoods are emerging as hotspots for modern living, offering a blend of coastal beauty and community spirit.',
        sections: [
          {
            heading: '1. Abdiaziz District: The Coastal Gem',
            text:
              'Long known for its proximity to Lido Beach, Abdiaziz is reinventing itself as a premier residential destination. The district is seeing a surge in mid-to-luxury apartment projects that cater to professionals looking for a work-play balance.',
          },
          {
            heading: '2. Hodan: The Business Hub',
            text:
              'Hodan remains the heartbeat of the city’s commercial revival. However, 2024 marks a shift toward integrated living spaces where residential blocks, retail, and logistics hubs sit side by side.',
          },
          {
            heading: '3. Wadajir: Community First',
            text:
              'Wadajir is gaining traction for its well-planned gated communities. For families, the draw is the proximity to schools and parks, making it increasingly popular with long-term renters.',
          },
          {
            heading: '4. Shibis: Historic Charm, Modern Living',
            text:
              'Shibis is attracting those who appreciate architectural heritage but want modern conveniences. Many old structures are being tastefully renovated into luxury lofts, making it the “Brooklyn of Mogadishu.”',
          },
          {
            heading: '5. Darkenley: The Future Expansion',
            text:
              'For those looking at long-term value, Darkenley offers the most potential. Extensive road infrastructure projects are opening up this district, leading to affordable yet modern housing developments that were previously inaccessible.',
          },
        ],
      },
    ],
    []
  )

  const recommended = [
    {
      id: 201,
      title: 'Ocean Breeze Penthouse',
      price: '$1,200/mo',
      beds: 3,
      baths: 2,
      location: 'Lido',
      image: home,
      tag: 'Featured',
    },
    {
      id: 202,
      title: 'Elite Hub Loft',
      price: '$850/mo',
      beds: 2,
      baths: 1,
      location: 'Hodan',
      image: home,
      tag: 'Modern',
    },
    {
      id: 203,
      title: 'Peaceful Garden Suite',
      price: '$950/mo',
      beds: 4,
      baths: 3,
      location: 'Shibis',
      image: home,
      tag: 'Verified',
    },
  ]

  const blog = blogs.find((item) => item.id === Number(id))

  if (!blog) {
    return (
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-2xl font-bold text-slate-900">Blog not found</h2>
          <p className="mt-2 text-slate-500">
            The article you are looking for does not exist.
          </p>
          <Link
            to="/blogs"
            className="mt-6 inline-flex rounded-[2px] px-5 py-3 text-sm font-semibold text-white"
            style={{ backgroundColor: brand }}
          >
            Back to blogs
          </Link>
        </div>
      </section>
    )
  }

  return (
    <div>
      <BlogsHero/>
    <section className="bg-white py-8 sm:py-10 lg:py-20">
      <div className="mx-auto container p-4">
        <Link
          to="/blogs"
          className="text-sm font-medium bg-gray-200 p-2 border border-gray-300 text-gray-600 "
        
        >
           Back to blogs
        </Link>

        <div className="mt-5">
          <h1 className="max-w-4xl text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
            {blog.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-500">
            <span className="font-semibold text-slate-700">{blog.author}</span>
            <span className="flex items-center gap-1">
              <CalendarDays className="h-4 w-4" />
              {blog.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock3 className="h-4 w-4" />
              {blog.readTime}
            </span>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-[2px] border border-slate-200">
          <img
            src={blog.image}
            alt={blog.title}
            className="h-[280px] w-full object-cover sm:h-[420px]"
          />
        </div>

        <div className="mx-auto mt-8 container">
          <p className="text-base leading-8 text-slate-600">{blog.intro}</p>

          <div className="mt-8 space-y-8">
            {blog.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-2xl font-bold text-slate-900">
                  {section.heading}
                </h2>
                <p className="mt-3 text-base leading-8 text-slate-600">
                  {section.text}
                </p>
              </div>
            ))}
          </div>

          <div
            className="mt-8 rounded-[2px] border-l-4 bg-slate-50 px-5 py-4 italic text-slate-600"
            style={{ borderColor: brand }}
          >
            “The real estate landscape in Mogadishu is no longer just about
            buildings. It’s about defining a new standard of modern Somali
            urbanity.”
          </div>

          <div className="mt-10 border-t border-slate-200 pt-8">
            <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <span>Mogadishu</span>
              <span>Real Estate 2024</span>
              <span>Urban Development</span>
            </div>
          </div>
        </div>

        <div className="mt-14">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Recommended for You</h3>
              <p className="mt-1 text-sm text-slate-500">
                Modern rentals in the neighborhoods discussed.
              </p>
            </div>

            <button
              type="button"
              className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold"
              style={{ color: brand }}
            >
              View all
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recommended.map((item) => (
              <article
                key={item.id}
                className="overflow-hidden rounded-[2px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-44 w-full object-cover"
                  />
                  <span
                    className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-semibold text-white"
                    style={{ backgroundColor: brand }}
                  >
                    {item.tag}
                  </span>
                </div>

                <div className="p-4">
                  <h4 className="text-base font-bold text-slate-900">{item.title}</h4>
                  <div className="mt-2 flex items-center justify-between">
                    <p className="text-lg font-bold" style={{ color: brand }}>
                      {item.price}
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <BedDouble className="h-4 w-4" />
                      {item.beds}
                    </span>
                    <span className="flex items-center gap-1">
                      <Bath className="h-4 w-4" />
                      {item.baths}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {item.location}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
    <Footer/>
    </div>
  )
}

export default BlogDetails