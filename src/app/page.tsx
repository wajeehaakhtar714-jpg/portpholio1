import Skills from "../components/Skills";
import Footer from "../components/Footer";

export default function Page() {
  return (
    <div className="scroll-smooth bg-pink-50 min-h-screen">
      {/* Hero / Home Section */}
      <section
        id="home"
        className="flex flex-col sm:flex-row justify-between items-center px-6 sm:px-12 py-28 bg-pink-100 rounded-xl mx-4 shadow-[0_0_3px_#ff69b4]"
      >
        <div>
          <h1 className="text-6xl font-extrabold text-pink-900 mb-4 tracking-wide">
            𝓗𝓲, 𝓘’𝓶 <span className="text-pink-600 italic"> 𝓦𝓪𝓳𝓮𝓮𝓱𝓪</span>
          </h1>
          <p className="text-2xl text-pink-700 font-semibold">
            My Goal <span className="text-pink-600">→ Build Amazing Websites</span>
          </p>
        </div>
        <div className="w-56 h-56 rounded-xl overflow-hidden mt-8 sm:mt-0">
          <img
            src="/img.jpg"
            alt="img.jpg"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="px-6 sm:px-12 py-16 bg-white rounded-xl shadow-[0_0_3px_#ff69b4] mx-4"
      >
        <h2 className="text-3xl font-bold text-pink-900 mb-6">About Me</h2>
        <p className="text-gray-700 mb-8">
          Hi! I’m a passionate web developer creating elegant and responsive websites with pink & white theme 💖.
        </p>
        <div className="grid sm:grid-cols-3 gap-6">
          {/* About Pic 1 */}
          <div className="w-full h-64 rounded-xl overflow-hidden border-2 border-pink-600 shadow-md">
            <img src="/img6.jpg" alt="img6.jpg" className="w-full h-full object-cover" />
            <span className="mt-2 block text-center text-pink-700 text-sm font-semibold">Education</span>
          </div>

          {/* About Pic 2 */}
          <div className="w-full h-64 rounded-xl overflow-hidden border-2 border-pink-600 shadow-md">
            <img src="/img5.jpg" alt="img5.jpg" className="w-full h-full object-cover" />
            <span className="mt-2 block text-center text-pink-700 text-sm font-semibold">Abilities</span>
          </div>

          {/* About Pic 3 */}
          <div className="w-full h-64 rounded-xl overflow-hidden border-2 border-pink-600 shadow-md">
            <img src="/img4.jpg" alt="img4.jpg" className="w-full h-full object-cover" />
            <span className="mt-2 block text-center text-pink-700 text-sm font-semibold">Experience</span>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <Skills />

      {/* Projects Section */}
      <section
        id="projects"
        className="px-6 sm:px-12 py-16 bg-pink-100 rounded-xl shadow-[0_0_3px_#ff69b4] mx-4"
      >
        <h2 className="text-3xl font-bold text-pink-900 mb-6">Projects</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {/* Project 1 */}
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition flex flex-col items-center justify-center">
            <div className="w-40 h-40 rounded-xl overflow-hidden mb-4">
              <img src="/img1.jpg" alt="img1.jpg" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-xl font-semibold text-pink-700">Portfolio Website</h3>
          </div>

          {/* Project 2 */}
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition flex flex-col items-center justify-center">
            <div className="w-40 h-40 rounded-xl overflow-hidden mb-4">
              <img src="/img2.jpg" alt="img2.jpg" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-xl font-semibold text-pink-700">E-Commerce App</h3>
          </div>

          {/* Project 3 */}
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition flex flex-col items-center justify-center">
            <div className="w-40 h-40 rounded-xl overflow-hidden mb-4">
              <img src="/img3.jpg" alt="img3.jpg" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-xl font-semibold text-pink-700">Blog Platform</h3>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="px-6 sm:px-12 py-16 bg-pink-100 rounded-xl shadow-[0_0_3px_#ff69b4] mx-4"
      >
        <h2 className="text-3xl font-bold text-pink-900 mb-4">Contact</h2>
        <p className="text-gray-700 mb-8">
          Feel free to reach out! Email me or connect through social links.
        </p>
        <div className="flex justify-center space-x-6 text-pink-700 font-semibold">
          <span>Email-wajeehaakhtar714@gmail.com</span>
          <span>GitHub--acounthttps://github.com/wajeehaakhtar714-jpg</span>
          <span>https://vercel.com/wajeeha-akhtars-projects</span>
        </div>
      </section>

    
    </div>
  );
}
