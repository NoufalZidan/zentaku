import Image from "next/image"
import Link from "next/link"

const HomePage = () => {
  return (
    <section className="relative overflow-hidden px-8 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* LEFT CONTENT */}
        <div>
          <p className="mb-4 text-sm font-semibold tracking-[0.25em] text-violet-400">
            ✦ WELCOME TO ZENTAKU
          </p>

          <h1 className="text-5xl font-extrabold leading-tight lg:text-7xl">
            Temukan Anime
            <br />
            <span className="bg-gradient-to-r from-violet-400 to-pink-500 bg-clip-text text-transparent">
              Kesukaanmu
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-slate-400">
            Zentaku adalah platform yang menyediakan fitur untuk mencari anime,
            manga, dan movies kesukaan kalian!
          </p>

          <div className="mt-10 flex gap-4">
            <Link href="/anime">
              <button className="btn-primary">
                Jelajahi Anime →
              </button>
            </Link>

            <Link href="/trending">
              <button className="rounded-2xl border border-slate-700 bg-slate-900/40 px-6 py-3 text-slate-200 transition hover:border-violet-500 hover:text-white">
                Lihat Trending ↗
              </button>
            </Link>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="relative hidden h-[600px] lg:block">

          {/* Glow Background */}
          <div className="absolute right-20 top-20 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />

          {/* Poster 1 */}
          <div className="absolute left-10 top-10 z-10 rotate-[-8deg] transition duration-300 hover:-translate-y-3 hover:rotate-[-10deg]">
            <div className="overflow-hidden rounded-[32px] border border-violet-500/40 bg-slate-900 shadow-[0_0_40px_rgba(139,92,246,0.35)]">
              <Image
                src="/Solo-Leveling.jpeg"
                width={320}
                height={500}
                alt="Solo Leveling"
                className="object-cover"
              />
            </div>
          </div>

          {/* Poster 2 */}
          <div className="absolute bottom-0 right-0 z-20 rotate-[10deg] transition duration-300 hover:-translate-y-3 hover:rotate-[6deg]">
            <div className="overflow-hidden rounded-[32px] border border-pink-500/40 bg-slate-900 shadow-[0_0_40px_rgba(236,72,153,0.35)]">
              <Image
                src="/Attack-On-Titan.jpeg"
                width={320}
                height={500}
                alt="Attack On Titan"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HomePage