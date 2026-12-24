import Link from "next/link";
import Image from "next/image";

const services = [
  {
    id: 1,
    icon: "💻",
    title: "Web Development",
    description:
      "We build responsive and high-performance websites tailored to your business needs.",
    linkHoverColor: "group-hover:text-red-600",
  },
  {
    id: 2,
    icon: "📱",
    title: "Mobile App Development",
    description:
      "Our team creates user-friendly mobile applications for both iOS and Android platforms.",
    linkHoverColor: "group-hover:text-green-500",
  },
  {
    id: 3,
    icon: "☁️",
    title: "Cloud Solutions",
    description:
      "We provide scalable cloud solutions to enhance your business operations and efficiency.",
  },
  {
    id: 4,
    icon: "🔒",
    title: "Cybersecurity",
    description:
      "Protect your digital assets with our comprehensive cybersecurity services.",
  },
  {
    id: 5,
    icon: "🎨",
    title: "UI/UX Design",
    description:
      "Our design team crafts intuitive and visually appealing user interfaces for your applications.",
  },
  {
    id: 6,
    icon: "📊",
    title: "Data Analytics",
    description:
      "Leverage data-driven insights to make informed business decisions and strategies.",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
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

      {/* Services Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-6 md:px-16">
          {/* Section Heading */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="font-quicksand text-blue-600 font-semibold uppercase tracking-widest">
              Our Services
            </span>
            <h2 className="font-quicksand text-3xl md:text-4xl font-bold text-gray-900 mt-4">
              Services We Provide
            </h2>
            <p className="font-poppins text-gray-600 mt-4 leading-relaxed">
              We provide innovative and reliable solutions to help your business
              grow and achieve its goals.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="group bg-white border border-gray-200 rounded-xl p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl cursor-pointer"
              >
                <div className="text-4xl mb-6">{service.icon}</div>

                <h3 className="font-quicksand text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>

                <p className="font-poppins text-gray-600 leading-7 mb-5">
                  {service.description}
                </p>

                <Link
                  href="/services"
                  className={`font-quicksand font-semibold text-blue-600 transition duration-300 ${service.linkHoverColor || "hover:text-blue-800"}`}
                >
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
