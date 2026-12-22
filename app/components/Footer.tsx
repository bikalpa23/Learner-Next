import Link from "next/link";

const FooterLinks = [
  {
    title: "Company",
    links: [
      { name: "Home", href: "/" },
      { name: "About", href: "/about" },
    ],
  },
  {
    title: "Quick Links",
    links: [
      { name: "Home", href: "/" },
      { name: "Services", href: "/services" },
      { name: "Contact", href: "/contact" },
      { name: "About", href: "/about" },
    ],
  },
  {
    title: "Services",
    links: [
      { name: "Home", href: "/" },
      { name: "Services", href: "/services" },
      { name: "Contact", href: "/contact" },
      { name: "About", href: "/about" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {/* Brand Logo */}
        <div>
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white">
              M
            </div>

            <span className="font-quicksand text-2xl font-bold tracking-tight text-gray-900">
              MyBrand<span className="text-blue-600">.</span>
            </span>
          </Link>

          <p className="font-poppins mt-4 text-sm leading-6 text-gray-500">
            Building quality solutions to help your business grow.
          </p>
        </div>

        {/* Footer Links */}
        {FooterLinks.map((section) => (
          <div key={section.title}>
            <h3 className="mb-4 text-sm font-bold text-gray-900">
              {section.title}
            </h3>

            <ul className="space-y-3 text-sm text-gray-500">
              {section.links.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="font-quicksand font-bold transition-colors hover:text-blue-600"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
