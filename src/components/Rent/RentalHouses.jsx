import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  MapPin,
  Heart,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Wifi,
  Car,
  Shield,
  BedDouble,
  Bath,
  Maximize,
  Sofa,
} from 'lucide-react'
import home from '../../assets/homestay.jpg'

function RentalHouses() {
  const brand = '#1447e6'
  const propertiesPerPage = 6

  const properties = useMemo(
    () => [
      {
        id: 1,
        title: 'Modern 5-Bed Luxury Villa',
        type: 'Villa',
        location: 'Shingani District, Mogadishu, Somalia',
        price: 2500,
        beds: 5,
        baths: 4,
        sqft: 450,
        status: 'Verified',
        image: home,
        amenities: ['Wi-Fi', 'Parking', 'Security', 'Furnished'],
        lat: 2.0416,
        lng: 45.3435,
      },
      {
        id: 2,
        title: 'Sea-View Apartment',
        type: 'Apartment',
        location: 'Abdiaziz, Mogadishu, Somalia',
        price: 1200,
        beds: 2,
        baths: 2,
        sqft: 150,
        status: 'New',
        image: home,
        amenities: ['Wi-Fi', 'Security'],
        lat: 2.0686,
        lng: 45.3692,
      },
      {
        id: 3,
        title: 'Executive Modern Home',
        type: 'Villa',
        location: 'Karaan District, Mogadishu, Somalia',
        price: 950,
        beds: 3,
        baths: 2,
        sqft: 210,
        status: 'Verified',
        image: home,
        amenities: ['Parking', 'Security', 'Furnished'],
        lat: 2.0901,
        lng: 45.3561,
      },
      {
        id: 4,
        title: 'Cozy Family House',
        type: 'Homestay',
        location: 'Hamar Weyne, Mogadishu, Somalia',
        price: 650,
        beds: 2,
        baths: 1,
        sqft: 95,
        status: 'Verified',
        image: home,
        amenities: ['Wi-Fi'],
        lat: 2.0375,
        lng: 45.3479,
      },
      {
        id: 5,
        title: 'Waberi Luxury Suite',
        type: 'Penthouse',
        location: 'Waberi, Mogadishu, Somalia',
        price: 2500,
        beds: 5,
        baths: 4,
        sqft: 450,
        status: 'Verified',
        image: home,
        amenities: ['Wi-Fi', 'Parking', 'Security', 'Furnished'],
        lat: 2.0502,
        lng: 45.3314,
      },
      {
        id: 6,
        title: 'Urban Loft Suite',
        type: 'Apartment',
        location: 'Hamar Jajab, Mogadishu, Somalia',
        price: 500,
        beds: 1,
        baths: 1,
        sqft: 75,
        status: 'Pending',
        image: home,
        amenities: ['Wi-Fi'],
        lat: 2.032,
        lng: 45.35,
      },
      {
        id: 7,
        title: 'Modern Townhouse',
        type: 'Townhouse',
        location: 'Wadajir, Mogadishu, Somalia',
        price: 1100,
        beds: 3,
        baths: 2,
        sqft: 170,
        status: 'Verified',
        image: home,
        amenities: ['Parking', 'Security'],
        lat: 2.014,
        lng: 45.291,
      },
      {
        id: 8,
        title: 'Beachside Homestay',
        type: 'Homestay',
        location: 'Shangani, Mogadishu, Somalia',
        price: 900,
        beds: 2,
        baths: 2,
        sqft: 120,
        status: 'New',
        image: home,
        amenities: ['Wi-Fi', 'Furnished'],
        lat: 2.0379,
        lng: 45.3442,
      },
      {
        id: 9,
        title: 'Comfort Apartment',
        type: 'Apartment',
        location: 'Yaqshid, Mogadishu, Somalia',
        price: 700,
        beds: 2,
        baths: 1,
        sqft: 98,
        status: 'Verified',
        image: home,
        amenities: ['Wi-Fi', 'Parking'],
        lat: 2.083,
        lng: 45.362,
      },
      {
        id: 10,
        title: 'Elite Penthouse',
        type: 'Penthouse',
        location: 'Bondhere, Mogadishu, Somalia',
        price: 3000,
        beds: 4,
        baths: 4,
        sqft: 500,
        status: 'Verified',
        image: home,
        amenities: ['Wi-Fi', 'Parking', 'Security', 'Furnished'],
        lat: 2.048,
        lng: 45.35,
      },
      {
        id: 11,
        title: 'Garden Villa',
        type: 'Villa',
        location: 'Daynile, Mogadishu, Somalia',
        price: 1400,
        beds: 4,
        baths: 3,
        sqft: 280,
        status: 'Verified',
        image: home,
        amenities: ['Parking', 'Security', 'Furnished'],
        lat: 2.072,
        lng: 45.284,
      },
      {
        id: 12,
        title: 'Simple Starter Flat',
        type: 'Apartment',
        location: 'Kaxda, Mogadishu, Somalia',
        price: 450,
        beds: 1,
        baths: 1,
        sqft: 68,
        status: 'Pending',
        image: home,
        amenities: ['Security'],
        lat: 2.095,
        lng: 45.31,
      },
    ],
    []
  )

  const [searchLocation, setSearchLocation] = useState('')
  const [selectedType, setSelectedType] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [bedroomFilter, setBedroomFilter] = useState('Any')
  const [selectedAmenities, setSelectedAmenities] = useState([])
  const [favorites, setFavorites] = useState([])
  const [sortBy, setSortBy] = useState('newest')
  const [currentPage, setCurrentPage] = useState(1)

  const types = ['Villa', 'Apartment', 'Penthouse', 'Townhouse', 'Homestay']
  const bedroomOptions = ['Any', '1', '2', '3', '4+']
  const amenities = [
    { label: 'Wi-Fi', icon: Wifi },
    { label: 'Parking', icon: Car },
    { label: 'Security', icon: Shield },
    { label: 'Furnished', icon: Sofa },
  ]

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleTypeChange = (type) => {
    setCurrentPage(1)
    setSelectedType((prev) => (prev === type ? '' : type))
  }

  const toggleAmenity = (amenity) => {
    setCurrentPage(1)
    setSelectedAmenities((prev) =>
      prev.includes(amenity)
        ? prev.filter((item) => item !== amenity)
        : [...prev, amenity]
    )
  }

  const clearFilters = () => {
    setSearchLocation('')
    setSelectedType('')
    setMinPrice('')
    setMaxPrice('')
    setBedroomFilter('Any')
    setSelectedAmenities([])
    setSortBy('newest')
    setCurrentPage(1)
  }

  const filteredProperties = useMemo(() => {
    let result = [...properties]

    if (searchLocation.trim()) {
      const query = searchLocation.toLowerCase()
      result = result.filter((property) =>
        property.location.toLowerCase().includes(query)
      )
    }

    if (selectedType) {
      result = result.filter((property) => property.type === selectedType)
    }

    if (minPrice !== '') {
      result = result.filter((property) => property.price >= Number(minPrice))
    }

    if (maxPrice !== '') {
      result = result.filter((property) => property.price <= Number(maxPrice))
    }

    if (bedroomFilter !== 'Any') {
      if (bedroomFilter === '4+') {
        result = result.filter((property) => property.beds >= 4)
      } else {
        result = result.filter(
          (property) => property.beds === Number(bedroomFilter)
        )
      }
    }

    if (selectedAmenities.length > 0) {
      result = result.filter((property) =>
        selectedAmenities.every((amenity) => property.amenities.includes(amenity))
      )
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'beds') {
      result.sort((a, b) => b.beds - a.beds)
    } else {
      result.sort((a, b) => b.id - a.id)
    }

    return result
  }, [
    properties,
    searchLocation,
    selectedType,
    minPrice,
    maxPrice,
    bedroomFilter,
    selectedAmenities,
    sortBy,
  ])

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProperties.length / propertiesPerPage)
  )

  const paginatedProperties = useMemo(() => {
    const start = (currentPage - 1) * propertiesPerPage
    return filteredProperties.slice(start, start + propertiesPerPage)
  }, [filteredProperties, currentPage])

  const visiblePages = useMemo(() => {
    const pages = []
    for (let i = 1; i <= totalPages; i += 1) pages.push(i)
    return pages
  }, [totalPages])

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages)
  }, [currentPage, totalPages])

  return (
    <section className="bg-[#f8fafc] py-10 sm:py-12 lg:py-16">
      <div className="mx-auto container p-4">
        <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="h-fit rounded-[2px] border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                Filters
              </h3>
              <button
                type="button"
                onClick={clearFilters}
                className="cursor-pointer text-xs font-semibold transition hover:opacity-80"
                style={{ color: brand }}
              >
                Clear all
              </button>
            </div>

            <div className="mt-5 space-y-5 sm:mt-6 sm:space-y-6">
              <div>
                <label className="mb-2 block text-[11px] font-semibold uppercase tracking-wide text-slate-600 sm:text-xs">
                  Search Location
                </label>
                <div className="flex items-center gap-2 rounded-[2px] border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-500">
                  <MapPin className="h-4 w-4 shrink-0" />
                  <input
                    type="text"
                    value={searchLocation}
                    onChange={(e) => {
                      setSearchLocation(e.target.value)
                      setCurrentPage(1)
                    }}
                    placeholder="Search Location"
                    className="w-full bg-transparent outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-600 sm:text-xs">
                  Property Type
                </h4>
                <div className="mt-3 space-y-2.5">
                  {types.map((type) => (
                    <label
                      key={type}
                      className="flex cursor-pointer items-center gap-3 text-sm text-slate-600"
                    >
                      <input
                        type="checkbox"
                        checked={selectedType === type}
                        onChange={() => handleTypeChange(type)}
                        className="h-4 w-4 rounded border-slate-300"
                        style={{ accentColor: brand }}
                      />
                      <span>{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-600 sm:text-xs">
                  Monthly Rent (USD)
                </h4>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    value={minPrice}
                    onChange={(e) => {
                      setMinPrice(e.target.value)
                      setCurrentPage(1)
                    }}
                    placeholder="Min"
                    className="min-w-0 rounded-[2px] border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-600 outline-none placeholder:text-slate-400"
                  />
                  <input
                    type="number"
                    value={maxPrice}
                    onChange={(e) => {
                      setMaxPrice(e.target.value)
                      setCurrentPage(1)
                    }}
                    placeholder="Max"
                    className="min-w-0 rounded-[2px] border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-600 outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-600 sm:text-xs">
                  Bedrooms
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {bedroomOptions.map((item) => {
                    const isActive = bedroomFilter === item
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => {
                          setBedroomFilter(item)
                          setCurrentPage(1)
                        }}
                        className="cursor-pointer min-w-[42px] rounded-[2px] border px-3 py-2 text-[11px] font-semibold transition sm:text-xs"
                        style={{
                          borderColor: isActive ? brand : '#e2e8f0',
                          backgroundColor: isActive ? brand : '#ffffff',
                          color: isActive ? '#ffffff' : '#475569',
                        }}
                      >
                        {item}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-600 sm:text-xs">
                  Amenities
                </h4>
                <div className="mt-3 space-y-3">
                  {amenities.map((item) => {
                    const Icon = item.icon
                    return (
                      <label
                        key={item.label}
                        className="flex cursor-pointer items-center gap-3 text-sm text-slate-600"
                      >
                        <input
                          type="checkbox"
                          checked={selectedAmenities.includes(item.label)}
                          onChange={() => toggleAmenity(item.label)}
                          className="h-4 w-4 rounded border-slate-300"
                          style={{ accentColor: brand }}
                        />
                        <Icon className="h-4 w-4 shrink-0 text-slate-400" />
                        <span>{item.label}</span>
                      </label>
                    )
                  })}
                </div>
              </div>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="flex flex-col gap-4 rounded-[2px] border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div className="min-w-0">
                <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                  Rentals in Mogadishu
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Showing All properties matching your
                  criteria
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
                <span className="text-sm font-medium text-slate-500">
                  Sort by:
                </span>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value)
                      setCurrentPage(1)
                    }}
                    className="cursor-pointer appearance-none rounded-[2px] border border-slate-200 bg-white px-3 py-2 pr-9 text-sm font-medium text-slate-600 outline-none"
                  >
                    <option value="newest">Newest Listings</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="beds">Most Bedrooms</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3 sm:gap-5">
              {paginatedProperties.map((property) => {
                const isFav = favorites.includes(property.id)
                const isNew = property.status === 'New'
                const isPending = property.status === 'Pending'

                return (
                  <article
                    key={property.id}
                    className="group overflow-hidden rounded-[2px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={property.image}
                        alt={property.title}
                        className="h-48 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-52"
                      />

                      <div className="absolute left-3 top-3 flex flex-wrap items-center gap-2">
                        <span
                          className="rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white"
                          style={{
                            backgroundColor: isPending ? '#94a3b8' : '#10b981',
                          }}
                        >
                          {property.status}
                        </span>

                        {isNew && (
                          <span
                            className="rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white"
                            style={{ backgroundColor: brand }}
                          >
                            New
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleFavorite(property.id)}
                        className="absolute right-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur transition hover:scale-105"
                      >
                        <Heart
                          className="h-4 w-4"
                          fill={isFav ? brand : 'transparent'}
                          color={isFav ? brand : '#94a3b8'}
                        />
                      </button>
                    </div>

                    <div className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="line-clamp-1 min-w-0 text-base font-bold text-slate-900 sm:text-lg">
                          {property.title}
                        </h3>
                        <div className="shrink-0 text-right">
                          <p
                            className="text-lg font-bold leading-none sm:text-xl"
                            style={{ color: brand }}
                          >
                            ${property.price.toLocaleString()}
                          </p>
                          <p className="mt-1 text-[11px] text-slate-400">
                            /month
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                        <MapPin className="h-4 w-4 shrink-0" />
                        <span className="line-clamp-1">{property.location}</span>
                      </div>

                      <div className="mt-4 grid grid-cols-3 rounded-[2px] bg-slate-50 p-3 text-center">
                        <div>
                          <div className="flex items-center justify-center gap-1 text-slate-700">
                            <BedDouble className="h-4 w-4" />
                            <span className="text-sm font-semibold">
                              {property.beds}
                            </span>
                          </div>
                          <p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-slate-400 sm:text-[11px]">
                            Beds
                          </p>
                        </div>
                        <div className="border-x border-slate-200">
                          <div className="flex items-center justify-center gap-1 text-slate-700">
                            <Bath className="h-4 w-4" />
                            <span className="text-sm font-semibold">
                              {property.baths}
                            </span>
                          </div>
                          <p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-slate-400 sm:text-[11px]">
                            Baths
                          </p>
                        </div>
                        <div>
                          <div className="flex items-center justify-center gap-1 text-slate-700">
                            <Maximize className="h-4 w-4" />
                            <span className="text-sm font-semibold">
                              {property.sqft.toLocaleString()} sqm
                            </span>
                          </div>
                          <p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-slate-400 sm:text-[11px]">
                            Size
                          </p>
                        </div>
                      </div>

                      <Link
                        to={`/rental/${property.id}`}
                        className="mt-4 inline-flex w-full cursor-pointer items-center justify-center rounded-[2px] px-4 py-3 text-sm font-semibold text-white transition hover:opacity-95"
                        style={{ backgroundColor: brand }}
                      >
                        View Details
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>

            {paginatedProperties.length === 0 && (
              <div className="mt-6 rounded-[2px] border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
                <h3 className="text-lg font-bold text-slate-900">
                  No properties found
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Try adjusting your filters or clearing them to see more rentals.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 inline-flex cursor-pointer items-center justify-center rounded-[2px] px-4 py-2.5 text-sm font-semibold text-white"
                  style={{ backgroundColor: brand }}
                >
                  Clear filters
                </button>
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

              {visiblePages.map((page) => {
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
        </div>
      </div>
    </section>
  )
}

export default RentalHouses