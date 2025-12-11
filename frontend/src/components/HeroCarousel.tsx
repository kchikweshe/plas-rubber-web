import React from 'react'
export default function HeroCarousel() {
  return (
    <section className="relative rounded-lg overflow-hidden shadow-lg mb-8">
      <div className="bg-white p-16 rounded-lg" style={{ minHeight: '400px' }}>
        <div className="max-w-4xl">
          <h1 className="text-5xl font-bold text-primary leading-tight">
            PlasRubber — universal plastics and rubbers
          </h1>
          <p className="mt-4 text-xl text-secondary">
            PVC pipe, rubber sheeting, conveyor belting — industrial grade materials.
          </p>
          <div className="mt-8">
            <button className="px-8 py-4 rounded-md bg-primary text-white font-semibold hover:bg-hover transition-colors duration-200 text-lg">
              Shop materials
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
