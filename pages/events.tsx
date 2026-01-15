import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import Layout from '@/components/Layout'

const upcomingEvents = [
  {
    month: 'Feb',
    day: '00',
    title: 'UXLA 1',
    time: '6:00 - 7:00 PM PST',
    location: 'zoom.com',
    description:
      'Come learn about the basics of UX/UI design with the first event of our workshop series!',
    flyer: '/images/hack wordmark.png',
    flyerTitle: 'UXLA 03: Solution Ideation',
  },
  {
    month: 'Feb',
    day: '00',
    title: 'UXLA 1',
    time: '6:00 - 7:00 PM PST',
    location: 'zoom.com',
    description:
      'Come learn about the basics of UX/UI design with the first event of our workshop series!',
    flyer: '/images/hack wordmark-1.png',
    flyerTitle: 'UXLA 03: Solution Ideation',
  },
  {
    month: 'Feb',
    day: '00',
    title: 'UXLA 1',
    time: '6:00 - 7:00 PM PST',
    location: 'zoom.com',
    description:
      'Come learn about the basics of UX/UI design with the first event of our workshop series!',
    flyer: '/images/hack wordmark-2.png',
    flyerTitle: 'UXLA 03: Solution Ideation',
  },
]

const pastRecordings = [
  { title: 'UXLA 1', isLink: false },
  { title: 'UXLA 1', isLink: true },
  { title: 'UXLA 1', isLink: false },
  { title: 'UXLA 1', isLink: true },
]

export default function Events() {
  return (
    <>
      <Head>
        <title>Events | ACM Design</title>
        <meta name="description" content="ACM Design Events" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Layout activePage="events">
        {/* Hero Section */}
        <section className="px-6 py-12 max-w-6xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-800 mb-6">This Week</h1>
              <a
                href="#"
                className="inline-block bg-acm-orange text-white px-6 py-2 rounded-full hover:bg-acm-orange-light transition-colors"
              >
                Join the Event
              </a>
            </div>
            <div className="flex-1 flex justify-end">
              <div className="relative">
                <Image
                  src="/images/hero-devices.svg"
                  alt="Device mockups"
                  width={350}
                  height={280}
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="px-6 py-12 max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 underline decoration-2 underline-offset-4">
            Upcoming
          </h2>
          <div className="space-y-8">
            {upcomingEvents.map((event, index) => (
              <div
                key={index}
                className="flex items-start gap-8 pb-8 border-b border-gray-200 last:border-b-0"
              >
                {/* Date */}
                <div className="text-center w-20 flex-shrink-0">
                  <div className="text-gray-600 text-lg">{event.month}</div>
                  <div className="text-gray-800 text-3xl font-bold">{event.day}</div>
                </div>

                {/* Event Details */}
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-acm-orange mb-1">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-1">{event.time}</p>
                  <a href="#" className="text-acm-orange text-sm underline mb-2 block">
                    {event.location}
                  </a>
                  <p className="text-gray-600 text-sm">{event.description}</p>
                </div>

                {/* Event Flyer */}
                <div className="flex-shrink-0 w-48">
                  <div className="bg-gradient-to-br from-orange-100 to-orange-50 rounded-lg p-4 border border-orange-200">
                    <div className="text-xs text-gray-500 mb-2 flex items-center gap-1">
                      <span className="text-acm-orange">acm</span>
                      <span>design</span>
                    </div>
                    <div className="flex items-center justify-center h-16 mb-2">
                      <Image
                        src={event.flyer}
                        alt={event.flyerTitle}
                        width={120}
                        height={60}
                        className="object-contain"
                      />
                    </div>
                    <div className="text-center">
                      <span className="text-sm font-medium">UXLA 03: </span>
                      <span className="text-sm text-acm-orange">Solution Ideation</span>
                    </div>
                    <div className="text-xs text-gray-400 text-center mt-1">
                      Thursday, February 11th, 2021
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Past Recordings */}
        <section className="px-6 py-12 max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Past Recordings</h2>
          <div className="space-y-4">
            {pastRecordings.map((recording, index) => (
              <div
                key={index}
                className="py-3 border-b border-gray-200"
              >
                {recording.isLink ? (
                  <Link href="#" className="text-acm-orange hover:underline">
                    {recording.title}
                  </Link>
                ) : (
                  <span className="text-gray-800">{recording.title}</span>
                )}
              </div>
            ))}
          </div>
          <div className="text-right mt-4">
            <Link href="#" className="text-gray-600 hover:text-gray-800">
              See More
            </Link>
          </div>
        </section>
      </Layout>
    </>
  )
}
