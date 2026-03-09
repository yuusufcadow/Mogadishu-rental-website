import React, { useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  ShieldCheck,
  Landmark,
  Clock3,
  Plane,
  Navigation,
} from 'lucide-react'
import home from '../../assets/homestay.jpg'
import { div } from 'framer-motion/client'
import Footer from '../Footer'
import RentsHero from './RentsHero'

function RentalDetails() {
  const { id } = useParams()
  const brand = '#1447e6'

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: "I'm interested in viewing this property...",
  })

  const properties = useMemo(
    () => [
      {
        id: 1,
        title: 'Modern 5-Bed Luxury Villa',
        type: 'Villa',
        location: 'Shingani District, Mogadishu, Somalia',
        shortLocation: 'Shingani District, Mogadishu, Somalia',
        price: 2500,
        beds: 5,
        baths: 4,
        sqft: 450,
        status: 'Verified',
        image: home,
        gallery: [home, home, home, home],
        lat: 2.0416,
        lng: 45.3435,
        landlordVerified: true,
        whyLocation: [
          {
            title: 'High Security Zone',
            text: 'Located within a 24/7 monitored district.',
          },
          {
            title: 'Beachfront Access',
            text: 'Walking distance to the pristine Lido Beach.',
          },
          {
            title: 'Stable Infrastructure',
            text: 'High-speed fiber internet and backup generators available.',
          },
        ],
        nearbyLandmarks: [
          { name: 'Lido Beach', time: '5 mins drive' },
          { name: 'Aden Adde Intl Airport', time: '12 mins drive' },
          { name: 'Village Market', time: '8 mins walk' },
        ],
        commute: [
          { name: 'Business District', time: '15 mins' },
          { name: 'Port Area', time: '20 mins' },
          { name: 'United Nations Compound', time: '10 mins' },
        ],
      },
      {
        id: 2,
        title: 'Sea-View Apartment',
        type: 'Apartment',
        location: 'Abdiaziz, Mogadishu, Somalia',
        shortLocation: 'Abdiaziz, Mogadishu, Somalia',
        price: 1200,
        beds: 2,
        baths: 2,
        sqft: 150,
        status: 'New',
        image: home,
        gallery: [home, home, home, home],
        lat: 2.0686,
        lng: 45.3692,
        landlordVerified: true,
        whyLocation: [
          {
            title: 'Quiet Area',
            text: 'Ideal for a calm residential lifestyle.',
          },
          {
            title: 'Ocean View',
            text: 'Enjoy natural light and open-air scenery.',
          },
          {
            title: 'Reliable Utilities',
            text: 'Stable water and backup power support.',
          },
        ],
        nearbyLandmarks: [
          { name: 'Seafront Road', time: '3 mins drive' },
          { name: 'Local Cafes', time: '6 mins walk' },
          { name: 'School Area', time: '10 mins drive' },
        ],
        commute: [
          { name: 'Business District', time: '18 mins' },
          { name: 'Airport', time: '22 mins' },
          { name: 'Port Area', time: '14 mins' },
        ],
      },
      {
        id: 3,
        title: 'Executive Modern Home',
        type: 'Villa',
        location: 'Karaan District, Mogadishu, Somalia',
        shortLocation: 'Karaan District, Mogadishu, Somalia',
        price: 950,
        beds: 3,
        baths: 2,
        sqft: 210,
        status: 'Verified',
        image: home,
        gallery: [home, home, home, home],
        lat: 2.0901,
        lng: 45.3561,
        landlordVerified: false,
        whyLocation: [
          {
            title: 'Growing Neighborhood',
            text: 'A balanced area for long-term family living.',
          },
          {
            title: 'Accessible Roads',
            text: 'Easy connection to main roads and services.',
          },
          {
            title: 'Practical Lifestyle',
            text: 'Close to schools, shops, and daily essentials.',
          },
        ],
        nearbyLandmarks: [
          { name: 'Main Road', time: '4 mins drive' },
          { name: 'Market Center', time: '9 mins drive' },
          { name: 'School', time: '7 mins walk' },
        ],
        commute: [
          { name: 'Business District', time: '20 mins' },
          { name: 'Airport', time: '28 mins' },
          { name: 'Port Area', time: '25 mins' },
        ],
      },
      {
        id: 4,
        title: 'Cozy Family House',
        type: 'Homestay',
        location: 'Hamar Weyne, Mogadishu, Somalia',
        shortLocation: 'Hamar Weyne, Mogadishu, Somalia',
        price: 650,
        beds: 2,
        baths: 1,
        sqft: 95,
        status: 'Verified',
        image: home,
        gallery: [home, home, home, home],
        lat: 2.0375,
        lng: 45.3479,
        landlordVerified: true,
        whyLocation: [
          {
            title: 'Historic Area',
            text: 'A well-known district with strong community feel.',
          },
          {
            title: 'Walkable Access',
            text: 'Daily services and shops are within reach.',
          },
          {
            title: 'Affordable Living',
            text: 'A good option for practical and modest budgets.',
          },
        ],
        nearbyLandmarks: [
          { name: 'Village Market', time: '6 mins walk' },
          { name: 'Local Mosque', time: '4 mins walk' },
          { name: 'Bus Stop', time: '3 mins drive' },
        ],
        commute: [
          { name: 'Business District', time: '17 mins' },
          { name: 'Airport', time: '24 mins' },
          { name: 'Port Area', time: '11 mins' },
        ],
      },
      {
        id: 5,
        title: 'Waberi Luxury Suite',
        type: 'Penthouse',
        location: 'Waberi, Mogadishu, Somalia',
        shortLocation: 'Waberi, Mogadishu, Somalia',
        price: 2500,
        beds: 5,
        baths: 4,
        sqft: 450,
        status: 'Verified',
        image: home,
        gallery: [home, home, home, home],
        lat: 2.0502,
        lng: 45.3314,
        landlordVerified: true,
        whyLocation: [
          {
            title: 'Premium District',
            text: 'One of the city’s highly desired residential areas.',
          },
          {
            title: 'Modern Services',
            text: 'Close to premium shopping and dining options.',
          },
          {
            title: 'Secure Environment',
            text: 'Suitable for executive and family living.',
          },
        ],
        nearbyLandmarks: [
          { name: 'City Mall', time: '8 mins drive' },
          { name: 'Airport Road', time: '10 mins drive' },
          { name: 'Hospital', time: '7 mins drive' },
        ],
        commute: [
          { name: 'Business District', time: '12 mins' },
          { name: 'Airport', time: '14 mins' },
          { name: 'Port Area', time: '18 mins' },
        ],
      },
      {
        id: 6,
        title: 'Urban Loft Suite',
        type: 'Apartment',
        location: 'Hamar Jajab, Mogadishu, Somalia',
        shortLocation: 'Hamar Jajab, Mogadishu, Somalia',
        price: 500,
        beds: 1,
        baths: 1,
        sqft: 75,
        status: 'Pending',
        image: home,
        gallery: [home, home, home, home],
        lat: 2.032,
        lng: 45.35,
        landlordVerified: false,
        whyLocation: [
          {
            title: 'Compact City Living',
            text: 'Ideal for individuals who want a simple lifestyle.',
          },
          {
            title: 'Central Access',
            text: 'Good access to key parts of the city.',
          },
          {
            title: 'Affordable Option',
            text: 'Lower monthly rent compared to premium districts.',
          },
        ],
        nearbyLandmarks: [
          { name: 'Mini Market', time: '5 mins walk' },
          { name: 'Main Junction', time: '6 mins drive' },
          { name: 'Port Route', time: '9 mins drive' },
        ],
        commute: [
          { name: 'Business District', time: '16 mins' },
          { name: 'Airport', time: '23 mins' },
          { name: 'Port Area', time: '12 mins' },
        ],
      },
      {
        id: 7,
        title: 'Modern Townhouse',
        type: 'Townhouse',
        location: 'Wadajir, Mogadishu, Somalia',
        shortLocation: 'Wadajir, Mogadishu, Somalia',
        price: 1100,
        beds: 3,
        baths: 2,
        sqft: 170,
        status: 'Verified',
        image: home,
        gallery: [home, home, home, home],
        lat: 2.014,
        lng: 45.291,
        landlordVerified: true,
        whyLocation: [
          {
            title: 'Strong Connectivity',
            text: 'Convenient road access to residential and business areas.',
          },
          {
            title: 'Family Friendly',
            text: 'Suitable for medium-sized households.',
          },
          {
            title: 'Balanced Value',
            text: 'Modern comfort at a practical rent level.',
          },
        ],
        nearbyLandmarks: [
          { name: 'Community Center', time: '7 mins walk' },
          { name: 'Fuel Station', time: '4 mins drive' },
          { name: 'Shopping Area', time: '8 mins drive' },
        ],
        commute: [
          { name: 'Business District', time: '19 mins' },
          { name: 'Airport', time: '11 mins' },
          { name: 'Port Area', time: '27 mins' },
        ],
      },
      {
        id: 8,
        title: 'Beachside Homestay',
        type: 'Homestay',
        location: 'Shangani, Mogadishu, Somalia',
        shortLocation: 'Shangani, Mogadishu, Somalia',
        price: 900,
        beds: 2,
        baths: 2,
        sqft: 120,
        status: 'New',
        image: home,
        gallery: [home, home, home, home],
        lat: 2.0379,
        lng: 45.3442,
        landlordVerified: true,
        whyLocation: [
          {
            title: 'Coastal Lifestyle',
            text: 'Enjoy nearby beach access and open air.',
          },
          {
            title: 'Relaxed Setting',
            text: 'A more laid-back area for comfortable stays.',
          },
          {
            title: 'Visitor Friendly',
            text: 'Great for short and medium-term renters.',
          },
        ],
        nearbyLandmarks: [
          { name: 'Beachfront', time: '4 mins walk' },
          { name: 'Cafe Street', time: '6 mins walk' },
          { name: 'Historic Center', time: '8 mins drive' },
        ],
        commute: [
          { name: 'Business District', time: '14 mins' },
          { name: 'Airport', time: '21 mins' },
          { name: 'Port Area', time: '13 mins' },
        ],
      },
      {
        id: 9,
        title: 'Comfort Apartment',
        type: 'Apartment',
        location: 'Yaqshid, Mogadishu, Somalia',
        shortLocation: 'Yaqshid, Mogadishu, Somalia',
        price: 700,
        beds: 2,
        baths: 1,
        sqft: 98,
        status: 'Verified',
        image: home,
        gallery: [home, home, home, home],
        lat: 2.083,
        lng: 45.362,
        landlordVerified: false,
        whyLocation: [
          {
            title: 'Practical Area',
            text: 'Good option for working professionals and couples.',
          },
          {
            title: 'Daily Essentials Nearby',
            text: 'Shops and services are easy to reach.',
          },
          {
            title: 'Budget Friendly',
            text: 'Comfortable living without premium pricing.',
          },
        ],
        nearbyLandmarks: [
          { name: 'Neighborhood Market', time: '5 mins walk' },
          { name: 'Health Center', time: '7 mins drive' },
          { name: 'School Zone', time: '8 mins drive' },
        ],
        commute: [
          { name: 'Business District', time: '22 mins' },
          { name: 'Airport', time: '30 mins' },
          { name: 'Port Area', time: '24 mins' },
        ],
      },
      {
        id: 10,
        title: 'Elite Penthouse',
        type: 'Penthouse',
        location: 'Bondhere, Mogadishu, Somalia',
        shortLocation: 'Bondhere, Mogadishu, Somalia',
        price: 3000,
        beds: 4,
        baths: 4,
        sqft: 500,
        status: 'Verified',
        image: home,
        gallery: [home, home, home, home],
        lat: 2.048,
        lng: 45.35,
        landlordVerified: true,
        whyLocation: [
          {
            title: 'Prestige Address',
            text: 'Located in a highly recognized part of the city.',
          },
          {
            title: 'Large Living Space',
            text: 'Perfect for luxury-focused residents.',
          },
          {
            title: 'Executive Comfort',
            text: 'Designed for premium urban living.',
          },
        ],
        nearbyLandmarks: [
          { name: 'Government Offices', time: '9 mins drive' },
          { name: 'Fine Dining Area', time: '7 mins drive' },
          { name: 'Main Avenue', time: '5 mins drive' },
        ],
        commute: [
          { name: 'Business District', time: '13 mins' },
          { name: 'Airport', time: '19 mins' },
          { name: 'Port Area', time: '15 mins' },
        ],
      },
      {
        id: 11,
        title: 'Garden Villa',
        type: 'Villa',
        location: 'Daynile, Mogadishu, Somalia',
        shortLocation: 'Daynile, Mogadishu, Somalia',
        price: 1400,
        beds: 4,
        baths: 3,
        sqft: 280,
        status: 'Verified',
        image: home,
        gallery: [home, home, home, home],
        lat: 2.072,
        lng: 45.284,
        landlordVerified: true,
        whyLocation: [
          {
            title: 'Spacious Environment',
            text: 'A good area for larger homes and family compounds.',
          },
          {
            title: 'Peaceful Living',
            text: 'More open surroundings compared to central districts.',
          },
          {
            title: 'Long-Term Value',
            text: 'Well suited for stable residential living.',
          },
        ],
        nearbyLandmarks: [
          { name: 'Open Market', time: '10 mins drive' },
          { name: 'Main Road Access', time: '6 mins drive' },
          { name: 'School Area', time: '11 mins drive' },
        ],
        commute: [
          { name: 'Business District', time: '26 mins' },
          { name: 'Airport', time: '29 mins' },
          { name: 'Port Area', time: '33 mins' },
        ],
      },
      {
        id: 12,
        title: 'Simple Starter Flat',
        type: 'Apartment',
        location: 'Kaxda, Mogadishu, Somalia',
        shortLocation: 'Kaxda, Mogadishu, Somalia',
        price: 450,
        beds: 1,
        baths: 1,
        sqft: 68,
        status: 'Pending',
        image: home,
        gallery: [home, home, home, home],
        lat: 2.095,
        lng: 45.31,
        landlordVerified: false,
        whyLocation: [
          {
            title: 'Affordable Entry Option',
            text: 'Suitable for first-time renters or solo living.',
          },
          {
            title: 'Developing Area',
            text: 'Neighborhood continues to grow and improve.',
          },
          {
            title: 'Simple Lifestyle',
            text: 'Best for renters who want basic, practical housing.',
          },
        ],
        nearbyLandmarks: [
          { name: 'Local Shops', time: '7 mins walk' },
          { name: 'Transport Stop', time: '5 mins drive' },
          { name: 'Community Services', time: '9 mins drive' },
        ],
        commute: [
          { name: 'Business District', time: '29 mins' },
          { name: 'Airport', time: '32 mins' },
          { name: 'Port Area', time: '31 mins' },
        ],
      },
    ],
    []
  )

  const property = properties.find((item) => item.id === Number(id))

  if (!property) {
    return (
      <section className="bg-[#f8fafc] py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-2xl font-bold text-slate-900">Property not found</h2>
          <p className="mt-2 text-slate-500">
            The property you are looking for does not exist.
          </p>
          <Link
            to="/rentals"
            className="mt-6 inline-flex rounded-[2px] px-5 py-3 text-sm font-semibold text-white"
            style={{ backgroundColor: brand }}
          >
            Back to rentals
          </Link>
        </div>
      </section>
    )
  }

  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${property.lng - 0.03}%2C${property.lat - 0.02}%2C${property.lng + 0.03}%2C${property.lat + 0.02}&layer=mapnik&marker=${property.lat}%2C${property.lng}`

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Inquiry sent for ${property.title}`)
  }

  return (
    <div>
        <RentsHero/>
    <section className="bg-[#f8fafc] py-8 sm:py-10 lg:py-20">
      <div className="mx-auto container p-4">
        <div className="mb-6">
          <Link
            to="/rent"
            className="text-sm font-medium text-gray-600 bg-gray-100 p-2 border border-gray-300 rounded-[2px] inline-flex items-center gap-1"
          
          >
            Back to rentals
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0">
            <div className="overflow-hidden rounded-[2px] border border-slate-200 bg-white shadow-sm">
              <div className="relative">
                <img
                  src={property.image}
                  alt={property.title}
                  className="h-[260px] w-full object-cover sm:h-[340px] lg:h-[420px]"
                />
                <div className="absolute bottom-4 left-4 rounded-[2px] bg-black/65 px-3 py-2 text-xs font-medium text-white">
                  1/24 Photos
                </div>
              </div>

              <div className="p-4 sm:p-5">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="min-w-0">
                    <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                      {property.title}
                    </h1>
                    <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                      <MapPin className="h-4 w-4 shrink-0" />
                      <span>{property.shortLocation}</span>
                    </div>
                  </div>

                  <div
                    className="w-full rounded-[2px] px-5 py-4 text-white md:w-auto"
                    style={{ backgroundColor: brand }}
                  >
                    <p className="text-[11px] uppercase tracking-[0.18em] text-white/80">
                      Monthly Rent
                    </p>
                    <p className="mt-1 text-3xl font-bold">
                      ${property.price.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
                  <div className="rounded-[2px] border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-slate-500">
                      <BedDouble className="h-4 w-4" />
                      <span className="text-xs">Bedrooms</span>
                    </div>
                    <p className="mt-1 text-base font-bold text-slate-900">
                      {property.beds} Beds
                    </p>
                  </div>

                  <div className="rounded-[2px] border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-slate-500">
                      <Bath className="h-4 w-4" />
                      <span className="text-xs">Bathrooms</span>
                    </div>
                    <p className="mt-1 text-base font-bold text-slate-900">
                      {property.baths} Baths
                    </p>
                  </div>

                  <div className="rounded-[2px] border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-slate-500">
                      <Maximize className="h-4 w-4" />
                      <span className="text-xs">Size</span>
                    </div>
                    <p className="mt-1 text-base font-bold text-slate-900">
                      {property.sqft} sqm
                    </p>
                  </div>

                  <div className="rounded-[2px] border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-slate-500">
                      <ShieldCheck className="h-4 w-4" />
                      <span className="text-xs">Status</span>
                    </div>
                    <p className="mt-1 text-base font-bold text-slate-900">
                      {property.status}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-[2px] border border-slate-200 bg-white shadow-sm">
              <div className="p-4 sm:p-5">
                <h2 className="text-xl font-bold text-slate-900">
                  Location & Neighborhood
                </h2>

                <div className="mt-4 overflow-hidden rounded-[2px] border border-slate-200">
                  <iframe
                    title="Property Location Map"
                    src={mapSrc}
                    className="h-[260px] w-full sm:h-[340px]"
                    loading="lazy"
                  />
                </div>

                <div className="mt-5 grid gap-6 md:grid-cols-2">
                  <div>
                    <div className="mb-3 flex items-center gap-2 text-slate-900">
                      <Landmark className="h-4 w-4" style={{ color: brand }} />
                      <h3 className="font-semibold">Nearby Landmarks</h3>
                    </div>

                    <div className="space-y-3">
                      {property.nearbyLandmarks.map((item) => (
                        <div
                          key={item.name}
                          className="flex items-center justify-between text-sm"
                        >
                          <span className="text-slate-600">{item.name}</span>
                          <span className="font-semibold" style={{ color: brand }}>
                            {item.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-3 flex items-center gap-2 text-slate-900">
                      <Clock3 className="h-4 w-4" style={{ color: brand }} />
                      <h3 className="font-semibold">Average Commute</h3>
                    </div>

                    <div className="space-y-3">
                      {property.commute.map((item) => (
                        <div
                          key={item.name}
                          className="flex items-center justify-between text-sm"
                        >
                          <span className="text-slate-600">{item.name}</span>
                          <span className="font-semibold" style={{ color: brand }}>
                            {item.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <a
                  href={`https://www.openstreetmap.org/?mlat=${property.lat}&mlon=${property.lng}#map=15/${property.lat}/${property.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-[2px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700"
                >
                  <Navigation className="h-4 w-4" />
                  View Interactive Map
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2px] border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-xl font-bold text-slate-900">Direct Inquiry</h2>
                {property.landlordVerified && (
                  <span className="rounded-full bg-green-100 px-3 py-1 text-[11px] font-semibold text-green-700">
                    Verified Landlord
                  </span>
                )}
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="mb-2 block text-[11px] font-semibold uppercase text-slate-500">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className="w-full rounded-[2px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[11px] font-semibold uppercase text-slate-500">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="email@example.com"
                    className="w-full rounded-[2px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[11px] font-semibold uppercase text-slate-500">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+252..."
                    className="w-full rounded-[2px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[11px] font-semibold uppercase text-slate-500">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    value={form.message}
                    onChange={handleChange}
                    className="w-full rounded-[2px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-[2px] px-4 py-3 text-sm font-semibold text-white transition hover:opacity-95"
                  style={{ backgroundColor: brand }}
                >
                  Send Inquiry
                </button>
              </form>
            </div>

            <div className="rounded-[2px] border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <h3 className="text-lg font-bold text-slate-900">Why this location?</h3>

              <div className="mt-4 space-y-4">
                {property.whyLocation.map((item) => (
                  <div key={item.title} className="flex gap-3">
                    <div
                      className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                      style={{ backgroundColor: `${brand}15`, color: brand }}
                    >
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">{item.title}</h4>
                      <p className="mt-1 text-sm text-slate-500">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2px] border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <h3 className="text-lg font-bold text-slate-900">Quick access</h3>
              <div className="mt-4 space-y-3 text-sm text-slate-600">
                <div className="flex items-center gap-3">
                  <Plane className="h-4 w-4" style={{ color: brand }} />
                  <span>Fast route to airport and city roads</span>
                </div>
                <div className="flex items-center gap-3">
                  <Landmark className="h-4 w-4" style={{ color: brand }} />
                  <span>Close to daily essentials and landmarks</span>
                </div>
                <div className="flex items-center gap-3">
                  <Navigation className="h-4 w-4" style={{ color: brand }} />
                  <span>Easy navigation for first-time visitors</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <Footer/>
    </div>
  )
}

export default RentalDetails