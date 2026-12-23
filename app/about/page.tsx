import Link from "next/link";

export default function About() {
  return (
    <main>
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <span className="font-semibold uppercase tracking-widest text-blue-600">
          About Us
        </span>

        <h1 className="mt-4 max-w-2xl text-4xl font-bold text-gray-900 md:text-5xl">
          We Build Digital Experiences That Matter.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
          We help businesses grow through creative design, modern technology,
          and innovative digital solutions.
        </p>

        <Link
          href="/contact"
          className="mt-8 inline-block rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Contact Us
        </Link>
      </section>

      {/* Mission and Vision */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto grid gap-10 px-6 md:grid-cols-2">
          <div className="rounded-xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
            <p className="mt-4 leading-7 text-gray-600">
              Our mission is to deliver quality digital solutions that solve
              real-world problems.
            </p>
          </div>

          <div className="rounded-xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900">Our Vision</h2>
            <p className="mt-4 leading-7 text-gray-600">
              Our vision is to become a trusted partner for businesses looking
              to succeed in the digital world.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
