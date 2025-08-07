export const metadata = {
  title: "Contact - Symlinks",
  description: "Contact Emad Raza, the creator of Symlinks, for questions or feedback.",
};

import Link from "next/link";

export default function Contact() {
  return (
    <main className="max-w-3xl mx-auto bg-white p-8 mt-16 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">Contact</h1>
      <p className="text-gray-700 text-lg mb-4">
        Have questions, suggestions, or just want to connect? Feel free to reach out via email.
      </p>

      <div className="mb-6">
        <p className="text-gray-700">
          📧 Email:{" "}
          <a
            href="mailto:emmadtechinfo@gmail.com"
            className="text-blue-500 underline"
          >
            emmadtechinfo@gmail.com
          </a>
        </p>
      </div>

      {/* Optional: Simple dummy form — remove if you don’t want */}
      <div className="bg-blue-50 p-4 rounded-md">
        <p className="mb-2 font-semibold text-gray-700">Send a message (optional form)</p>
        <form className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Your Name"
            className="p-2 rounded-md border border-gray-300"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-2 rounded-md border border-gray-300"
          />
          <textarea
            placeholder="Your Message"
            rows="4"
            className="p-2 rounded-md border border-gray-300"
          ></textarea>
          <button
            type="submit"
            className="bg-blue-500 text-white py-2 rounded-md font-semibold"
            disabled
          >
            Send (Disabled for Demo)
          </button>
        </form>
      </div>
    </main>
  );
}
