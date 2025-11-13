export default function Footer() {
  return (
    <footer className="bg-pink-800 text-white text-center py-8 mt-16">
      <p className="font-semibold mb-4">Connect with me:</p>
      <div className="flex justify-center space-x-6 mb-4">
        <a
          href="mailto:youremail@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-pink-300 transition"
        >
          Email
        </a>
        <a
          href="https://github.com/wajeehaakhtar714-jpg"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-pink-300 transition"
        >
          GitHub
        </a>
        <a
          href="https://vercel.com/wajeeha-akhtars-projects"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-pink-300 transition"
        >
          Vercel
        </a>
      </div>
      <p className="text-sm text-pink-200">
        © {new Date().getFullYear()} My Portfolio — Built with 💖 Next.js
      </p>
    </footer>
  );
}
