import React, { useState } from 'react'
import {
  Mail,
  Phone,
  MapPin,
  Clock3,
  Send,
  Facebook,
  Instagram,
  Linkedin,
} from 'lucide-react'

function ContactsForm() {
  const brand = '#1447e6'

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Your message has been sent successfully.')
  }

  const mapSrc =
    'https://www.openstreetmap.org/export/embed.html?bbox=45.3000%2C2.0000%2C45.3900%2C2.0900&layer=mapnik&marker=2.0469%2C45.3182'

  return (
    <section className="bg-[#f8fafc] py-10 sm:py-12 lg:py-16">
      <div className="mx-auto container p-4">
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="inline-flex rounded-[2px] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em]"
            style={{
              backgroundColor: `${brand}12`,
              color: brand,
            }}
          >
            Contact Us
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Let’s Talk About Your Next Rental
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Reach out for rental inquiries, partnership opportunities, or support.
            Our team is ready to help you find the right home with confidence.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <div className="rounded-[2px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h3 className="text-xl font-bold text-slate-900">Get in Touch</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                We usually respond within one business day. You can contact us by
                email, phone, or by visiting our office location.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] text-white"
                    style={{ backgroundColor: brand }}
                  >
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Email Address</p>
                    <p className="mt-1 text-sm text-slate-500">info@yourrental.com</p>
                    <p className="text-sm text-slate-500">support@yourrental.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] text-white"
                    style={{ backgroundColor: brand }}
                  >
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Phone Number</p>
                    <p className="mt-1 text-sm text-slate-500">+252 61 234 5678</p>
                    <p className="text-sm text-slate-500">+252 63 987 6543</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] text-white"
                    style={{ backgroundColor: brand }}
                  >
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Office Address</p>
                    <p className="mt-1 text-sm text-slate-500">
                      KM4, Hodan District, Mogadishu, Somalia
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] text-white"
                    style={{ backgroundColor: brand }}
                  >
                    <Clock3 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Working Hours</p>
                    <p className="mt-1 text-sm text-slate-500">
                      Saturday - Thursday: 8:00 AM - 6:00 PM
                    </p>
                    <p className="text-sm text-slate-500">Friday: Closed</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-6">
                <p className="text-sm font-semibold text-slate-900">Follow Us</p>
                <div className="mt-3 flex items-center gap-3">
                  <button
                    type="button"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[2px] border border-slate-200 bg-slate-50 text-slate-600 transition hover:text-white"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = brand
                      e.currentTarget.style.borderColor = brand
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = ''
                      e.currentTarget.style.borderColor = ''
                    }}
                  >
                    <Facebook className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[2px] border border-slate-200 bg-slate-50 text-slate-600 transition hover:text-white"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = brand
                      e.currentTarget.style.borderColor = brand
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = ''
                      e.currentTarget.style.borderColor = ''
                    }}
                  >
                    <Instagram className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[2px] border border-slate-200 bg-slate-50 text-slate-600 transition hover:text-white"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = brand
                      e.currentTarget.style.borderColor = brand
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = ''
                      e.currentTarget.style.borderColor = ''
                    }}
                  >
                    <Linkedin className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            
          </div>

          <div className="rounded-[2px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h3 className="text-xl font-bold text-slate-900">Send Us a Message</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Fill out the form below and we will get back to you as soon as
              possible.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full rounded-[2px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-[2px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+252..."
                    className="w-full rounded-[2px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can we help?"
                    className="w-full rounded-[2px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                  Message
                </label>
                <textarea
                  name="message"
                  rows="7"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full rounded-[2px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400"
                  required
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[2px] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-95 sm:w-auto"
                style={{ backgroundColor: brand }}
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>
            </form>
          </div>

        
        </div>
          <div className=" mt-10 w-full rounded-[2px] border border-slate-200 bg-white shadow-sm">
              <div className="p-5 sm:p-6">
                <h3 className="text-xl font-bold text-slate-900">Our Location</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Visit our office or explore the area on the map below.
                </p>
              </div>

              <div className="border-t border-slate-200">
                <iframe
                  title="Office Location Map"
                  src={mapSrc}
                  className="h-[280px] w-full sm:h-[340px]"
                  loading="lazy"
                />
              </div>
            </div>
      </div>
    </section>
  )
}

export default ContactsForm