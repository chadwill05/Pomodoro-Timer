import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-orange-600 flex items-center justify-center p-4">
      <main className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-6xl md:text-8xl font-bold text-yellow-300 mb-4 retro-text pixel-text animate-pulse">
            POMODORO
          </h1>
          <p className="text-2xl text-white retro-text">Choose Your Timer Theme</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Astronaut Timer */}
          <Link href="/astronaut" className="group">
            <div className="bg-gradient-to-b from-indigo-900 to-purple-900 border-4 border-cyan-400 rounded-lg p-8 hover:scale-105 transition-transform cursor-pointer shadow-2xl hover:shadow-cyan-400/50">
              <div className="text-center">
                <div className="text-6xl mb-4">🚀</div>
                <h2 className="text-3xl font-bold text-cyan-300 mb-2 retro-text">ASTRONAUT</h2>
                <p className="text-cyan-100 retro-text">Blast off into productivity!</p>
              </div>
            </div>
          </Link>

          {/* Runner Timer */}
          <Link href="/runner" className="group">
            <div className="bg-gradient-to-b from-green-900 to-emerald-900 border-4 border-lime-400 rounded-lg p-8 hover:scale-105 transition-transform cursor-pointer shadow-2xl hover:shadow-lime-400/50">
              <div className="text-center">
                <div className="text-6xl mb-4">🏃</div>
                <h2 className="text-3xl font-bold text-lime-300 mb-2 retro-text">RUNNER</h2>
                <p className="text-lime-100 retro-text">Sprint through your tasks!</p>
              </div>
            </div>
          </Link>

          {/* Physics Timer */}
          <Link href="/physics" className="group">
            <div className="bg-gradient-to-b from-blue-900 to-indigo-900 border-4 border-yellow-400 rounded-lg p-8 hover:scale-105 transition-transform cursor-pointer shadow-2xl hover:shadow-yellow-400/50">
              <div className="text-center">
                <div className="text-6xl mb-4">⚛️</div>
                <h2 className="text-3xl font-bold text-yellow-300 mb-2 retro-text">PHYSICS</h2>
                <p className="text-yellow-100 retro-text">Power up your focus!</p>
              </div>
            </div>
          </Link>
        </div>

        <div className="mt-12 text-center">
          <p className="text-white text-sm retro-text opacity-75">
            ⏱️ 25 min work • 5 min break • 20 min long break
          </p>
        </div>
      </main>
    </div>
  );
}
