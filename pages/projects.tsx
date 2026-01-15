import Head from 'next/head'
import Image from 'next/image'
import Layout from '@/components/Layout'

const projects = [
  {
    title: 'Westwood CSS/ Styleguide 3.2',
    image: '/images/a-1.png',
  },
  {
    title: 'ACM Design Portal Site',
    image: '/images/Frame 585.png',
  },
  {
    title: 'Branding 3.3',
    image: '/images/a-3.png',
  },
  {
    title: 'ACM Impact Blog Series',
    image: '/images/a.png',
  },
  {
    title: 'Westwood Sans',
    image: '/images/Frame 233.png',
  },
]

const designWork = [
  {
    title: 'Tech Gala',
    image: '/images/design_motif_applied.png',
  },
  {
    title: 'Tackling',
    image: '/images/design_motif_base.png',
  },
]

export default function Projects() {
  return (
    <>
      <Head>
        <title>Projects | ACM Design</title>
        <meta name="description" content="ACM Design Projects" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Layout activePage="projects">
        {/* Hero Section */}
        <section className="px-6 py-12 max-w-6xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-800 mb-2">Featured</h1>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">ACM Styleguide</h2>
              <a
                href="#"
                className="inline-block bg-acm-orange text-white px-6 py-2 rounded-full hover:bg-acm-orange-light transition-colors"
              >
                Check it out
              </a>
            </div>
            <div className="flex-1 flex justify-end">
              <div className="relative">
                <Image
                  src="/images/hero-laptop.svg"
                  alt="ACM Styleguide Preview"
                  width={400}
                  height={300}
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="px-6 py-12 max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-8">
            Check out our other projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {projects.slice(0, 3).map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="aspect-video bg-gray-50 flex items-center justify-center p-4">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={200}
                    height={150}
                    className="object-contain max-h-32"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="text-sm font-medium text-gray-700">
                    {project.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
            {projects.slice(3, 5).map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="aspect-video bg-gray-50 flex items-center justify-center p-4">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={200}
                    height={150}
                    className="object-contain max-h-32"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="text-sm font-medium text-gray-700">
                    {project.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Graphic Design Section */}
        <section className="px-6 py-12 max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-8">
            We also do graphic design work
          </h2>
          <div className="relative">
            <div className="flex gap-6 overflow-x-auto pb-4">
              {designWork.map((work, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-80 rounded-xl overflow-hidden shadow-sm border border-gray-100"
                >
                  <Image
                    src={work.image}
                    alt={work.title}
                    width={320}
                    height={240}
                    className="object-cover w-full h-48"
                  />
                </div>
              ))}
            </div>
            <button className="absolute left-0 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-50">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>
        </section>
      </Layout>
    </>
  )
}
