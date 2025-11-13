export default function ContactPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4 text-pinkDark">Contact Me</h1>
      <p className="mb-8 text-gray-700">
        You can reach me through email or connect with me via my social links below.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <img src="https://source.unsplash.com/random/400x300?email" alt="Contact" className="rounded-xl shadow" />
        <img src="https://source.unsplash.com/random/400x300?network" alt="Contact" className="rounded-xl shadow" />
        <img src="https://source.unsplash.com/random/400x300?chat" alt="Contact" className="rounded-xl shadow" />
      </div>
    </div>
  );
}
