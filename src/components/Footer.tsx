
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[#1B5E35] text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="text-3xl">🌱</span>
              <span className="text-2xl font-extrabold">
                Farm<span className="text-[#F5C842]">ora</span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/75">
              Connecting farmers directly with customers. Discover fresh
              agricultural products and support local farmers with Farmora.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-[#F5C842]">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li>
                <Link href="/" className="transition hover:text-[#F5C842]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/batches" className="transition hover:text-[#F5C842]">
                  Explore Batches
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-[#F5C842]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-[#F5C842]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-bold text-[#F5C842]">
              Categories
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li>Fruits</li>
              <li>Vegetables</li>
              <li>Rice & Grains</li>
              <li>Fish</li>
              <li>Honey & Dairy</li>
              <li>Spices</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold text-[#F5C842]">
              Contact Us
            </h3>

            <ul className="mt-5 space-y-4 text-sm text-white/75">
              <li>📍 Bangladesh</li>
              <li>✉️ support@farmora.com</li>
              <li>🌐 www.farmora.com</li>
            </ul>

            <div className="mt-6">
              <h4 className="text-sm font-bold text-white">
                Grow Together, Stay Fresh 🌱
              </h4>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-white/20 pt-6 text-center">
          <p className="text-sm text-white/65">
© 2026 Farmora. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
