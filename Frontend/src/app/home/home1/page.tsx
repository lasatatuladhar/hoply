"use client";

import Image from "next/image";
import Link from "next/link";
import logo from "../../../../public/logo.png";
import {
  HiOutlineLocationMarker,
  HiOutlineUserGroup,
  HiOutlineCalendar,
  HiOutlineChatAlt2,
} from "react-icons/hi";
import { FaPlaneDeparture } from "react-icons/fa";
import { MdOutlineSavings } from "react-icons/md";

const features = [
  {
    title: "Plan with friends",
    description:
      "Keep all trip ideas, members, and decisions together in one simple place.",
    icon: <HiOutlineUserGroup size={24} />,
    bg: "bg-blue-100",
    color: "text-blue-700",
  },
  {
    title: "Track budgets",
    description:
      "Compare costs, estimate expenses, and avoid money confusion in the group.",
    icon: <MdOutlineSavings size={24} />,
    bg: "bg-sky-100",
    color: "text-sky-700",
  },
  {
    title: "Choose destinations",
    description:
      "Vote on where to go and make it easier to agree on the best destination.",
    icon: <HiOutlineLocationMarker size={24} />,
    bg: "bg-cyan-100",
    color: "text-cyan-700",
  },
  {
    title: "Build itineraries",
    description:
      "Organize activities, dates, and plans before the trip even begins.",
    icon: <FaPlaneDeparture size={22} />,
    bg: "bg-indigo-100",
    color: "text-indigo-700",
  },
];

const steps = [
  {
    title: "Create your trip",
    description:
      "Start a group trip and add the basic details like dates and destination ideas.",
    icon: <HiOutlineCalendar size={24} />,
  },
  {
    title: "Invite your group",
    description:
      "Bring friends into the plan so everyone can vote, discuss, and stay updated.",
    icon: <HiOutlineUserGroup size={24} />,
  },
  {
    title: "Decide together",
    description:
      "Pick destinations, manage costs, and make group decisions with less confusion.",
    icon: <HiOutlineChatAlt2 size={24} />,
  },
];

