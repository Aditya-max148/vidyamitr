"use client"
import React, { useState } from 'react'
import Loder from '../create-course/_components/Loder';
import { useRouter } from 'next/navigation';

function Hero() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleClick = () => {
    setLoading(true); // show loader
    setTimeout(() => {
      router.push("/dashboard"); // navigate after short delay
    }, 1000); // optional delay so loader is visible
  };

  return (
    <section className="bg-white lg:grid lg:h-screen lg:place-content-center dark:bg-gray-900">
      <div className="mx-auto w-screen max-w-screen-xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-prose text-center">
          <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl dark:text-white">
            Learn smarter with AI-powered courses
            <strong className="text-indigo-600"> Improve </strong>
            Learning 
          </h1>

          <p className="mt-4 text-base text-pretty text-gray-700 sm:text-lg/relaxed dark:text-gray-200">
            Transform the way you learn—AI-generated courses designed to match your pace and goals.
          </p>

          <div className="mt-4 flex justify-center gap-4 sm:mt-6">
            <button
              onClick={handleClick}
              disabled={loading}
              className="inline-block rounded border border-indigo-600 bg-indigo-600 px-5 py-3 font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:opacity-50 cursor-pointer"
            >
              {loading ? "Loading..." : "Begin Your Journey"}
            </button>
            <Loder loading={loading} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero;
