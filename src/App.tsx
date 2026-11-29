import { useState } from 'react';
import {
  ALT_PROFILE_HIGHLIGHTS,
  ALT_TECH_STACK,
  ASSETS,
  BUILD_AREAS,
  CREATIVE_POINTS,
  EXPLORATION_FOCUS,
  FEATURED_PROJECTS,
  SOCIAL_LINKS,
  TOOLKIT_GROUPS,
} from './data/profileData';
import { TypingBanner } from './components/TypingBanner';
import { ContributionSnake } from './components/ContributionSnake';

type ProfileTab = 'readme' | 'readme-now';

export function App() {
  const [activeTab, setActiveTab] = useState<ProfileTab>('readme');
  const [statsAvailable, setStatsAvailable] = useState({
    stats: true,
    langs: true,
    streak: true,
  });

  return (
    <div className="min-h-screen bg-[#0d122b] text-[#DED2D6]">
      <header className="sticky top-0 z-20 border-b border-[#367DA7]/25 bg-[#0d122b]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#42D1E5]" />
            <span className="font-mono-space text-sm font-bold tracking-wider text-white">
              Mikhayl-05 / Mikhayl-05
            </span>
          </div>

          <nav className="flex items-center gap-1 rounded-lg border border-[#367DA7]/30 bg-[#191F4C]/80 p-1">
            <button
              type="button"
              onClick={() => setActiveTab('readme')}
              className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                activeTab === 'readme'
                  ? 'bg-[#367DA7] text-white'
                  : 'text-[#DED2D6]/75 hover:text-white'
              }`}
            >
              README.md
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('readme-now')}
              className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                activeTab === 'readme-now'
                  ? 'bg-[#367DA7] text-white'
                  : 'text-[#DED2D6]/75 hover:text-white'
              }`}
            >
              READMEnow.md
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        {activeTab === 'readme' ? (
          <div className="space-y-12">
            {/* Hero Section */}
            <section className="space-y-5 text-center">
              <div className="overflow-hidden rounded-2xl border border-[#367DA7]/35 shadow-2xl shadow-[#191F4C]/70">
                <img
                  src={ASSETS.heroBanner}
                  alt="Mikhayl — Creative Developer and Digital Creator"
                  className="block w-full"
                />
              </div>

              <TypingBanner />

              <div className="flex flex-wrap items-center justify-center gap-3">
                {SOCIAL_LINKS.slice(0, 3).map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      backgroundColor: link.bg,
                      color: link.textColor,
                      borderColor: link.border ?? 'transparent',
                    }}
                    className="rounded-md border px-4 py-2 text-xs font-bold tracking-wider uppercase transition hover:-translate-y-0.5 hover:brightness-110"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </section>

            {/* Tentang Mikhayl */}
            <section className="rounded-2xl border border-[#367DA7]/30 bg-[#191F4C]/45 p-6 sm:p-8">
              <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-white sm:text-2xl">
                <span className="text-[#42D1E5]">✦</span> Tentang Mikhayl
              </h2>

              <div className="grid items-center gap-8 md:grid-cols-[1fr_240px]">
                <div className="space-y-4 text-sm leading-relaxed text-[#DED2D6] sm:text-base">
                  <p>
                    Halo! Aku <strong className="text-white">Mikhayl</strong> — seorang
                    pelajar, <em>creative developer</em>, dan <em>digital creator</em>. Aku
                    suka mengulik teknologi, mencoba ide baru, lalu mengubahnya menjadi sesuatu
                    yang bisa digunakan atau dinikmati orang lain.
                  </p>
                  <p>
                    Aku tertarik pada persimpangan{' '}
                    <strong className="text-white">
                      software, AI, dan kreativitas visual
                    </strong>
                    . Bentuknya bisa berupa aplikasi web interaktif, eksperimen pemrosesan
                    gambar dan video, atau game dengan dunia serta mekaniknya sendiri.
                  </p>
                  <p>
                    Di luar coding, aku menikmati{' '}
                    <strong className="text-white">
                      desain grafis, fotografi, videografi, video editing, dan produksi media
                    </strong>
                    . Linux, game eksplorasi, cerita fantasi, serta musik juga sering menarik
                    rasa ingin tahuku.
                  </p>
                  <p className="text-xs italic text-[#DED2D6]/75 sm:text-sm">
                    Visual companion di samping adalah ilustrasi karakter anime original yang
                    dibuat khusus untuk tampilan profil ini.
                  </p>
                </div>

                <div className="mx-auto w-56 sm:w-60">
                  <img
                    src={ASSETS.animeMascot}
                    alt="Original anime-style digital creator mascot"
                    className="w-full rounded-2xl border border-[#42D1E5]/30 shadow-lg shadow-[#191F4C]"
                  />
                </div>
              </div>

              <div className="mt-8 border-t border-[#367DA7]/25 pt-5 text-center text-xs tracking-wide text-[#DED2D6] sm:text-sm">
                <strong className="text-white">BUILD</strong> · Merancang aplikasi
                <span className="mx-3 text-[#42D1E5]">◆</span>
                <strong className="text-white">EXPLORE</strong> · Bereksperimen
                <span className="mx-3 text-[#42D1E5]">◆</span>
                <strong className="text-white">CREATE</strong> · Menggabungkan kode dan
                kreativitas
              </div>
            </section>

            <img src={ASSETS.sectionDivider} alt="" className="w-full opacity-80" />

            {/* Hal yang Suka Kubangun */}
            <section>
              <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-white sm:text-2xl">
                <span className="text-[#42D1E5]">✧</span> Hal yang Suka Kubangun
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                {BUILD_AREAS.map((area) => (
                  <div
                    key={area.title}
                    className="rounded-xl border border-[#367DA7]/30 bg-[#191F4C]/55 p-5 transition hover:border-[#42D1E5]/50"
                  >
                    <h3 className="mb-2 text-base font-bold text-[#42D1E5]">
                      {area.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#DED2D6]/90">
                      {area.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <img src={ASSETS.sectionDivider} alt="" className="w-full opacity-80" />

            {/* Karya Pilihan */}
            <section>
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="flex items-center gap-2 text-xl font-bold text-white sm:text-2xl">
                  <span className="text-[#42D1E5]">◈</span> Karya Pilihan
                </h2>
                <p className="text-xs text-[#DED2D6]/70">
                  Ilustrasi kartu merupakan artwork konseptual untuk README, bukan screenshot
                  aplikasi.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {FEATURED_PROJECTS.map((project) => (
                  <article
                    key={project.title}
                    className="flex flex-col overflow-hidden rounded-2xl border border-[#367DA7]/35 bg-[#191F4C]/60 transition hover:border-[#42D1E5]/60"
                  >
                    <div className="border-b border-[#367DA7]/25 bg-[#101535]">
                      <img
                        src={project.image}
                        alt={project.alt}
                        className="block w-full"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <h3 className="text-lg font-bold text-white">
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="transition hover:text-[#42D1E5]"
                          >
                            {project.title}
                          </a>
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-[#DED2D6]/90">
                          {project.description}
                          {project.highlight ? (
                            <>
                              {' '}
                              <strong className="text-white">{project.highlight}</strong>.
                            </>
                          ) : null}
                        </p>

                        <p className="mt-3 font-mono-space text-xs text-[#42D1E5]/90">
                          {project.stack.join(' · ')}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-3 border-t border-[#367DA7]/20 pt-3 text-xs font-semibold">
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#42D1E5] hover:underline"
                        >
                          Repository →
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[#B7A762] hover:underline"
                          >
                            {project.liveLabel ?? 'Live'} →
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <img src={ASSETS.sectionDivider} alt="" className="w-full opacity-80" />

            {/* Toolkit */}
            <section>
              <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-white sm:text-2xl">
                <span className="text-[#42D1E5]">⌘</span> Toolkit
              </h2>

              <div className="space-y-5 rounded-2xl border border-[#367DA7]/30 bg-[#191F4C]/45 p-6">
                {TOOLKIT_GROUPS.map((group) => (
                  <div key={group.title}>
                    <h3 className="mb-2.5 text-sm font-bold text-white">{group.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item.name}
                          style={{ backgroundColor: item.bg, color: item.text }}
                          className="rounded px-3 py-1 text-xs font-bold tracking-wide shadow-sm"
                        >
                          {item.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}

                <p className="border-t border-[#367DA7]/20 pt-4 text-xs text-[#DED2D6]/70">
                  Merangkum teknologi yang pernah kugunakan atau eksplorasi dalam proyek, bukan
                  klaim sertifikasi maupun tingkat kemahiran profesional.
                </p>
              </div>
            </section>

            <img src={ASSETS.sectionDivider} alt="" className="w-full opacity-80" />

            {/* Sisi Kreatif & Fokus Eksplorasi */}
            <div className="grid gap-8 lg:grid-cols-2">
              <section className="rounded-2xl border border-[#367DA7]/30 bg-[#191F4C]/45 p-6">
                <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-white">
                  <span className="text-[#42D1E5]">◇</span> Sisi Kreatif
                </h2>
                <p className="mb-4 text-sm text-[#DED2D6]/90">
                  Coding bukan satu-satunya ruang eksplorasiku. Aku juga menikmati proses membuat
                  cerita dan suasana lewat visual.
                </p>
                <ul className="space-y-3 text-sm">
                  {CREATIVE_POINTS.map((item) => (
                    <li key={item.title} className="leading-relaxed">
                      <strong className="text-white">{item.title}</strong> —{' '}
                      <span className="text-[#DED2D6]/90">{item.detail}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-[#367DA7]/20 pt-4 text-sm italic text-[#B7A762]">
                  Menurutku, kode membuat sesuatu bekerja; desain dan storytelling membuatnya
                  punya karakter.
                </p>
              </section>

              <section className="rounded-2xl border border-[#367DA7]/30 bg-[#191F4C]/45 p-6">
                <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-white">
                  <span className="text-[#42D1E5]">⌁</span> Fokus Eksplorasi
                </h2>
                <div className="space-y-3">
                  {EXPLORATION_FOCUS.map((item) => (
                    <div
                      key={item.focus}
                      className="rounded-xl border border-[#367DA7]/25 bg-[#101535]/70 p-3.5"
                    >
                      <div className="text-sm font-bold text-white">
                        <span className="mr-2">{item.icon}</span>
                        {item.focus}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#DED2D6]/85 sm:text-sm">
                        {item.goal}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <img src={ASSETS.sectionDivider} alt="" className="w-full opacity-80" />

            {/* GitHub Activity */}
            <section className="space-y-5">
              <h2 className="flex items-center gap-2 text-xl font-bold text-white sm:text-2xl">
                <span className="text-[#42D1E5]">◉</span> GitHub Activity
              </h2>

              <div className="grid gap-4 md:grid-cols-12">
                {statsAvailable.stats && (
                  <div className="overflow-hidden rounded-xl border border-[#367DA7]/30 bg-[#191F4C] p-2 md:col-span-7">
                    <img
                      src="https://github-stats-extended.vercel.app/api?username=Mikhayl-05&show_icons=true&hide_title=true&hide_border=true&bg_color=191F4C&title_color=42D1E5&icon_color=B7A762&text_color=DED2D6&ring_color=367DA7"
                      alt="GitHub stats"
                      className="w-full"
                      onError={() =>
                        setStatsAvailable((prev) => ({ ...prev, stats: false }))
                      }
                    />
                  </div>
                )}

                {statsAvailable.langs && (
                  <div className="overflow-hidden rounded-xl border border-[#367DA7]/30 bg-[#191F4C] p-2 md:col-span-5">
                    <img
                      src="https://github-stats-extended.vercel.app/api/top-langs/?username=Mikhayl-05&layout=compact&hide_border=true&bg_color=191F4C&title_color=42D1E5&text_color=DED2D6"
                      alt="Top languages"
                      className="w-full"
                      onError={() =>
                        setStatsAvailable((prev) => ({ ...prev, langs: false }))
                      }
                    />
                  </div>
                )}
              </div>

              {statsAvailable.streak && (
                <div className="mx-auto max-w-2xl overflow-hidden rounded-xl border border-[#367DA7]/30 bg-[#191F4C] p-2">
                  <img
                    src="https://streak-stats.demolab.com/?user=Mikhayl-05&hide_border=true&background=191F4C&ring=42D1E5&fire=B0214F&currStreakLabel=42D1E5&sideLabels=DED2D6&dates=5B95B5&currStreakNum=DED2D6&sideNums=DED2D6"
                    alt="GitHub streak"
                    className="w-full"
                    onError={() =>
                      setStatsAvailable((prev) => ({ ...prev, streak: false }))
                    }
                  />
                </div>
              )}

              <ContributionSnake />

              <p className="text-xs text-[#DED2D6]/65">
                Widget statistik memakai layanan pihak ketiga dan data publik GitHub. Tampilan
                mengikuti ketersediaan layanan tersebut.
              </p>
            </section>

            <img src={ASSETS.sectionDivider} alt="" className="w-full opacity-80" />

            {/* Temukan Aku + Footer */}
            <section className="space-y-6">
              <h2 className="flex items-center gap-2 text-xl font-bold text-white sm:text-2xl">
                <span className="text-[#42D1E5]">↗</span> Temukan Aku
              </h2>

              <div className="flex flex-wrap items-center justify-center gap-3">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      backgroundColor: link.bg,
                      color: link.textColor,
                      borderColor: link.border ?? 'transparent',
                    }}
                    className="rounded-md border px-5 py-2.5 text-xs font-bold tracking-wider uppercase transition hover:-translate-y-0.5 hover:brightness-110"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#367DA7]/30">
                <img
                  src={ASSETS.footerBanner}
                  alt="Thank you for visiting"
                  className="block w-full"
                />
              </div>
            </section>
          </div>
        ) : (
          /* READMEnow.md view */
          <div className="space-y-8 rounded-2xl border border-[#367DA7]/30 bg-[#191F4C]/50 p-6 sm:p-8">
            <div>
              <h1 className="text-2xl font-bold text-white">💫 About Me (READMEnow.md)</h1>
              <p className="mt-1 text-sm text-[#42D1E5]">High School Student &amp; Tech Addict</p>
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-bold text-white">🚀 Building the Future</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {ALT_PROFILE_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl border border-[#367DA7]/25 bg-[#101535]/70 p-4"
                  >
                    <h3 className="text-sm font-bold text-[#42D1E5]">{item.name}</h3>
                    <p className="mt-1 text-sm text-[#DED2D6]/90">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2 text-sm leading-relaxed text-[#DED2D6]/90">
              <p>
                🌱 <strong className="text-white">Current Grind:</strong> Leveling up in{' '}
                <strong className="text-white">Python</strong>, Cybersecurity, and Web Dev.
              </p>
              <p>
                🤖 <strong className="text-white">Coding Style:</strong> Total{' '}
                <strong className="text-white">vibe coding</strong> enthusiast! I&apos;m still in
                the lab, so I team up with AI to cook up clean code and smash bugs.
              </p>
              <p>
                🤝 <strong className="text-white">Pull Up:</strong> Looking for the squad—anyone
                down to talk shop about AI, hacking, or dev stuff.
              </p>
              <p>
                🎨 <strong className="text-white">Visuals:</strong> Flexing my creative muscles with{' '}
                <strong className="text-white">Affinity Designer</strong> and{' '}
                <strong className="text-white">Figma</strong>.
              </p>
              <p>
                ⚡ <strong className="text-white">When I&apos;m AFK:</strong> If I&apos;m not
                tweaking <strong className="text-white">Kali Linux</strong>, I&apos;m probably
                grinding in <strong className="text-white">Genshin Impact</strong> or binging some{' '}
                <strong className="text-white">Anime</strong>.
              </p>
            </div>

            <div>
              <h2 className="mb-3 text-lg font-bold text-white">💻 Tech Stack</h2>
              <div className="flex flex-wrap gap-2">
                {ALT_TECH_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#367DA7]/40 bg-[#2A4C6A]/60 px-3 py-1 text-xs font-semibold text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <ContributionSnake />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
