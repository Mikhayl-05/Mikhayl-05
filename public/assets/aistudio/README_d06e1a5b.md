<div align="center">

<!-- ANIMATED PIXEL-ART HERO BANNER -->
<a href="https://pendekar.mikhayl.my.id/" target="_blank" rel="noopener noreferrer">
  <img src="docs/readme/hero-banner.svg" alt="Hutan Naga — Pendekar Pedang Pusaka vs Naga Neraka" width="100%" />
</a>

<br />

<!-- INTERACTIVE PIXEL BADGE MATRIX -->
<p>
  <a href="https://pendekar.mikhayl.my.id/">
    <img src="https://img.shields.io/badge/PLAY_LIVE-pendekar.mikhayl.my.id-fde047?style=for-the-badge&logo=gamepad&logoColor=050608&labelColor=b45309" alt="Play Live" />
  </a>
  <img src="https://img.shields.io/badge/ENGINE-WebGL2_%2B_Canvas_2D-38bdf8?style=for-the-badge&labelColor=0c4a6e" alt="WebGL2 Engine" />
  <img src="https://img.shields.io/badge/LIGHTING-2D_Ray--Tracing_Bayer-fb923c?style=for-the-badge&labelColor=7c2d12" alt="2D Ray-Tracing" />
  <img src="https://img.shields.io/badge/AUDIO-Web_Audio_Procedural-34d399?style=for-the-badge&labelColor=064e3b" alt="Web Audio API" />
  <img src="https://img.shields.io/badge/PWA-Offline--First_60_FPS-f87171?style=for-the-badge&labelColor=7f1d1d" alt="PWA Offline-First" />
</p>

<p>
  <img src="https://img.shields.io/badge/React-19-20232a?style=flat-square&logo=react&logoColor=61dafb" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-ESM-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8.3-646cff?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Resolution-480x270_%E2%86%92_1440x810-a855f7?style=flat-square" alt="Resolution" />
  <img src="https://img.shields.io/badge/License-Apache--2.0-eab308?style=flat-square" alt="License" />
</p>

<h3>
  <em>"Jangan sarungkan bajamu, pejalan tanpa nama... Hutan purba ini menelan cahaya dan bara naga sedang membakar rimba."</em>
</h3>

<p>
  <strong><a href="https://pendekar.mikhayl.my.id/">🌐 Mainkan Sekarang di pendekar.mikhayl.my.id</a></strong> ·
  <a href="#-pengalaman-sinematik--fitur-unggulan">✨ Fitur</a> ·
  <a href="#-pejuang--tiga-pusaka-senjata">⚔️ Pejuang &amp; Pusaka</a> ·
  <a href="#-bos-naga-neraka-3-fase--mekanik-arena">🐉 Boss Guide</a> ·
  <a href="#-pipeline-grafis--5-sakuga-impact-frames">🎨 Teknologi Grafis</a> ·
  <a href="#-kontrol-multi-platform">🎮 Kontrol</a>
</p>

</div>

<img src="docs/readme/divider-flame-rune.svg" alt="Animated Cyan Rune &amp; Magma Divider" width="100%" />

## 🌌 Gambaran Umum & Key Artwork

**Hutan Naga** (*Pendekar vs Naga Neraka*) adalah game aksi bos-duel *pixel art 2D* bertema **Dark Fantasy** yang berjalan langsung di browser Desktop maupun Mobile pada **`https://pendekar.mikhayl.my.id/`**. Game ini memadukan ketajaman grafis retro **16-bit (`480×270`)** dengan sistem pencahayaan **2D Ray-Tracing** dan efek pasca-pemrosesan **WebGL2 (`1440×810`)** untuk menghadirkan refleksi genangan air non-pixelated, distorsi panas api naga, *HDR bloom*, serta **5 gaya Sakuga Anime/Manga Impact Frame**.

