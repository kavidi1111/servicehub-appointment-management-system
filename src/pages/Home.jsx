
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  MapPin,
  Star,
  Clock,
  ArrowRight,
  CalendarCheck,
  Scissors,
  Heart,
  Sparkles,
  Dumbbell,
  Wrench,
  Menu,
} from 'lucide-react'
import '../App.css'

const categories = [
  { name: 'Beauty & Salon', icon: Sparkles },
  { name: 'Hair & Grooming', icon: Scissors },
  { name: 'Health & Wellness', icon: Heart },
  { name: 'Fitness', icon: Dumbbell },
  { name: 'Home Services', icon: Wrench },
]

const businesses = [
  {
    id: 1,
    name: 'Glow Beauty Studio',
    category: 'Beauty & Salon',
    location: 'Colombo',
    rating: '4.9',
    reviews: 128,
    time: '30–60 min',
    emoji: '💆‍♀️',
    color: 'bg-pink-100',
    services: 'Facials, Skin Care, Bridal',
  },
  {
    id: 2,
    name: 'The Hair Lounge',
    category: 'Hair & Grooming',
    location: 'Gampaha',
    rating: '4.8',
    reviews: 96,
    time: '20–45 min',
    emoji: '💇‍♀️',
    color: 'bg-purple-100',
    services: 'Haircuts, Styling, Coloring',
  },
  {
    id: 3,
    name: 'Serenity Wellness',
    category: 'Health & Wellness',
    location: 'Negombo',
    rating: '4.9',
    reviews: 84,
    time: '45–90 min',
    emoji: '🌿',
    color: 'bg-green-100',
    services: 'Massage, Relaxation, Therapy',
  },
]

