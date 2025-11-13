export default function AboutPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4 text-pinkDark">About Me</h1>
      <p className="mb-8 text-gray-700">
        I am a passionate web developer specializing in creating elegant, fast, and responsive websites with a pink & white touch.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <img src="https://source.unsplash.com/random/400x300?workspace" alt="About" className="rounded-xl shadow" />
        <img src="https://source.unsplash.com/random/400x300?developer" alt="About" className="rounded-xl shadow" />
        <img src="https://source.unsplash.com/random/400x300?team" alt="About" className="rounded-xl shadow" />
      </div>
    </div>
  );
}