<div align="center">
  <table>
    <tr>
      <td align="center" width="76%">
        <a href="https://pendekar.mikhayl.my.id/">
          <img src="public/og-preview.jpg" alt="Hutan Naga Official Key Visual" width="100%" />
        </a>
        <br />
        <sub><b>Key Visual Resmi:</b> Pendekar Pedang Pusaka menghadapi Bos Naga Neraka di bawah cahaya kanopi rimba dengan pantulan api pada genangan air.</sub>
      </td>
      <td align="center" width="24%">
        <img src="public/icon.svg" alt="Ikon Pixel Naga Neraka" width="132" />
        <br /><br />
        <strong>Status Dunia</strong>
        <br />
        <sub>• 2 Pejuang Playable</sub><br />
        <sub>• 3 Senjata / Tongkat</sub><br />
        <sub>• Bos Naga 3 Fase</sub><br />
        <sub>• 7 Entri Bestiary</sub><br />
        <sub>• 8 Pencapaian</sub><br />
        <sub>• Full Offline PWA</sub>
      </td>
    </tr>
  </table>
</div>

> [!IMPORTANT]
> **Langsung Main Tanpa Instalasi:** Buka **[pendekar.mikhayl.my.id](https://pendekar.mikhayl.my.id/)** dari browser PC, tablet, atau smartphone. Mendukung **PWA Install** untuk dimainkan 100% *offline* lengkap dengan musik latar dan efek suara!

<img src="docs/readme/divider-flame-rune.svg" alt="Animated Divider" width="100%" />

## 🎬 Pengalaman Sinematik & Fitur Unggulan

Pertarungan dibuka dengan **Adegan Intro Sinematik 19,5 Detik** yang dirender *real-time* (bukan video pra-rekam!) sebelum melebur mulus menjadi arena duel interaktif selebar **`920px`** lengkap dengan 4 platform batu & akar.

<div align="center">
  <img src="docs/readme/cine-timeline.svg" alt="Timeline Intro Sinematik 19.5 Detik" width="100%" />
</div>

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🔥 Visual &amp; Atmosfer Real-Time</h3>
      <ul>
        <li><strong>2D Ray-Tracing Engine:</strong> <em>4×4 Bayer ordered dithering</em> dengan oklusi batang pohon AABB dan sinar matahari kanopi yang bergoyang.</li>
        <li><strong>Refleksi Air Non-Pixelated:</strong> Shader WebGL2 <em>bilinear mirror reflection</em> + riak gelombang interaktif saat kaki/serangan menyentuh genangan air.</li>
        <li><strong>5 Gaya Sakuga Impact Frame:</strong> Efek hitam-putih kontras ala anime saat <em>Parry</em>, <em>Finisher</em>, dan <em>Overdrive</em> (bisa disetel <code>PENUH</code> atau <code>HALUS</code>).</li>
        <li><strong>3 Tier Kualitas Adaptif:</strong> Otomatis mendeteksi perangkat (<code>TINGGI 1440×810</code>, <code>SEDANG 960×540</code>, <code>HEMAT 480×270</code>) dan turun otomatis jika FPS drop.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>⚔️ Pertarungan Taktis &amp; Audio Hibrida</h3>
      <ul>
        <li><strong>Sistem Parry &amp; Stagger:</strong> Tangkis sempurna memantulkan <em>Bola Api Naga</em> balik ke tuannya dan mengisi Stamina (+30).</li>
        <li><strong>Aksi Vertikal &amp; Lingkungan:</strong> Panjat dinding rimba (<em>Wall Climb</em>), <em>Double Jump</em>, <em>Plunge Slash</em> ke kepala Naga, hingga memutus <strong>Segel Batu</strong> gantung.</li>
        <li><strong>Audio Sintesis + Custom SFX:</strong> Web Audio API meracik suara angin hutan, burung, bara api, raungan naga, dan tebasan—plus dukungan file SFX kustom di <code>src/assets/sfx/</code>.</li>
        <li><strong>Mode Jeda CRT Monochrome:</strong> Layar otomatis bergaya <em>monochrome CRT scanline</em> saat permainan dijeda.</li>
      </ul>
    </td>
  </tr>
</table>

<img src="docs/readme/divider-flame-rune.svg" alt="Animated Divider" width="100%" />

## ⚔️ Pejuang & Tiga Pusaka Senjata

Pemain bebas berganti antara **2 Pejuang** dengan gaya bertarung kontras dan memadukannya dengan **3 Pusaka Senjata** (atau **3 Tongkat Sihir** khusus untuk *Eryndor*) langsung melalui menu **Pejuang & Pusaka**.

<div align="center">
  <img src="docs/readme/fighters-arsenal.svg" alt="Showcase 2 Karakter Playable dan 3 Senjata Pusaka" width="100%" />
</div>

### 1. Perbandingan Gaya Bertarung Karakter

| Atribut | 🛡️ Kesatria Baja (`knight`) | ✨ Eryndor, The Ancient Warden (`eryndor`) |
| :--- | :--- | :--- |
| **Gelar** | *Pelindung Rimba* — Zirah Baja &amp; Jubah Merah | *Penyihir Cahaya Kuno* — Sihir Jarak Jauh |
| **Ketahanan Dasar** | **HP 200** · **Armor 180** · **Stamina 100** | **HP 200** · **Armor 180** · **Stamina 100** |
| **Kombo 6-Tahap** | `slash1` (18) → `slash6` (58) jarak dekat + tebasan berputar | `Light Bolt`, `Light Prism`, `Light Lance`, `Light Star`, `Light Orb`, `Ground Wave` |
| **Keunggulan Udara** | *Air Slash* (26), *Plunge Slash* (36), *Wall Ambush* (**2.25×**) | *Auto-Aim* kepala/torso Naga &amp; proyektil pelacak udara |
| **Pertahanan** | Perisai baja depan (`0.28s` parry) &amp; tangkis atas (`0.34s`) | Perisai cahaya sihir (`0.28s` parry) &amp; tangkis atas (`0.34s`) |
| **Overdrive Pusaka** | Slow-mo epik + burst emas `3.2 detik` (**1.2× DMG** &amp; kecepatan serang naik) | Slow-mo epik + burst emas `3.2 detik` (**1.2× DMG** &amp; kecepatan cast naik) |

### 2. Tiga Pusaka Senjata & Efek Jurus (`Key E` / `Y` / Tombol Jurus)

| Pusaka (Kesatria / Eryndor) | Damage | Kecepatan Ayun | Stagger | Jangkauan &amp; Dash | Jurus Pusaka (Biaya Stamina) |
| :--- | :---: | :---: | :---: | :---: | :--- |
| 💠 **Pedang Pusaka Cyan** / *Tongkat Astral* | `1.00×` | `1.00×` | `1.00×` | Standar (`+20` Charge/Hit) | **Tebasan Gelombang Pusaka** (`16 STM`) — 2 gelombang cahaya penembus &amp; pemutus segel *(Eryndor: Penghakiman Astral)* |
| 🔥 **Golok Api Neraka** / *Tongkat Surya* | **`1.26×`** | `1.18×` *(lebih berat)* | **`1.38×`** | Reach **`+8px`**, Dash `1.12×`, `+25` Charge/Hit | **Hantaman Magma Membara** (`22 STM`) — Hantam tanah &amp; memicu 2 gelombang lahar *(Eryndor: Supernova Surya)* |
| ⚡ **Pedang Kembar Kilat** / *Tongkat Badai* | `0.85×` | **`0.76×`** *(tercepat)* | `0.88×` | Reach `+4px`, **Dash CD `0.72×`**, `+17` Charge/Hit | **Kilatan Badai Pedang** (`14 STM`) — Terjang kebal sesaat + tembak 3 bilah angin *(Eryndor: Badai Prisma Kilat)* |

<details>
<summary><b>📊 Rincian Pengali Damage Kritis &amp; Mekanik Tempur Tersembunyi</b></summary>
<br />

- **Kritikal Kepala / Finisher Kombo (`1.35×`)**: Tebasan mengenai kepala Naga atau ayunan akhir kombo menghasilkan kilatan kritikal.
- **Plunge On Head (`1.75×`)**: Menyerang ke bawah dari udara tepat mengenai kepala Naga.
- **Wall Ambush Plunge (`2.25×`)**: Panjat dinding kiri/kanan arena lalu serang menukik ke kepala Naga (membuka pencapaian *Elang Rimba*).
- **Staggered Boss Bonus (`1.40×`)**: Saat meter Stagger (`260`) penuh, Naga terjatuh goyah dan menerima +40% damage tambahan.
- **Perfect Parry**: Tekan Perisai tepat `0.28s` sebelum serangan depan atau `0.34s` sebelum serangan atas untuk memblokir tanpa kehilangan Armor, memulihkan `+30 Stamina`, memicu *Halftone Impact Frame*, dan memantulkan bola api balik ke Naga!

</details>

<img src="docs/readme/divider-flame-rune.svg" alt="Animated Divider" width="100%" />

## 🐉 Bos Naga Neraka (3 Fase) & Mekanik Arena

Hadapi **Naga Neraka — Penguasa Bara** dengan total **4.500 HP** dan kecerdasan buatan adaptif yang bereaksi terhadap posisi serta kebiasaan bermain Anda!

<div align="center">
  <img src="docs/readme/boss-hud-phases.svg" alt="Boss HP Bar 3 Fase, Stagger Meter, dan Elemen Arena" width="100%" />
</div>

### Diagram State Machine & Eskalasi Fase Boss AI

```mermaid
stateDiagram-v2
    [*] --> Fase1: HP 100% - 60% (Normal)
    Fase1 --> Fase2: HP <= 60% (+Rekahan Magma & Iblis Bara)
    Fase2 --> SkyPhaseI: HP <= 50% (Sky Ascend -> Strafe Bomb -> Dive Slam)
    SkyPhaseI --> Fase2: Mendarat
    Fase2 --> Fase3: HP <= 28% (Kecepatan 1.55x + Kombo Rantai)
    Fase3 --> SkyPhaseII: HP <= 25% (Serangan Langit Beruntun)
    SkyPhaseII --> Fase3: Mendarat
    Fase3 --> Enrage: HP <= 10% (Kecepatan 1.85x, Agresi Maksimal)
    Enrage --> Finisher: HP = 0 (Slow-Mo Cleave + Sarungkan Pedang)
```

### Tabel Serangan Bos, Bahaya Arena & Taktik Counter

| Ancaman / Aksi | Damage | Pemicu / Fase | Cara Menghadapi &amp; Counter |
| :--- | :---: | :--- | :--- |
| **Claw Slam &amp; Delayed Slam** | `22` | Jarak dekat (Fase 1–3) | Waspadai jeda tipuan (*delayed hold* `0.42s`) lalu lakukan **Perfect Parry** atau *Dash* menembus. |
| **Tail Whip** | `20` | Berada di belakang Naga (`0.72s`) / Dash-through `2×` | AI menghukum pemain di belakangnya—lompat atau bersiap *Parry* kibasan ekor berantai. |
| **Wing Flap Backstep** | `12` | Spam serangan depan (`4×`) | Naga mengepakkan angin pendorong lalu langsung melakukan *Charge* di Fase 2+. |
| **Fire Breath (High / Sweeping)** | `16` | Jarak menengah (Fase 1–3) | *Crouch* di bawah semburan tinggi, atau lompat ke platform saat napas menyapu tanah. |
| **Fireball Volley** | `16` | Jarak jauh / Lob ke platform | **Perfect Parry** bola api untuk memantulkannya kembali ke Naga! |
| **Charge / Aerial Leap / Sky Dive** | `24` / `24` / `26` | Anti-camping platform &amp; Fase Langit (`50%` &amp; `25%`) | Perhatikan **Sigil Peringatan di Lantai**, lalu *Dash* tepat sebelum Naga menukik. |
| **Inferno Nova &amp; Roar Meteors** | `18` | Fase 2–3 | Menjauh dari pusat ledakan dan gunakan **Tangkis Atas** (`Tunduk + Perisai`) terhadap meteor. |
| **Heal Ritual &amp; Iblis Bara** | `9` *(Imp)* | Fase 2+ jika ada *Iblis Bara* | Segera tebas **Iblis Bara** untuk pulihkan HP &amp; Stamina, atau serang terus Naga untuk memutus ritual! |
| **Segel Batu Cyan (Jebakan)** | **`220`** *(ke Bos)* | Tergantung di langit-langit arena | Putus rantai segel dengan tebasan/gelombang saat Naga melintas di bawahnya (**+190 Stagger!**). |
| **Rekahan Magma &amp; Meteor Kanopi** | `15` / `14` | Fase 2–3 | *Dash* keluar saat lantai berkilat oranye; hancurkan batu jatuh dengan tebasan atau tangkis atas. |

<img src="docs/readme/divider-flame-rune.svg" alt="Animated Divider" width="100%" />

## 🎨 Pipeline Grafis & 5 Sakuga Impact Frames

Setiap frame dijalankan pada target **60 FPS** dengan tiga tahap pemrosesan gambar terpisah untuk menjaga nuansa *pixel art* tetap tajam sementara pencahayaan, asap, dan refleksi air tampil sinematik:

<div align="center">
  <img src="docs/readme/render-pipeline.svg" alt="Diagram Pipeline Render 3 Tahap" width="100%" />
</div>

<br />

<div align="center">
  <img src="docs/readme/sakuga-impact-fx.svg" alt="5 Gaya Sakuga Anime Manga Impact Frame" width="100%" />
</div>

```mermaid
flowchart LR
    A[Offscreen Canvas 2D<br/>480x270 Crisp Pixel] --> B[2D Ray-Tracing Engine<br/>240x135 Bayer 4x4 + Oklusi]
    B --> C[WebGL2 Texture Upload<br/>texSubImage2D GPU]
    C --> D{Shader Pass<br/>1440x810}
    D --> E[Smooth Bilinear<br/>Water Puddle Reflection]
    D --> F[Selective HDR Bloom<br/>&amp; Heat Distortion]
    D --> G[5 Gaya Sakuga<br/>Impact Frame Pass]
    E & F & G --> H[Display Viewport 16:9<br/>60 FPS Adaptive Quality]
```

<img src="docs/readme/divider-flame-rune.svg" alt="Animated Divider" width="100%" />

## 🎮 Kontrol Multi-Platform

Game mendukung **4 skema input sekaligus** tanpa perlu pindah mode:

| Aksi | ⌨️ Keyboard | 🖱️ Mouse | 🎮 Hardware Gamepad | 📱 Touch Gamepad Mobile |
| :--- | :--- | :--- | :--- | :--- |
| **Gerak Kiri / Kanan** | <kbd>A</kbd> / <kbd>D</kbd> atau <kbd>←</kbd> / <kbd>→</kbd> | — | Left Stick / D-Pad | Pad Geser Kiri (Geser halus Kiri/Tunduk/Kanan) |
| **Tunduk / Crouching** | <kbd>S</kbd> atau <kbd>↓</kbd> | — | Stick Bawah / D-Pad Bawah | Geser ke tengah/bawah pada Pad Gerak |
| **Lompat / Double Jump** | <kbd>W</kbd> / <kbd>↑</kbd> / <kbd>Space</kbd> | — | <kbd>A</kbd> / <kbd>✕ Silang</kbd> | Tombol Lompat |
| **Serang (Kombo 6-Tahap)** | <kbd>J</kbd> atau <kbd>Z</kbd> | Klik Kiri | <kbd>X</kbd> / <kbd>□ Kotak</kbd> | Tombol Serang / Senjata |
| **Perisai &amp; Parry** | <kbd>Shift</kbd> atau <kbd>K</kbd> | Klik Kanan | <kbd>LB</kbd> / <kbd>RB</kbd> / <kbd>RT</kbd> | Tombol Perisai *(Tahan / Tap tepat waktu)* |
| **Dash (i-frame)** | <kbd>L</kbd> atau <kbd>C</kbd> | — | <kbd>B</kbd> / <kbd>○ Bulat</kbd> | Tombol Kilat / Dash |
| **Jurus Pusaka** | <kbd>E</kbd> atau <kbd>U</kbd> | — | <kbd>Y</kbd> / <kbd>△ Segitiga</kbd> | Tombol Jurus *(Indikator pengisian energi)* |
| **Jeda / Tutup Modal** | <kbd>Esc</kbd> atau <kbd>P</kbd> | Tombol Bar Atas | <kbd>Start</kbd> / <kbd>Options</kbd> | Tombol Jeda di sudut kanan atas |

> [!TIP]
> **Kustomisasi Touch HUD:** Buka **Menu → Pusaka &amp; HUD → Tab HUD** untuk mengganti tata letak **Standar / Kidal**, ukuran tombol (**Kecil / Sedang / Besar**), tingkat transparansi (**20%–100%**), dan jarak tepi bawah (**8px–72px**).

<details>
<summary><b>🕵️ Cheat Code Rahasia &amp; Pintasan Pengembang</b></summary>
<br />

Ketik kata berikut langsung di keyboard saat berada di **Intro** maupun **Arena Pertarungan**:
- Ketik **`kuat`** → Mengaktifkan/mematikan **Mode Kebal (*God Mode*)** dengan efek kilatan *Divine Awakening*.
- Ketik **`sakti`** → Mengaktifkan **Overdrive Pusaka** secara instan (Fury 100% + slow-mo sinematik + burst emas).
- Konfigurasi cepat **HP Naga &amp; Stat Pejuang** tersedia di `src/game/config/bossConfig.ts`, `knightConfig.ts`, dan `eryndorConfig.ts`.

</details>

<img src="docs/readme/divider-flame-rune.svg" alt="Animated Divider" width="100%" />

## 🏆 Sistem Peringkat, Bestiary & 8 Pencapaian

Setiap akhir duel menghitung skor performa secara otomatis ke dalam peringkat **`S`**, **`A`**, **`B`**, atau **`C`** berdasarkan kecepatan menang (`≤115s` skor penuh), jumlah **Perfect Parry**, **Max Combo**, dan sisa HP—lengkap dengan lencana **NO-HIT BONUS!** jika menang tanpa terkena pukulan (*non-Kebal*). Semua progres disimpan otomatis ke `localStorage` (`hutan_naga_progress_v1` &amp; `hutan_naga_best_v1`).

<details>
<summary><b>📖 Daftar 7 Entri Kitab Bestiary &amp; 8 Pencapaian (Klik untuk Membuka)</b></summary>
<br />

### Kitab Bestiary (7 Entri)
| Kategori | Nama &amp; Gelar | Taktik Kunci |
| :---: | :--- | :--- |
| `PEJUANG` | **Kesatria Baja** — *Penjaga Rimba* | Panjat dinding, Parry tepat waktu, &amp; Jurus Pusaka. |
| `PEJUANG` | **Eryndor, The Ancient Warden** — *Penyihir Cahaya Kuno* | Kombo 6-tahap sihir cahaya, serangan udara melayang, &amp; Jurus Pusaka. |
| `BOS` | **Naga Neraka** — *Penguasa Bara* | Parry bola api, hindari sapuan, &amp; basmi Iblis Bara. |
| `MINION` | **Iblis Bara** — *Roh Penyembuh* | Tebas segera untuk memulihkan HP &amp; Stamina. |
| `ARENA` | **Segel Batu** — *Jebakan Gantung* | Putus segel cyan saat Naga melintas di bawahnya. |
| `ARENA` | **Rekahan Magma** — *Letusan Lantai* | Dash menjauh saat celah tanah berkilat oranye di Fase 2–3. |
| `ARENA` | **Hujan Meteor** — *Api Langit* | Tunduk + Perisai untuk melakukan *Tangkis Atas*. |

### 8 Pencapaian Penakluk
1. 🐉 **Penakluk Naga** — Kalahkan Naga Neraka hingga HP 0.
2. 🛡️ **Tembok Besi** — Lakukan 5 *Perfect Parry* dalam 1 duel.
3. 🔥 **Pantulan Neraka** — Pantulkan Bola Api Naga dengan *Perfect Parry*.
4. 🪨 **Runtuhan Leluhur** — Timpa Naga menggunakan jebakan Segel Batu.
5. ⚡ **Pemutus Ritual** — Gagalkan Ritual Penyembuhan Naga di Fase 2+.
6. 🦅 **Elang Rimba** — Lakukan *Wall Ambush Plunge* dari dinding ke kepala Naga.
7. ⚔️ **Ahli Tiga Pusaka** — Menang menggunakan ketiga senjata pusaka.
8. 👑 **Tanpa Cela** — Menang 0 Hit tanpa menggunakan Mode Kebal.

</details>

<img src="docs/readme/divider-flame-rune.svg" alt="Animated Divider" width="100%" />

## 🔊 Audio Hibrida & Custom SFX

Mesin audio (`src/audio/cinematicAudio.ts`) memadukan **Web Audio API** (sintesis angin hutan, kicauan burung, derak bara, raungan naga, denting pedang/perisai) dengan pemutar musik latar (`/music-bg.mp3`) serta **Custom SFX Loader** (`src/audio/customSfxBank.ts`).

- Untuk menimpa efek suara sintetis dengan rekaman audio Anda sendiri, cukup letakkan file `.mp3`, `.wav`, `.ogg`, `.m4a`, atau `.webm` di folder `src/assets/sfx/` (contoh: `slash_1.mp3`, `dragon_roar.wav`, `perfect_parry.ogg`). Daftar lengkap nama cue tersedia di [`src/assets/sfx/README.md`](src/assets/sfx/README.md).

<img src="docs/readme/divider-flame-rune.svg" alt="Animated Divider" width="100%" />

## 🗂️ Struktur Direktori & Arsitektur Kode

```text
game-pendekar/
├── public/                        # Ikon PWA, favicon, og-preview.jpg, music-bg.mp3 & lore dunia
├── docs/readme/                   # Aset Animated SVG kustom untuk dokumentasi GitHub
├── src/
│   ├── audio/                     # Web Audio API engine, intro/combat SFX banks & custom SFX loader
│   ├── components/
│   │   ├── CinematicScene.tsx     # Loop utama 60fps (Intro Sinematik 19.5s + Arena Duel + Input)
│   │   ├── hud/                   # BattleHud (7 Hearts, 4 Armor, Boss Bar) & TouchGamepad
│   │   ├── modals/                # GothicMenu, ArsenalControls, Compendium, Victory, Defeat
│   │   └── pwa/                   # Indikator offline & tombol install PWA
│   ├── game/
│   │   ├── config/                # bossConfig.ts, characterConfig.ts, knightConfig.ts, eryndorConfig.ts
│   │   ├── data/                  # bestiaryData.ts & achievementsData.ts
│   │   ├── engine/                # bossAI.ts, playerCombat.ts, combatResolution.ts, hazards, VFX
│   │   ├── storage/               # localStorage rekor terbaik, kualitas grafis & progres pemain
│   │   ├── arenaRenderer.ts       # Backdrop hutan, parallax, platform batu/akar & scorch marks
│   │   ├── bossRenderer.ts        # Render Naga Neraka multi-fase & animasi serangan
│   │   └── playerRenderer.ts      # Render Kesatria Baja & Eryndor + afterimage
│   ├── hooks/                     # useGamepadInput.ts, useOnlineStatus.ts, usePWAInstall.ts
│   └── pixel/
│       ├── sprites/               # Transformasi sprite senjata, zirah & sheet Eryndor
│       ├── rayTracingLighting.ts  # 2D Ray-Tracing buffer (Bayer 4x4 dithering & oklusi AABB)
│       ├── webglCinematicPipeline.ts # Shader WebGL2 (Refleksi Air, Bloom, Heat, 5 Impact Frames)
│       ├── forestRenderer.ts      # Lapisan hutan pembuka & volumetric sunbeams
│       ├── particleSystem.ts      # Debu 3 lapis, bara api, shockwave & arcane trail
│       └── PixelIcons.tsx         # Ikon pixel art SVG murni untuk seluruh antarmuka
├── METROIDVANIA_ROADMAP_ARC1.md   # Blueprint ekspansi Story Metroidvania Arc 1
└── vite.config.ts                 # Konfigurasi Vite 8 + Tailwind v4 + Workbox PWA
```

<img src="docs/readme/divider-flame-rune.svg" alt="Animated Divider" width="100%" />

## 🛠️ Instalasi Lokal & Kustomisasi

### Menjalankan Secara Lokal

```bash
# 1. Clone repositori
git clone https://github.com/Mikhayl-05/game-pendekar.git
cd game-pendekar

# 2. Install dependensi
npm install

# 3. Jalankan dev server (port 3000)
npm run dev

# 4. Build produksi (dist/ siap deploy ke Vercel / PWA)
npm run build
```

### Peta Konfigurasi Balance

| Ingin Mengubah Apa? | Lokasi File |
| :--- | :--- |
| HP Bos Naga (`4500`), ambang fase (`60% / 28% / 10%`), damage serangan bos &amp; Segel Batu | [`src/game/config/bossConfig.ts`](src/game/config/bossConfig.ts) |
| Kecepatan gerak, damage kombo, pengali kritikal &amp; jendela parry **Kesatria Baja** | [`src/game/config/knightConfig.ts`](src/game/config/knightConfig.ts) |
| Stat mobilitas &amp; pengali damage sihir cahaya **Eryndor** | [`src/game/config/eryndorConfig.ts`](src/game/config/eryndorConfig.ts) |
| Preset &amp; multiplier **3 Senjata Pusaka** serta default HUD sentuh | [`src/game/config/characterConfig.ts`](src/game/config/characterConfig.ts) |
| Parameter shader WebGL2, posisi genangan air (`ARENA_PUDDLES`) &amp; kualitas layar | [`src/pixel/webglCinematicPipeline.ts`](src/pixel/webglCinematicPipeline.ts) |

<img src="docs/readme/divider-flame-rune.svg" alt="Animated Divider" width="100%" />

## 🗺️ Roadmap Ekspansi: *Arc 1 — Rimba Segel Senyap*

Setelah duel prolog melawan Naga Neraka (*Kunci Hidup Pertama*), repositori ini telah memiliki cetak biru lengkap untuk berevolusi menjadi petualangan **Story Metroidvania 2D Pixel Art** bertema fantasi gelap melankolis:
- **Zona Terhubung (`3.500px–4.800px`)**: *Pelataran Bara* → *Kanopus Daun Kelam* (Klan Elf **Lyraen**) → *Perapian Besi Retak* (Pandai Besi Ork **Gorzak**) → *Suaka Bisikan* (Mentor **Eyang Wirya / Eryndor**) → *Inti Pohon Pengingat* (Bos Penutup **Vaelor**).
- **Detail Teknis &amp; Lore Lengkap**: Baca [`METROIDVANIA_ROADMAP_ARC1.md`](METROIDVANIA_ROADMAP_ARC1.md) dan [`public/assets/aistudio/LORE_DUNIA_PENDEKAR_NAGA_56a521db.md`](public/assets/aistudio/LORE_DUNIA_PENDEKAR_NAGA_56a521db.md).

---

<div align="center">

<a href="https://pendekar.mikhayl.my.id/" target="_blank" rel="noopener noreferrer">
  <img src="docs/readme/footer-cta.svg" alt="Mainkan Hutan Naga Sekarang di pendekar.mikhayl.my.id" width="100%" />
</a>

<br />
<sub>Dibuat dengan dedikasi 16-bit Pixel Art, 2D Ray-Tracing, WebGL2 Shaders, &amp; Web Audio API · <b>Hutan Naga</b> (`pendekar.mikhayl.my.id`)</sub>

</div>
