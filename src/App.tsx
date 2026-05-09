/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";
import { 
  BookOpen, 
  ChevronRight, 
  ExternalLink, 
  Mail, 
  MapPin, 
  Search, 
  Send, 
  Sparkles, 
  User, 
  Award,
  Library,
  Cpu,
  BarChart3,
  Github
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useRef } from "react";

// Types
interface Publication {
  id: string;
  title: string;
  year: number;
  journal: string;
  citations: number;
  url: string;
}

// Initial Data
const INITIAL_PUBLICATIONS: Publication[] = [
  {
    id: "1",
    title: "Implementasi AI dalam Optimalisasi Pelayanan Publik di Pemerintahan Daerah",
    year: 2024,
    journal: "Jurnal Administrasi Publik Indonesia",
    citations: 12,
    url: "#",
  },
  {
    id: "2",
    title: "Analisis Sentimen Masyarakat terhadap Kebijakan Digitalisasi Desa menggunakan NLP",
    year: 2023,
    journal: "International Journal of Governance and Technology",
    citations: 8,
    url: "#",
  },
  {
    id: "3",
    title: "Efisiensi Birokrasi melalui Automasi Proses Berbasis Machine Learning",
    year: 2023,
    journal: "Teknologi Informasi Pemerintah",
    citations: 15,
    url: "#",
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("all");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiSummary, setAiSummary] = useState("");
  const researchFocusRef = useRef<HTMLTextAreaElement>(null);

  const summarizeFocus = async () => {
    const text = researchFocusRef.current?.value;
    if (!text) return;

    setAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Sebagai asisten profesional, ringkaslah fokus penelitian PNS berikut dengan nada profesional dan visioner dalam Bahasa Indonesia. Fokus pada bagaimana hal ini berdampak pada pelayanan publik: "${text}"`,
      });
      setAiSummary(response.text || "Gagal mendapatkan ringkasan.");
    } catch (error) {
      console.error("AI Error:", error);
      setAiSummary("Terjadi kesalahan saat memproses data AI.");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-card border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg tech-gradient flex items-center justify-center text-white shadow-lg">
              <Cpu size={18} />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">PNS<span className="text-blue-600">AI</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#home" className="hover:text-blue-600 transition-colors">Beranda</a>
            <a href="#about" className="hover:text-blue-600 transition-colors">Tentang</a>
            <a href="#research" className="hover:text-blue-600 transition-colors">Riset</a>
            <a href="#ai" className="hover:text-blue-600 transition-colors">Fitur AI</a>
            <a href="#contact" className="px-4 py-2 rounded-full tech-gradient text-white shadow-md hover:shadow-lg transition-all active:scale-95">Kontak</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 md:pt-48 md:pb-32 px-4 bg-gradient-to-b from-blue-50/50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest">
              <Sparkles size={14} />
              Transformasi Digital Birokrasi
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] tracking-tight">
              Inovasi <span className="text-tech">Pelayanan Publik</span> Melalui Kecerdasan Buatan.
            </h1>
            <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
              Saya adalah Pegawai Negeri Sipil yang berdedikasi untuk mengintegrasikan teknologi AI
              demi efisiensi birokrasi dan peningkatan kualitas layanan bagi masyarakat.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a href="#research" className="flex items-center gap-2 px-8 py-4 rounded-xl tech-gradient text-white font-bold shadow-xl shadow-blue-200 hover:-translate-y-1 transition-all">
                Lihat Riset Saya <ChevronRight size={18} />
              </a>
              <a href="#about" className="px-8 py-4 rounded-xl border border-gray-200 bg-white text-gray-700 font-bold hover:bg-gray-50 transition-all">
                Pelajari Lebih Lanjut
              </a>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="flex-1 relative"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute -inset-4 bg-blue-200/50 rounded-3xl blur-3xl -z-10 animate-pulse"></div>
              <img 
                src="https://picsum.photos/seed/pns-pro/800/800" 
                alt="Professional PNS" 
                className="w-full h-full object-cover rounded-3xl shadow-2xl border-8 border-white"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 -right-6 p-6 glass-card rounded-2xl shadow-xl flex items-center gap-4 animate-bounce-slow">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                  <BarChart3 size={24} />
                </div>
                <div>
                  <div className="text-2xl font-bold">15+</div>
                  <div className="text-xs text-gray-500 font-medium">Publikasi Riset</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats / Organizations */}
      <section className="py-12 border-y border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center gap-2 font-display font-bold text-xl">KEMENPANRB</div>
          <div className="flex items-center gap-2 font-display font-bold text-xl">BRIN</div>
          <div className="flex items-center gap-2 font-display font-bold text-xl">BKN RI</div>
          <div className="flex items-center gap-2 font-display font-bold text-xl">KEMENKOMINFO</div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest">Tentang Saya</h2>
              <h3 className="text-4xl font-display font-bold leading-tight">Mewujudkan Birokrasi 4.0 yang Adaptif dan Inovatif.</h3>
            </div>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Selama lebih dari 8 tahun berkarier di pemerintahan, saya telah melihat tantangan birokrasi dari berbagai sudut pandang. Fokus utama saya adalah bagaimana teknologi canggih seperti AI dan Data Analytics dapat membantu kita bekerja lebih cerdas, bukan lebih keras.
              </p>
              <p>
                Saya percaya bahwa PNS modern bukan hanya pelaksana kebijakan, tetapi juga perancang solusi berbasis data yang berkelanjutan.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
                <Award className="text-blue-600 mb-4" size={32} />
                <h4 className="font-bold mb-1">Keahlian AI</h4>
                <p className="text-sm text-gray-500">NLP & Predictice Analytics dalam sektor publik.</p>
              </div>
              <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
                <Library className="text-blue-600 mb-4" size={32} />
                <h4 className="font-bold mb-1">Riset Kebijakan</h4>
                <p className="text-sm text-gray-500">Integrasi bukti ilmiah dalam pengambilan keputusan.</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://picsum.photos/seed/office1/600/800" alt="Office Work" className="rounded-2xl h-80 w-full object-cover shadow-lg" referrerPolicy="no-referrer" />
            <img src="https://picsum.photos/seed/office2/600/800" alt="Consultation" className="rounded-2xl h-80 w-full object-cover shadow-lg mt-12" referrerPolicy="no-referrer" />
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section id="research" className="py-24 px-4 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/10 blur-[100px] -z-10"></div>
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="space-y-4 max-w-2xl">
              <h2 className="text-sm font-bold text-blue-400 uppercase tracking-widest text">Publikasi Riset & Google Scholar</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold leading-tight">Kontribusi Akademik untuk Bangsa.</h3>
            </div>
            <a 
              href="https://scholar.google.com" 
              target="_blank" 
              className="flex items-center gap-3 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center">
                <Search size={20} />
              </div>
              <div>
                <div className="text-xs text-blue-400 font-bold uppercase tracking-tight">View Profile</div>
                <div className="text-sm font-bold">Google Scholar Portfolio</div>
              </div>
              <ExternalLink size={16} className="text-white/40 group-hover:text-white transition-colors" />
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {INITIAL_PUBLICATIONS.map((pub, idx) => (
              <motion.div 
                key={pub.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-blue-500/50 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-bold">{pub.year}</span>
                    <BookOpen size={20} className="text-white/20 group-hover:text-blue-500 transition-colors" />
                  </div>
                  <h4 className="text-xl font-bold leading-snug group-hover:text-blue-400 transition-colors">{pub.title}</h4>
                  <p className="text-sm text-gray-400 italic">{pub.journal}</p>
                </div>
                <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                  <div className="text-sm">
                    <span className="text-2xl font-bold">{pub.citations}</span>
                    <span className="text-gray-500 ml-2">Citations</span>
                  </div>
                  <a href={pub.url} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-500 transition-all">
                    <ChevronRight size={18} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Feature Section */}
      <section id="ai" className="py-24 px-4 bg-white">
        <div className="max-w-4xl mx-auto space-y-12 text-center">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 p-1 pr-4 rounded-full bg-blue-50 border border-blue-100">
              <span className="w-8 h-8 rounded-full tech-gradient flex items-center justify-center text-white">
                <Sparkles size={16} />
              </span>
              <span className="text-xs font-bold text-blue-700 tracking-tight">AI EXPERIMENTAL LAB</span>
            </div>
            <h2 className="text-4xl font-display font-bold">Ringkaskan Visi Riset Anda</h2>
            <p className="text-gray-600">Gunakan model Gemini AI untuk merangkum fokus penelitian atau ide inovasi pelayanan publik Anda secara profesional.</p>
          </div>

          <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 shadow-sm text-left space-y-6">
            <textarea 
              ref={researchFocusRef}
              rows={4}
              placeholder="Masukkan abstrak penelitian atau draf inovasi Anda di sini... (Contoh: Pengembangan chatbot untuk pendaftaran perizinan UMKM otomatis)"
              className="w-full p-6 rounded-2xl bg-white border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none font-medium"
            />
            <button 
              onClick={summarizeFocus}
              disabled={aiLoading}
              className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl tech-gradient text-white font-bold shadow-lg shadow-blue-100 hover:shadow-blue-200 disabled:opacity-50 transition-all"
            >
              {aiLoading ? (
                <>
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                    <BarChart3 size={20} />
                  </motion.div>
                  Menganalisis...
                </>
              ) : (
                <>
                  <BarChart3 size={20} />
                  Generate Ringkasan Profesional
                </>
              )}
            </button>

            <AnimatePresence>
              {aiSummary && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 rounded-2xl bg-blue-50 border border-blue-100 space-y-3"
                >
                  <div className="flex items-center gap-2 text-blue-700 font-bold text-sm uppercase tracking-widest">
                    <Award size={16} /> Hasil Analisis AI
                  </div>
                  <p className="text-blue-900 leading-relaxed font-semibold italic">"{aiSummary}"</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 bg-slate-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest">Hubungi Saya</h2>
              <h3 className="text-4xl font-display font-bold">Mari Berkolaborasi untuk Indonesia yang Lebih Maju.</h3>
            </div>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-blue-600 shadow-sm">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="font-bold">Email</div>
                  <div className="text-gray-500">nako.perindag@pemerintah.go.id</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-blue-600 shadow-sm">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="font-bold">Kantor</div>
                  <div className="text-gray-500">Jakarta Pusat, DKI Jakarta</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-blue-600 shadow-sm">
                  <User size={24} />
                </div>
                <div>
                  <div className="font-bold">Media Sosial</div>
                  <div className="flex gap-4 mt-2">
                    <a href="#" className="w-10 h-10 rounded-lg bg-gray-200 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all"><Github size={20} /></a>
                    <a href="#" className="w-10 h-10 rounded-lg bg-gray-200 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all"><ExternalLink size={20} /></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="p-10 rounded-[2.5rem] bg-white border border-gray-100 shadow-2xl shadow-blue-50 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Nama Lengkap</label>
                <input type="text" className="w-full p-4 rounded-xl bg-gray-50 border border-gray-100 focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Instansi</label>
                <input type="text" className="w-full p-4 rounded-xl bg-gray-50 border border-gray-100 focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all outline-none" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Subjek</label>
              <input type="text" className="w-full p-4 rounded-xl bg-gray-50 border border-gray-100 focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Pesan</label>
              <textarea rows={4} className="w-full p-4 rounded-xl bg-gray-50 border border-gray-100 focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all outline-none resize-none" />
            </div>
            <button className="w-full flex items-center justify-center gap-2 py-4 rounded-xl tech-gradient text-white font-bold shadow-lg hover:shadow-xl transition-all">
              <Send size={18} /> Kirim Pesan
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg tech-gradient flex items-center justify-center text-white">
              <Cpu size={18} />
            </div>
            <span className="font-display font-bold text-lg">PNS<span className="text-blue-600">AI</span></span>
          </div>
          <div className="text-sm text-gray-500">
            © {new Date().getFullYear()} PNS Professional Portfolio. Bangga Melayani Bangsa.
          </div>
          <div className="flex gap-4">
            <a href="#" className="p-2 text-gray-400 hover:text-blue-600"><Github size={20} /></a>
            <a href="#" className="p-2 text-gray-400 hover:text-blue-600"><ExternalLink size={20} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
