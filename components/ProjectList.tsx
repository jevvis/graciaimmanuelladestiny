'use client'

import { useLanguage } from '@/contexts/LanguageContext'

const palette = ['bg-blue-600', 'bg-blue-600', 'bg-sky-600', 'bg-indigo-600', 'bg-cyan-700', 'bg-purple-600', 'bg-amber-600', 'bg-sky-700']
const colorFor = (tech: string) => palette[tech.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length]

const projects = [
  {
    number: "01",
    title: { id: "Business Support Intern", en: "Business Support Intern" },
    description: { id: "Input data anggaran ABO, laporan dan grafik Excel, dokumentasi proyek, dan dukungan administrasi.", en: "ABO budget data entry, Excel reports and charts, project documentation, and administrative support." },
    framework: "PT PERTAMINA GEOTHERMAL ENERGY TBK, 2026",
    techStack: ["Excel", "Admin"],
  },
  {
    number: "02",
    title: { id: "Agen Asuransi Jiwa (Freelance)", en: "Freelance Life Insurance Agent" },
    description: { id: "Pengetahuan produk, penilaian kebutuhan nasabah, serta presentasi dan negosiasi dasar.", en: "Product knowledge, customer needs assessment, and basic presentation and negotiation." },
    framework: "ALLIANZ LIFE INDONESIA, 2024 — 2025",
    techStack: ["Customer", "CRM"],
  },
  {
    number: "03",
    title: { id: "Kasir & Asisten Toko", en: "Cashier & Store Assistant" },
    description: { id: "Transaksi tunai, kas harian, catatan penjualan, dan persediaan.", en: "Cash transactions, daily cash count, sales records, and inventory." },
    framework: "TOMOHON, 2016 — 2021",
    techStack: ["Cash", "Inventory"],
  },
  {
    number: "04",
    title: { id: "Rencana Bisnis BreakFree Zone", en: "BreakFree Zone Business Plan" },
    description: { id: "Konsep usaha hiburan terpadu: SWOT, pemasaran, operasional, dan proyeksi keuangan.", en: "Integrated entertainment concept: SWOT, marketing, operations, and financial projections." },
    framework: "UNIVERSITAS KLABAT, 2026",
    techStack: ["Finance", "Business"],
  },
  {
    number: "05",
    title: { id: "Talent Management: PT Sparkle Organizer", en: "Talent Management: PT Sparkle Organizer" },
    description: { id: "Studi kasus fiktif: anggaran tenaga kerja, kontrak, basis data talenta, dan rekrutmen.", en: "Fictional case study: workforce budget, contracts, talent database, and recruitment." },
    framework: "UNIVERSITAS KLABAT, 2026",
    techStack: ["HR", "Talent"],
  },
  {
    number: "06",
    title: { id: "Relawan Good Path North Sulawesi", en: "Good Path North Sulawesi Volunteer" },
    description: { id: "Kegiatan bersama anak di Panti Tunarungu Damai dan Rumah Asuh Mercyville.", en: "Activities with children at the Damai deaf care home and Mercyville foster home." },
    framework: "GOOD PATH, 2026",
    techStack: ["Volunteer", "Community"],
  },
]

export default function ProjectList() {
  const { lang } = useLanguage()
  const en = lang === 'en'

  return (
    <section id="technical" className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--muted)] mb-3">{en ? 'PORTFOLIO' : 'PORTOFOLIO'}</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-3">{en ? 'Experience, Projects & Volunteering' : 'Pengalaman, Proyek & Relawan'}</h2>
          <p className="text-[var(--muted)] text-sm max-w-lg">
            {en
              ? 'Work experience, academic projects, and volunteer activities.'
            : 'Pengalaman kerja, proyek akademik, dan kegiatan relawan.'}
          </p>
        </div>

        <div className="divide-y divide-[var(--card-border)]">
          {projects.map((project) => (
            <div
              key={project.number}
              className="group flex items-start gap-4 md:gap-8 py-6 hover:bg-[var(--card-bg)] hover:px-4 rounded-lg transition-all duration-300"
            >
              <span className="text-[var(--muted)] text-sm font-semibold mt-1 shrink-0 w-8 font-sans">{project.number}</span>

              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-base mb-1">{project.title[lang]}</h3>
                <p className="text-[var(--muted)] text-sm mb-2 leading-relaxed">{project.description[lang]}</p>
                <p className="text-[var(--muted)] text-xs tracking-wider uppercase mb-3 font-semibold">{project.framework}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className={`px-2.5 py-1 rounded-md text-white text-[10px] font-semibold tracking-wide ${colorFor(tech)}`}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-[var(--muted)] group-hover:text-[var(--foreground)] transition-colors mt-1 shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12l5 5l10 -10" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