function App() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredBusinesses = businesses.filter((business) => {
    const matchesSearch =
      business.name.toLowerCase().includes(search.toLowerCase()) ||
      business.location.toLowerCase().includes(search.toLowerCase()) ||
      business.category.toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      selectedCategory === 'All' ||
      business.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-white text-gray-900">

      {/* Navbar */}
      <header className="border-b border-gray-100 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <a href="#" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 text-white">
              <CalendarCheck size={23} />
            </div>
            <span className="text-2xl font-bold tracking-tight">
              Service<span className="text-purple-600">Hub</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#" className="font-medium text-purple-600">Home</a>
            <a href="#categories" className="text-gray-600 transition hover:text-purple-600">Categories</a>
            <a href="#businesses" className="text-gray-600 transition hover:text-purple-600">Businesses</a>
            <a href="#about" className="text-gray-600 transition hover:text-purple-600">About Us</a>
          </div>

          
<div className="hidden items-center gap-3 md:flex">
  <Link
    to="/login"
    className="rounded-xl px-5 py-2.5 font-semibold text-gray-700 transition hover:bg-gray-100"
  >
    Log In
  </Link>

  <Link
    to="/register"
    className="rounded-xl bg-purple-600 px-5 py-2.5 font-semibold text-white transition hover:bg-purple-700"
  >
    Sign Up
  </Link>
</div>


          <button className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden" aria-label="Open menu">
            <Menu size={25} />
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <main>
        <section className="hero-section relative overflow-hidden">
          <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">

            <div>
              <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
                <Sparkles size={16} />
                Your time, your choice
              </span>

              <h1 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-6xl">
                Find the right service.
                <span className="text-purple-600"> Book with ease.</span>
              </h1>

              <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
                Discover trusted local businesses and book your appointments
                easily. Your favourite services are just a few clicks away.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#businesses"
                  className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-1 hover:bg-purple-700"
                >
                  Explore Services
                  <ArrowRight size={19} />
                </a>

                <a
                  href="#about"
                  className="rounded-xl border border-gray-200 px-6 py-3.5 font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  Learn More
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-8">
                <div>
                  <p className="text-2xl font-bold text-gray-900">Easy</p>
                  <p className="text-sm text-gray-500">Online Booking</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">Trusted</p>
                  <p className="text-sm text-gray-500">Local Businesses</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">Flexible</p>
                  <p className="text-sm text-gray-500">Appointment Times</p>
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -left-8 top-8 h-40 w-40 rounded-full bg-purple-200 opacity-60 blur-3xl"></div>
              <div className="absolute -bottom-8 -right-5 h-48 w-48 rounded-full bg-pink-200 opacity-60 blur-3xl"></div>

              <div className="relative rounded-3xl border border-purple-100 bg-white p-5 shadow-2xl shadow-purple-100 md:p-8">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Welcome to</p>
                    <h2 className="mt-1 text-2xl font-bold">ServiceHub</h2>
                  </div>
                  <div className="rounded-2xl bg-purple-100 p-3 text-purple-600">
                    <CalendarCheck size={30} />
                  </div>
                </div>

                <div className="mt-7 rounded-2xl bg-purple-50 p-5">
                  <p className="font-semibold text-gray-800">Your next appointment</p>
                  <div className="mt-4 flex items-center gap-4">
                    <div className="rounded-xl bg-white p-3 text-center shadow-sm">
                      <p className="text-xs font-semibold text-purple-600">DEC</p>
                      <p className="text-2xl font-bold">28</p>
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">A little time for yourself</p>
                      <p className="mt-1 text-sm text-gray-500">Choose a service you love</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-pink-100 p-3 text-xl">💇‍♀️</div>
                    <div>
                      <p className="font-semibold">Beauty & Salon</p>
                      <p className="text-sm text-gray-500">Discover nearby salons</p>
                    </div>
                    <ArrowRight className="ml-auto text-gray-400" size={20} />
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-green-100 p-3 text-xl">🌿</div>
                    <div>
                      <p className="font-semibold">Wellness & Care</p>
                      <p className="text-sm text-gray-500">Make time for yourself</p>
                    </div>
                    <ArrowRight className="ml-auto text-gray-400" size={20} />
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2 rounded-xl bg-green-50 p-3 text-sm font-medium text-green-700">
                  <Sparkles size={17} />
                  Simple, convenient and stress-free booking
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Search Section */}
        <section className="relative z-20 mx-auto -mt-1 max-w-5xl px-6 py-10">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-xl shadow-gray-100 md:p-7">
            <h2 className="mb-5 text-xl font-bold">Find your perfect service</h2>

            <div className="flex flex-col gap-3 md:flex-row">
              <div className="flex flex-1 items-center gap-3 rounded-xl border border-gray-200 px-4 py-3 focus-within:border-purple-500">
                <Search className="text-purple-600" size={21} />
                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search businesses or services..."
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>

              <a
                href="#businesses"
                className="flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-7 py-3 font-semibold text-white transition hover:bg-purple-700"
              >
                <Search size={18} />
                Search
              </a>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section id="categories" className="mx-auto max-w-7xl px-6 py-16">
          <div className="text-center">
            <p className="font-semibold text-purple-600">EXPLORE SERVICES</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Browse by Category</h2>
            <p className="mt-3 text-gray-500">Find the services that match your needs.</p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <button
                  key={category.name}
                  onClick={() => {
                    setSelectedCategory(category.name)
                    document.getElementById('businesses')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className={`rounded-2xl border p-5 text-center transition hover:-translate-y-1 hover:border-purple-300 hover:shadow-lg ${
                    selectedCategory === category.name
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-100 bg-white'
                  }`}
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
                    <Icon size={27} />
                  </div>
                  <p className="mt-4 text-sm font-semibold">{category.name}</p>
                </button>
              )
            })}
          </div>
        </section>

        {/* Featured Businesses */}
        <section id="businesses" className="bg-gray-50 py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-semibold text-purple-600">DISCOVER PLACES</p>
                <h2 className="mt-3 text-3xl font-bold md:text-4xl">Featured Businesses</h2>
                <p className="mt-3 text-gray-500">Explore services from local businesses.</p>
              </div>

              <button
                onClick={() => setSelectedCategory('All')}
                className="font-semibold text-purple-600 hover:text-purple-800"
              >
                View all businesses <ArrowRight className="ml-1 inline" size={17} />
              </button>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredBusinesses.length > 0 ? (
                filteredBusinesses.map((business) => (
                  <article key={business.id} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                    <div className={`flex h-48 items-center justify-center ${business.color}`}>
                      <span className="text-7xl">{business.emoji}</span>
                    </div>

                    <div className="p-6">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-xl font-bold">{business.name}</h3>
                          <p className="mt-1 text-sm text-purple-600">{business.category}</p>
                        </div>
                        <div className="flex items-center gap-1 rounded-lg bg-yellow-50 px-2 py-1 text-sm font-bold text-yellow-700">
                          <Star size={15} fill="currentColor" />
                          {business.rating}
                        </div>
                      </div>

                      <p className="mt-4 text-sm text-gray-500">{business.services}</p>

                      <div className="mt-5 flex flex-wrap gap-4 border-t border-gray-100 pt-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <MapPin size={16} />
                          {business.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={16} />
                          {business.time}
                        </span>
                      </div>

                      <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-purple-50 py-3 font-semibold text-purple-700 transition hover:bg-purple-600 hover:text-white">
                        View Details
                        <ArrowRight size={17} />
                      </button>
                    </div>
                  </article>
                ))
              ) : (
                <div className="col-span-full rounded-2xl bg-white p-10 text-center">
                  <Search className="mx-auto text-gray-400" size={35} />
                  <h3 className="mt-4 text-lg font-bold">No businesses found</h3>
                  <p className="mt-2 text-sm text-gray-500">Try another search or category.</p>
                  <button
                    onClick={() => {
                      setSearch('')
                      setSelectedCategory('All')
                    }}
                    className="mt-4 font-semibold text-purple-600"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="mx-auto max-w-7xl px-6 py-20 text-center">
          <div className="mx-auto max-w-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
              <CalendarCheck size={28} />
            </div>
            <h2 className="mt-6 text-3xl font-bold">Appointments made simple.</h2>
            <p className="mt-4 leading-7 text-gray-500">
              ServiceHub brings customers and local service providers together
              in one convenient platform. Discover, connect and manage your
              appointments with ease.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 md:flex-row">
          <div className="flex items-center gap-2">
            <CalendarCheck className="text-purple-400" size={25} />
            <span className="text-xl font-bold">
              Service<span className="text-purple-400">Hub</span>
            </span>
          </div>
          <p className="text-center text-sm text-gray-400">
            © 2026 ServiceHub. All rights reserved.
          </p>
          <p className="text-sm text-gray-400">Making bookings easier.</p>
        </div>
      </footer>

    </div>
  )
}

export default App
