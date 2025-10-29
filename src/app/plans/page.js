"use client";
import Image from "next/image";
import Link from "next/link";

export default function PlansPage() {
  const plans = [
    {
      id: 1,
      title: "Morning Safari",
      image: "/morning-safari.jpg",
      desc: "Start your day with the calmness of sunrise and witness wildlife in their natural rhythm.",
      price: "₹2,000 / person",
    },
    {
      id: 2,
      title: "Evening Safari",
      image: "/evening-safari.jpeg",
      desc: "Experience the golden hour and the magical sights of dusk in the forest.",
      price: "₹2,500 / person",
    },
    {
      id: 3,
      title: "Full-Day Adventure",
      image: "/full-day-safari.jpg",
      desc: "A full-day exploration including meals, guided treks, and stunning landscapes.",
      price: "₹4,000 / person",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-amber-50 dark:from-zinc-900 dark:to-black text-gray-900 dark:text-zinc-50">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-b border-gray-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
          <Link href="/" className="flex items-center gap-2 mb-2 sm:mb-0">
            <Image src="/icon.png" alt="Jeep Safari Logo" width={40} height={40} />
            <span className="text-lg sm:text-xl font-bold text-green-700 dark:text-green-400">
              Jeep Safari
            </span>
          </Link>
          <Link
            href="/"
            className="bg-green-600 hover:bg-green-700 text-white text-sm sm:text-base px-4 sm:px-5 py-2 rounded-full font-semibold transition"
          >
            Back to Home
          </Link>
        </div>
      </header>

      {/* Page Content */}
      <main className="max-w-6xl mx-auto pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6">
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-8 sm:mb-10">
          Choose Your Jeep Safari Plan
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="bg-white dark:bg-zinc-900 shadow-md hover:shadow-lg transition-shadow rounded-2xl overflow-hidden flex flex-col"
            >
              <div className="relative w-full h-52 sm:h-56 md:h-64">
                <Image
                  src={plan.image}
                  alt={plan.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5 sm:p-6 flex flex-col flex-grow text-center">
                <h3 className="text-xl sm:text-2xl font-semibold mb-2">
                  {plan.title}
                </h3>
                <p className="text-gray-600 dark:text-zinc-400 mb-4 flex-grow text-sm sm:text-base">
                  {plan.desc}
                </p>
                <p className="text-lg font-bold mb-6">{plan.price}</p>
                <Link
                  href={`https://wa.me/917902355627?text=Hi! I want to book the ${encodeURIComponent(
                    plan.title
                  )}.`}
                  className="bg-green-600 hover:bg-green-700 text-white px-5 sm:px-6 py-2 rounded-full transition text-sm sm:text-base inline-block"
                >
                  Book via WhatsApp
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
