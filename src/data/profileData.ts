import heroBanner from '../../assets/hero-banner.svg';
import animeMascot from '../../assets/mikhayl-photo.png';
import sectionDivider from '../../assets/section-divider.svg';
import footerBanner from '../../assets/footer-banner.svg';
import projectAncientMerchant from '../../assets/project-ancient-merchant.svg';
import projectPortfolio from '../../assets/project-portfolio.svg';
import projectGantengs from '../../assets/project-gantengs.svg';
import projectFrameflow from '../../assets/project-frameflow.svg';
import projectPixortify from '../../assets/project-pixortify.svg';
import projectEncrypter from '../../assets/project-encrypter.svg';

export const ASSETS = {
  heroBanner,
  animeMascot,
  sectionDivider,
  footerBanner,
};

export const TYPING_LINES = [
  'Creative Developer • Digital Creator',
  'Python & AI Experiments',
  'Web & Visual Experiences',
  'Build · Explore · Create',
];

export const SOCIAL_LINKS = [
  {
    label: 'Portfolio',
    href: 'https://portofolio-eta-eight-75.vercel.app',
    bg: '#367DA7',
    textColor: '#FFFFFF',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/Mikhayl-05',
    bg: '#191F4C',
    textColor: '#42D1E5',
    border: '#367DA7',
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/mhmyl_',
    bg: '#B0214F',
    textColor: '#FFFFFF',
  },
  {
    label: 'Email',
    href: 'mailto:muhammadyusuflauma109@gmail.com',
    bg: '#2A4C6A',
    textColor: '#FFFFFF',
  },
];

export const BUILD_AREAS = [
  {
    title: 'Web & Interactive Experiences',
    description:
      'Antarmuka interaktif dengan JavaScript, React, HTML, CSS, dan Vite. Fokus pada detail UI dan pengalaman pengguna.',
  },
  {
    title: 'Python & Problem Solving',
    description:
      'Tools desktop dan eksperimen algoritma untuk pemrosesan gambar, video, serta otomasi.',
  },
  {
    title: 'AI & Digital Imaging',
    description:
      'AI image upscaling, video frame interpolation, computer vision, dan rekonstruksi gambar.',
  },
  {
    title: 'Visual & Media Production',
    description:
      'Desain grafis, fotografi, videografi, video editing, dan live streaming dengan OBS Studio.',
  },
];

export interface ProjectItem {
  title: string;
  image: string;
  alt: string;
  description: string;
  highlight?: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    title: 'Ancient Merchant: Jejak Barter Nusantara',
    image: projectAncientMerchant,
    alt: 'Ancient Merchant',
    description:
      'Gim strategi barter berlatar pesisir Gorontalo dan Nusantara. Kelangkaan, biaya peluang, cuaca, dan kapal niaga membentuk tantangan dalam',
    highlight: '20 level dan 6 bab',
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express'],
    repoUrl: 'https://github.com/Mikhayl-05/game-project-dagang',
    liveUrl: 'https://barter.mikhayl.my.id',
    liveLabel: 'Mainkan',
  },
  {
    title: 'Personal Portfolio',
    image: projectPortfolio,
    alt: 'Personal Portfolio',
    description:
      'Portfolio React 19 + Vite dengan theme system, music player, 3D flip cards, project showcase, GitHub REST API, terminal Linux simulasi, Matrix mode, Snake mini-game, achievements, dan guestbook Supabase.',
    stack: ['React', 'JavaScript', 'Vite', 'Supabase'],
    repoUrl: 'https://github.com/Mikhayl-05/Portofolio',
    liveUrl: 'https://portofolio-eta-eight-75.vercel.app',
    liveLabel: 'Live',
  },
  {
    title: 'Gantengs',
    image: projectGantengs,
    alt: 'Gantengs',
    description:
      'AI image upscaler menggunakan Real-ESRGAN: model x4plus untuk foto dan x4plus-anime untuk ilustrasi 2D.',
    stack: ['Real-ESRGAN', 'NCNN Vulkan', 'Image Processing'],
    repoUrl: 'https://github.com/Mikhayl-05/Gantengs',
  },
  {
    title: 'FrameFlow',
    image: projectFrameflow,
    alt: 'FrameFlow',
    description:
      'GUI AI video frame interpolation berbasis Practical-RIFE, dengan multiplier FPS, preview, progress tracker, serta penggabungan audio melalui FFmpeg.',
    stack: ['Python', 'CUDA', 'CustomTkinter', 'FFmpeg'],
    repoUrl: 'https://github.com/Mikhayl-05/FrameFlow',
  },
  {
    title: 'Pixortify',
    image: projectPixortify,
    alt: 'Pixortify',
    description:
      'Eksperimen Pixel Rearrangement Image Reconstruction: menyusun ulang pixel sebagai permutasi untuk mendekati gambar target. Dilengkapi mode matching dan metrik MSE, PSNR, serta SSIM.',
    stack: ['Python', 'NumPy', 'SciPy'],
    repoUrl: 'https://github.com/Mikhayl-05/Pixortify',
  },
  {
    title: 'Mikhayl Encrypter',
    image: projectEncrypter,
    alt: 'Mikhayl Encrypter',
    description:
      'Aplikasi enkripsi teks di browser dengan AES-256-GCM / AES-128-GCM dan sandi klasik. Memanfaatkan Web Crypto API serta PBKDF2-SHA-256.',
    stack: ['React', 'TypeScript', 'Vite', 'Web Crypto API'],
    repoUrl: 'https://github.com/Mikhayl-05/Encrypter',
    liveUrl: 'https://mikhayl-encrypter.vercel.app',
    liveLabel: 'Live',
  },
];

