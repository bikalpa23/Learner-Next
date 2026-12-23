import Link from "next/link";

const services = [
  {
    id: 1,
    icon: "💻",
    title: "Web Development",
    description:
      "We build responsive and high-performance websites tailored to your business needs.",
  },
  {
    id: 2,
    icon: "📱",
    title: "Mobile App Development",
    description:
      "Our team creates user-friendly mobile applications for both iOS and Android platforms.",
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
                  href={`/services/${service.id} `}
                  className="font-quicksand font-semibold text-blue-600 transition duration-300 hover:text-blue-500"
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
