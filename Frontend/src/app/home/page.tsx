"use client";

import Image from "next/image";
import Link from "next/link";
import logo from "../../../public/logo.png";
import { HiOutlineLocationMarker, HiOutlineUserGroup } from "react-icons/hi";
import { FaPlaneDeparture } from "react-icons/fa";
import { MdOutlineSavings } from "react-icons/md";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 text-gray-900">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8">
        <nav className="flex justify-between">
                <Image
              src={logo}
              alt="Hoply logo"
              width={70}
              height={70}
              className="h-auto w-auto object-contain"
              priority
            />


          <div className="flex items-center gap-3">
            <Link
              href="/auth/login"
              className="rounded-lg px-5 py-2 font-medium text-indigo-700 transition hover:bg-indigo-50"
            >
              Login
            </Link>
            <Link
              href="/auth/signup"
              className="rounded-lg bg-indigo-600 px-5 py-2 font-medium text-white transition hover:bg-indigo-700"
            >
              Sign Up
            </Link>
          </div>
        </nav>

        <div className="grid flex-1 items-center gap-12 py-12 md:grid-cols-2">
          <div>
            <p className="mb-4 inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-700">
              Group travel made simple
            </p>

            <h1 className="text-5xl font-extrabold leading-tight md:text-6xl">
              Plan trips together,
              <span className="block text-indigo-600">without the chaos</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
              Hoply helps friends and groups organize destinations, budgets,
              dates, and plans in one place so everyone stays on the same page.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/auth/signup"
                className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
              >
                Get Started
              </Link>
              <Link
                href="/auth/login"
                className="rounded-xl border border-indigo-200 bg-white px-6 py-3 font-semibold text-indigo-700 transition hover:bg-indigo-50"
              >
                Sign In
              </Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-5 shadow-md">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                  <HiOutlineUserGroup size={22} />
                </div>
                <h3 className="font-semibold">Plan with friends</h3>
                <p className="mt-2 text-sm text-gray-600">
                  Keep everyone involved and organized in one shared space.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-5 shadow-md">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-sky-100 text-sky-600">
                  <MdOutlineSavings size={22} />
                </div>
                <h3 className="font-semibold">Track budgets</h3>
                <p className="mt-2 text-sm text-gray-600">
                  Compare costs and make smarter decisions together.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl bg-white p-6 shadow-2xl">
              <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 p-6 text-white">
                <p className="text-sm opacity-90">Upcoming Group Trip</p>
                <h2 className="mt-2 text-3xl font-bold">Bali Escape</h2>
                <p className="mt-2 text-sm opacity-90">
                  6 friends • 7 days • Budget-friendly
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-blue-50 p-4">
                  <div className="mb-2 text-indigo-600">
                    <HiOutlineLocationMarker size={22} />
                  </div>
                  <h3 className="font-semibold">Destination voting</h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Pick the place everyone agrees on.
                  </p>
                </div>

                <div className="rounded-2xl bg-purple-50 p-4">
                  <div className="mb-2 text-purple-600">
                    <FaPlaneDeparture size={20} />
                  </div>
                  <h3 className="font-semibold">Itinerary planning</h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Build the schedule before the trip starts.
                  </p>
                </div>

                <div className="rounded-2xl bg-emerald-50 p-4 sm:col-span-2">
                  <h3 className="font-semibold">Why Hoply?</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    Instead of messy group chats and scattered notes, Hoply gives
                    your group one simple place to plan where to go, when to go,
                    and how much to spend.
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white p-4 shadow-lg md:block">
              <p className="text-sm text-gray-500">Saved this trip</p>
              <p className="text-2xl font-bold text-indigo-600">$420</p>
            </div>

            <div className="absolute -right-6 top-10 hidden rounded-2xl bg-white p-4 shadow-lg md:block">
              <p className="text-sm text-gray-500">Group Members</p>
              <p className="text-2xl font-bold text-indigo-600">6</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}