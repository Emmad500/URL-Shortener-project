import Image from "next/image";
import localFont from "next/font/local";
import Link from "next/link";

const poppins = localFont({
  src: "./fonts/Poppins-ExtraBold.ttf",
  variable: "--font-poppins",
  weight: "100 900",
});

export const metadata = {
  title: "Home - SymLinks | Fast, Secure URL Shortener",
  description: "SymLinks is a minimal and secure URL shortener that lets you generate short links without unnecessary tracking or login requirements.",
};

export default function Home() {
  return (
    <main className="bg-blue-50 min-h-screen py-20 px-6">
      <section className="grid lg:grid-cols-2 gap-10 items-center max-w-7xl mx-auto">
        {/* Left Text Section */}
        <div className="text-center lg:text-left flex flex-col items-center lg:items-start gap-6">
          <h1 className={`text-4xl md:text-5xl font-extrabold text-blue-900 ${poppins.className}`}>
            The Best URL Shortener in the Market
          </h1>
          <p className="text-gray-700 max-w-md">
          We are the most straightforward URL Shortener in the world. Most of the url shortener will track you or ask you to give your login details for login. We understand your needs and hence we have created this URL Shortener.
          </p>
          <div className="flex gap-4 mt-4">
            <Link href="/shorten">
              <button className="bg-blue-600 hover:bg-blue-700 transition text-white font-semibold px-6 py-2 rounded-md shadow cursor-pointer">
                Try Now
              </button>
            </Link>
            <Link href="/github">
              <button className="bg-gray-100 hover:bg-gray-200 transition text-blue-700 font-semibold px-6 py-2 rounded-md shadow border border-blue-300 cursor-pointer">
                GitHub
              </button>
            </Link>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="relative h-64 lg:h-96 w-full">
          <Image
            className="object-contain mix-blend-darken"
            alt="vector"
            src="/vector.jpg"
            fill={true}
          />
        </div>
      </section>
    </main>
  );
}
