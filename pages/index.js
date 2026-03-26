export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white px-5 py-10">
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Title */}
        <div>
          <h1 className="text-3xl font-bold text-cyan-400">
            Ghost Rush — Neon Escape
          </h1>
          <p className="mt-3 text-gray-300">
            Ghost Rush is a fast-paced endless arcade game where your reflexes
            decide how long you survive. Control a glowing ghost through a neon
            corridor filled with obstacles that get faster over time.
          </p>
        </div>

        {/* Support */}
        <section className="bg-[#14141c] p-5 rounded-xl">
          <h2 className="text-xl font-semibold text-pink-400">Support</h2>
          <p className="mt-2 text-gray-300">If you need help, contact us:</p>
          <p className="mt-2">
            📧{" "}
            <a
              href="mailto:erosimcity@gmail.com"
              className="text-cyan-400 hover:underline"
            >
              erosimcity@gmail.com
            </a>
          </p>
        </section>

        {/* How to Play */}
        <section className="bg-[#14141c] p-5 rounded-xl">
          <h2 className="text-xl font-semibold text-pink-400">How to Play</h2>
          <ul className="mt-3 list-disc list-inside text-gray-300 space-y-1">
            <li>Hold to rise, release to fall</li>
            <li>Double-tap to teleport</li>
            <li>Avoid obstacles and survive as long as possible</li>
          </ul>
        </section>

        {/* FAQ */}
        <section className="bg-[#14141c] p-5 rounded-xl">
          <h2 className="text-xl font-semibold text-pink-400">FAQ</h2>

          <div className="mt-3 space-y-4 text-gray-300">
            <div>
              <p className="font-semibold">Game not working?</p>
              <p>Try restarting the app or reinstalling it.</p>
            </div>

            <div>
              <p className="font-semibold">How do I remove ads?</p>
              <p>You can remove ads through in-app purchase.</p>
            </div>

            <div>
              <p className="font-semibold">I didn’t receive my purchase</p>
              <p>Restart the app or use the restore purchases option.</p>
            </div>
          </div>
        </section>

        {/* Privacy Policy */}
        <section className="bg-[#14141c] p-5 rounded-xl">
          <h2 className="text-xl font-semibold text-pink-400">
            Privacy Policy
          </h2>
          <p className="mt-2 text-gray-300">
            Ghost Rush may collect limited data to improve user experience,
            support gameplay features, and serve ads. We do not sell personal
            information.
          </p>

          <p className="mt-2 text-gray-300">
            Third-party services such as advertising providers may collect
            anonymous usage data in accordance with their own privacy policies.
          </p>
        </section>
      </div>
    </main>
  )
}