export interface BadgeItem {
  name: string;
  bg: string;
  text: string;
}

export const TOOLKIT_GROUPS: { title: string; items: BadgeItem[] }[] = [
  {
    title: 'Programming & Web',
    items: [
      { name: 'Python', bg: '#367DA7', text: '#FFFFFF' },
      { name: 'JavaScript', bg: '#B7A762', text: '#191F4C' },
      { name: 'TypeScript', bg: '#367DA7', text: '#FFFFFF' },
      { name: 'React', bg: '#2A4C6A', text: '#42D1E5' },
      { name: 'HTML5', bg: '#B0214F', text: '#FFFFFF' },
      { name: 'CSS3', bg: '#367DA7', text: '#FFFFFF' },
      { name: 'Vite', bg: '#5B95B5', text: '#FFFFFF' },
    ],
  },
  {
    title: 'AI, Image & Video',
    items: [
      { name: 'Real-ESRGAN', bg: '#191F4C', text: '#DED2D6' },
      { name: 'Practical-RIFE', bg: '#2A4C6A', text: '#DED2D6' },
      { name: 'CUDA', bg: '#367DA7', text: '#FFFFFF' },
      { name: 'NumPy', bg: '#5B95B5', text: '#FFFFFF' },
      { name: 'SciPy', bg: '#367DA7', text: '#FFFFFF' },
      { name: 'FFmpeg', bg: '#B0214F', text: '#FFFFFF' },
    ],
  },
  {
    title: 'Tools & Creative',
    items: [
      { name: 'Linux', bg: '#191F4C', text: '#B7A762' },
      { name: 'Git', bg: '#2A4C6A', text: '#FFFFFF' },
      { name: 'Figma', bg: '#B0214F', text: '#FFFFFF' },
      { name: 'OBS Studio', bg: '#2A4C6A', text: '#FFFFFF' },
      { name: 'Node.js', bg: '#367DA7', text: '#FFFFFF' },
      { name: 'Supabase', bg: '#2A4C6A', text: '#FFFFFF' },
    ],
  },
];

export const CREATIVE_POINTS = [
  {
    title: 'Fotografi & videografi',
    detail: 'framing, komposisi, pencahayaan, dan visual storytelling.',
  },
  {
    title: 'Media production',
    detail: 'pengalaman di tim media kreatif, khususnya sinematografi dan dokumentasi kegiatan.',
  },
  {
    title: 'Live streaming',
    detail: 'menggunakan OBS Studio untuk menyiapkan siaran dan berbagi cara penggunaannya dengan teman.',
  },
  {
    title: 'Graphic design & editing',
    detail: 'eksplorasi desain grafis, pengolahan foto, dan video editing.',
  },
];

export const EXPLORATION_FOCUS = [
  {
    icon: '🎮',
    focus: 'Game Development',
    goal: 'Mekanik, level, dan pengalaman bermain untuk Ancient Merchant.',
  },
  {
    icon: '🧠',
    focus: 'AI & Media Processing',
    goal: 'Peningkatan gambar, interpolasi video, dan pengolahan citra.',
  },
  {
    icon: '🌐',
    focus: 'Interactive Web',
    goal: 'Antarmuka yang responsif, ekspresif, dan menyenangkan digunakan.',
  },
  {
    icon: '🎨',
    focus: 'Creative Technology',
    goal: 'Memadukan coding dengan desain, animasi, fotografi, dan visual storytelling.',
  },
];

export const ALT_PROFILE_HIGHLIGHTS = [
  {
    name: 'Gantengs',
    desc: 'Juicing up low-res photos with AI power using Python & Real-ESRGAN.',
  },
  {
    name: 'Telegram Spy Bot',
    desc: 'A sneaky remote monitor with cam capture and system control via Telegram API.',
  },
  {
    name: 'FrameFlow',
    desc: 'Keeping creative workflows buttery smooth with custom visual processing.',
  },
  {
    name: 'IG Username Finder',
    desc: 'Multi-threaded beast with auto-IP reset to snag rare handles without getting ghosted by rate limits.',
  },
  {
    name: 'Automation Lab',
    desc: 'Crafting various Python scripts to make life easier and my system faster.',
  },
];

export const ALT_TECH_STACK = [
  'Python',
  'JavaScript',
  'HTML5',
  'CSS3',
  'Next.js',
  'Node.js',
  'OpenCV',
  'CUDA',
  'Nginx',
  'Firebase',
  'Affinity Designer',
  'SciPy',
  'TensorFlow',
  'NumPy',
  'PyTorch',
  'Matplotlib',
  'GitHub',
  'nVIDIA',
];
