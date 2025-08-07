export const metadata = {
    title: "About - Symlinks",
    description: "Learn more about Symlinks, a minimal URL shortener made by Emad Raza.",
  };  

export default function About() {
    return (
      <main className="max-w-3xl mx-auto bg-white p-8 mt-16 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-blue-600 mb-4">About Symlinks</h1>
        <p className="text-gray-700 text-lg leading-7">
          <strong>Symlinks</strong> is a simple, fast, and privacy-friendly URL shortener. No logins, no tracking—just clean and reliable link shortening. Whether you&apos;re sharing links on social media or simplifying long URLs, Symlinks helps you do it with ease.
        </p>
        <p className="mt-4 text-gray-700 text-lg leading-7">
          This project was created by <strong>Emad Raza</strong>, a passionate Web Developer, as part of a learning journey to build minimal, user-friendly apps using modern web tools like <strong>Next.js</strong>.
        </p>
        <p className="mt-4 text-gray-700 text-lg leading-7">
          The mission behind Symlinks is to keep things minimal, focused, and developer-friendly — just how the web should be.
        </p>
      </main>
    );
  }
  