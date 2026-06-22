import { Project, Achievement } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'f1-overtake',
    title: 'F1 Overtake',
    description: 'Website merchandise Formula 1 untuk tugas akhir mata kuliah Pemrograman Web, menampilkan tim balap, katalog produk, produk terlaris, dan alur belanja sederhana.',
    longDescription: 'F1 Overtake adalah website merchandise Formula 1 yang dibuat sebagai tugas akhir mata kuliah Pemrograman Web. Project ini dirancang untuk menampilkan daftar tim balap F1, katalog produk merchandise, produk terlaris, fitur pencarian, keranjang, serta alur masuk pengguna. Front-end dibangun menggunakan HTML, CSS, dan JavaScript, sedangkan sisi backend menggunakan Laravel untuk mendukung struktur aplikasi dan pengelolaan data.',
    category: 'Web',
    image: '/projects/f1-overtake.png',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Laravel'],
    links: {
      github: 'https://github.com/rezakzz/F1-Overtake'
    },
    featured: true
  }
];

export const ACHIEVEMENTS: Achievement[] = [];