const testimonials = [
  {
    name: "Nina",
    text: "Hoply made planning our girls’ trip so much easier. Everything felt organized for once.",
  },
  {
    name: "Aarav",
    text: "Instead of using five different apps, we had one place for budget, plans, and updates.",
  },
  {
    name: "Sofia",
    text: "The group trip process felt smooth and simple. We actually agreed faster than usual.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-sky-900 text-white">
      <section className="mx-auto max-w-7xl px-6 py-6">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src={logo}
              alt="Hoply logo"
              width={64}
              height={64}
              className="h-auto w-auto object-contain"
              priority
            />
            <span className="text-2xl font-bold text-sky-300">Hoply</span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/auth/login"
              className="rounded-lg px-4 py-2 font-medium text-blue-100 transition hover:bg-white/10"
            >
              Login
            </Link>
            <Link
              href="/auth/signup"
              className="rounded-lg bg-sky-500 px-5 py-2 font-medium text-white transition hover:bg-sky-600"
            >
              Sign Up
            </Link>
          </div>
        </nav>
      </section>

      <section className="mx-auto grid min-h-[80vh] max-w-7xl items-center gap-12 px-6 py-10 md:grid-cols-2">
        <div>
          <p className="mb-4 inline-block rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-sm font-medium text-sky-300">
            Group travel made simple
          </p>

          <h1 className="text-5xl font-extrabold leading-tight md:text-6xl">
            Plan trips together,
            <span className="block text-sky-400">without the chaos</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100/80">
            Hoply helps friends and groups organize destinations, budgets,
            dates, and trip plans in one place so everyone stays aligned.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/auth/signup"
              className="rounded-xl bg-sky-500 px-6 py-3 font-semibold text-white transition hover:bg-sky-600"
            >
              Start Planning
            </Link>
            <Link
              href="/auth/login"
              className="rounded-xl border border-white/20 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Sign In
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-blue-100/70">
            <span>Easy to use</span>
            <span>Budget-friendly planning</span>
            <span>Made for groups</span>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-md">
            <div className="rounded-2xl bg-gradient-to-br from-blue-500 to-sky-500 p-6 text-white">
              <p className="text-sm opacity-90">Upcoming Group Trip</p>
              <h2 className="mt-2 text-3xl font-bold">Bali Escape</h2>
              <p className="mt-2 text-sm opacity-90">
                6 friends • 7 days • Budget-friendly
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                <div className="mb-2 text-sky-300">
                  <HiOutlineLocationMarker size={22} />
                </div>
                <h3 className="font-semibold">Destination voting</h3>
                <p className="mt-1 text-sm text-blue-100/75">
                  Choose a place everyone actually wants.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                <div className="mb-2 text-cyan-300">
                  <FaPlaneDeparture size={20} />
                </div>
                <h3 className="font-semibold">Itinerary planning</h3>
                <p className="mt-1 text-sm text-blue-100/75">
                  Build the schedule before the trip starts.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 sm:col-span-2">
                <h3 className="font-semibold">Why Hoply?</h3>
                <p className="mt-2 text-sm leading-6 text-blue-100/75">
                  Instead of messy chats, notes, and separate spreadsheets,
                  Hoply gives your group one clean place to plan everything.
                </p>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-4 hidden rounded-2xl border border-white/10 bg-white/10 p-4 shadow-lg backdrop-blur-md md:block">
            <p className="text-sm text-blue-100/70">Saved this trip</p>
            <p className="text-2xl font-bold text-sky-300">$420</p>
          </div>

          <div className="absolute -right-4 top-8 hidden rounded-2xl border border-white/10 bg-white/10 p-4 shadow-lg backdrop-blur-md md:block">
            <p className="text-sm text-blue-100/70">Group Members</p>
            <p className="text-2xl font-bold text-sky-300">6</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <p className="font-medium text-sky-300">Features</p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            Everything your group needs
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-blue-100/75">
            Hoply helps your group move from scattered planning to one smooth trip workflow.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-white/10 bg-white/10 p-6 shadow-md backdrop-blur-md transition hover:-translate-y-1 hover:bg-white/15 hover:shadow-lg"
            >
              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full ${feature.bg} ${feature.color}`}
              >
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-blue-100/75">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-blue-950/40 py-20 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <p className="font-medium text-sky-300">How it works</p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">
              Plan in 3 simple steps
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-md"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-sky-500 text-white">
                  {step.icon}
                </div>
                <p className="text-sm font-semibold text-sky-300">
                  Step {index + 1}
                </p>
                <h3 className="mt-2 text-xl font-bold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-blue-100/75">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <p className="font-medium text-sky-300">Loved by users</p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            What people say about Hoply
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl border border-white/10 bg-white/10 p-6 shadow-md backdrop-blur-md"
            >
              <p className="text-blue-100/80">“{item.text}”</p>
              <p className="mt-4 font-semibold text-sky-300">{item.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-blue-600 to-sky-500 px-8 py-14 text-center text-white shadow-2xl">
          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to plan your next trip?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-blue-100">
            Stop juggling messages and spreadsheets. Start planning smarter with Hoply.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/auth/signup"
              className="rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
            >
              Create an Account
            </Link>
            <Link
              href="/auth/login"
              className="rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-slate-950/40">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-blue-100/70 md:flex-row">
          <div className="flex items-center gap-2">
            <Image
              src={logo}
              alt="Hoply logo"
              width={34}
              height={34}
              className="h-auto w-auto"
            />
            <span className="font-semibold text-sky-300">Hoply</span>
          </div>

          <p>© 2026 Hoply. All rights reserved.</p>

          <div className="flex gap-4">
            <Link href="/auth/login" className="hover:text-sky-300">
              Login
            </Link>
            <Link href="/auth/signup" className="hover:text-sky-300">
              Sign Up
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}