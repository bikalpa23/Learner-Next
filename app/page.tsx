import Link from "next/dist/client/link";
import Image from "next/image";

export default function Home() {
  return (
    <section className="container flex flex-col md:flex-row items-center justify-between gap-10 px-6 md:px-16 py-16">
      {/* Left Container */}
      <div className="w-full md:w-1/2 space-y-6">
        <h1 className="font-quicksand text-4xl md:text-5xl font-bold text-gray-900 max-w-lg">
          Your Main Heading Goes Here
        </h1>

        <p className="font-poppins text-lg text-gray-600 leading-relaxed max-w-lg">
          Add your description here. Explain your product, service, or website
          in a few sentences.
        </p>

        <Link
          href="/get-started"
          className="font-quicksand bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-lg transition duration-300 inline-block"
        >
          Get Started
        </Link>
      </div>

      {/* Right Container */}
      <div className="w-full md:w-1/2">
        <Image
          src="/images/banner.jpg"
          alt="Hero image"
          width={600}
          height={450}
          className="w-full h-auto object-cover rounded-xl"
          loading="eager"
        />
      </div>
    </section>
  );
}
