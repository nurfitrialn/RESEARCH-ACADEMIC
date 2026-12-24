import { useState } from "react";
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bell, BookOpen,
  BookMarked, Bot, ChartNoAxesColumnIncreasing, Check, ChevronDown,
  ChevronRight, CircleHelp, ClipboardList, FileCheck2, FileText, FlaskConical,
  FolderOpen, GraduationCap, House, Library, Menu, MessageCircle, PenLine,
  Plus, Search, Settings, ShieldCheck, Sparkles, Users, X, Quote,
} from "lucide-react";

type NavItem = { label: string; icon: typeof House; children?: string[] };

const navItems: NavItem[] = [
  { label: "Dashboard", icon: House },
  { label: "Literature Research", icon: Search },
  { label: "Workspace Academic", icon: GraduationCap, children: ["Disertasi", "Tesis", "Skripsi", "Jurnal Akademik", "Jurnal Independen"] },
  { label: "Metodologi", icon: FlaskConical, children: ["Metodologi Research", "Metode Analisis", "Pengolahan Data", "Desain Penelitian"] },
  { label: "Citation Manager", icon: Quote },
  { label: "My Library", icon: Library },
  { label: "Plagiarism Checker", icon: ShieldCheck },
];

const projects = [
  { title: "Tesis S2 Manajemen", subtitle: "Strategi Peningkatan Produktivitas Karyawan", progress: 65, icon: GraduationCap },
  { title: "Artikel Jurnal Akademik", subtitle: "Work Engagement dan Produktivitas", progress: 40, icon: FileText },
  { title: "Jurnal Independen", subtitle: "Analisis Manajemen SDM pada UMKM", progress: 80, icon: FlaskConical },
];

const activities = [
  { title: "Mengedit Bab II – Kajian Pustaka", detail: "Tesis S2 Manajemen", time: "Hari ini, 10:24", icon: FileText },
  { title: "Menambahkan 5 referensi baru", detail: "My Library", time: "Hari ini, 09:40", icon: Quote },
  { title: "Meninjau metode analisis SEM-PLS", detail: "Metodologi", time: "Kemarin, 16:20", icon: FlaskConical },
];

function App() {
  const [active, setActive] = useState("Dashboard");
  const [expanded, setExpanded] = useState<string[]>(["Workspace Academic", "Metodologi"]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const toggle = (label: string) => setExpanded((old) => old.includes(label) ? old.filter((x) => x !== label) : [...old, label]);

  return (
    <div className="app-shell">
      {mobileOpen && <button className="mobile-scrim" aria-label="Tutup menu" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><GraduationCap size={27} /></div>
          <div><strong>RESEARCH ACADEMIC</strong><span>Academic Research &<br /> Intelligence Platform</span></div>
          <button className="icon-button close-menu" onClick={() => setMobileOpen(false)} aria-label="Tutup"><X /></button>
        </div>
        <div className="nav-caption">MENU UTAMA</div>
        <nav>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isOpen = expanded.includes(item.label);
            const isActive = active === item.label;
            return <div className="nav-group" key={item.label}>
              <button className={`nav-link ${isActive ? "active" : ""}`} onClick={() => item.children ? toggle(item.label) : setActive(item.label)}>
                <Icon size={18} /><span>{item.label}</span>
                {item.children && (isOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />)}
              </button>
              {item.children && isOpen && <div className="subnav">{item.children.map((child) =>
                <button key={child} className={`subnav-link ${active === child ? "selected" : ""}`} onClick={() => { setActive(child); setMobileOpen(false); }}>{child}</button>
              )}</div>}
            </div>;
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="nav-caption">PREFERENSI</div>
          <button className="nav-link" onClick={() => setActive("Pengaturan")}><Settings size={18} /><span>Pengaturan</span></button>
          <button className="nav-link" onClick={() => setActive("Bantuan")}><CircleHelp size={18} /><span>Bantuan</span></button>
          <button className="ai-sidebar" onClick={() => setChatOpen(true)}><span className="ai-spark"><Sparkles size={20} /></span><span><strong>AI Assistant</strong><small>Asisten akademik Anda</small></span><ArrowUpRight size={17} /></button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Buka menu"><Menu /></button>
          <div className="global-search"><Search size={18} /><input placeholder="Cari literatur, dokumen, metode, atau fitur..." /></div>
          <button className="icon-button notification" aria-label="Notifikasi"><Bell size={19} /><i /></button>
          <div className="profile"><div className="avatar">N</div><div><strong>Nurfitria Laelannajah</strong><span>Workspace pribadi</span></div><ChevronDown size={16} /></div>
        </header>

        <div className="content">
          <section className="welcome-row">
            <div><div className="eyebrow">ACADEMIC RESEARCH WORKSPACE</div><h1>Selamat datang kembali 👋</h1><p>Kelola penelitian, kembangkan karya akademik, dan pantau progres Anda dalam satu tempat.</p></div>
            <button className="primary-button" onClick={() => setActive("Workspace Academic")}><Plus size={17} /> Proyek Baru</button>
          </section>

          <section className="metric-grid">
            <Metric icon={FolderOpen} label="Proyek Penelitian" value="5" note="Seluruh proyek" />
            <Metric icon={BookOpen} label="Referensi" value="248" note="Di koleksi Anda" />
            <Metric icon={FileText} label="Dokumen" value="36" note="Dokumen tersimpan" />
            <Metric icon={Quote} label="Sitasi" value="312" note="Dalam dokumen" />
            <Metric icon={Activity} label="Rata-rata progres" value="65%" note="Proyek aktif" />
          </section>

          <section className="quick-section panel">
            <div className="section-heading"><div><h2>Akses Cepat</h2><p>Mulai pekerjaan akademik Anda</p></div><button className="text-button" onClick={() => setActive("Literature Research")}>Lihat semua fitur <ArrowRight size={15} /></button></div>
            <div className="quick-grid">
              <Quick icon={Search} label="Cari Literatur" onClick={() => setActive("Literature Research")} />
              <Quick icon={PenLine} label="Tulis Karya" onClick={() => setActive("Workspace Academic")} />
              <Quick icon={FlaskConical} label="Metodologi" onClick={() => setActive("Metodologi")} />
              <Quick icon={Quote} label="Kelola Sitasi" onClick={() => setActive("Citation Manager")} />
              <Quick icon={Sparkles} label="AI Assistant" onClick={() => setChatOpen(true)} />
              <Quick icon={ShieldCheck} label="Cek Plagiarisme" onClick={() => setActive("Plagiarism Checker")} />
              <Quick icon={Library} label="Buka Library" onClick={() => setActive("My Library")} />
            </div>
          </section>

          <section className="dashboard-grid">
            <div className="panel projects-panel">
              <div className="section-heading"><div><h2>Proyek Penelitian Saya</h2><p>Ringkasan pekerjaan yang sedang berjalan</p></div><button className="small-primary" onClick={() => setActive("Workspace Academic")}><Plus size={15} /> Buat Proyek</button></div>
              <div className="project-list">{projects.map((project) => { const Icon = project.icon; return <div className="project-row" key={project.title}><div className="project-icon"><Icon size={19} /></div><div className="project-info"><strong>{project.title}</strong><span>{project.subtitle}</span></div><div className="progress-wrap"><div className="progress-track"><i style={{ width: `${project.progress}%` }} /></div><b>{project.progress}%</b></div><button className="more-button" aria-label={`Opsi ${project.title}`}>···</button></div>; })}</div>
              <button className="text-button bottom-link" onClick={() => setActive("Workspace Academic")}>Lihat semua proyek <ArrowRight size={15} /></button>
            </div>

            <div className="panel activity-panel">
              <div className="section-heading"><div><h2>Aktivitas Terbaru</h2><p>Jejak aktivitas penelitian</p></div><button className="icon-button" aria-label="Aktivitas"><ClipboardList size={18} /></button></div>
              <div className="activity-list">{activities.map((item) => { const Icon = item.icon; return <div className="activity-row" key={item.title}><div className="activity-icon"><Icon size={17} /></div><div className="activity-info"><strong>{item.title}</strong><span>{item.detail}</span></div><time>{item.time}</time></div>; })}</div>
            </div>

            <div className="right-stack">
              <div className="ai-card"><div className="ai-card-top"><div className="ai-orb"><Bot size={27} /></div><div><span className="eyebrow">YOUR RESEARCH COMPANION</span><h2>AI Assistant</h2></div></div><p>Teman berpikir untuk membantu menulis, memahami literatur, dan mengembangkan penelitian.</p><button className="ai-button" onClick={() => setChatOpen(true)}>Mulai percakapan <ArrowRight size={16} /></button></div>
              <div className="panel recommendation"><div className="section-heading"><div><h2>Rekomendasi Berikutnya</h2><p>Langkah yang bisa Anda lakukan</p></div><Sparkles size={18} /></div><div className="todo"><span className="todo-check"><Check size={13} /></span><span>Selesaikan tinjauan pustaka</span></div><div className="todo"><span className="todo-empty" /><span>Perbarui referensi penelitian</span></div><div className="todo"><span className="todo-empty" /><span>Tinjau konsistensi metodologi</span></div></div>
            </div>
          </section>
          <footer>© 2026 Research Academic <span>Research. Analyze. Write. Publish.</span></footer>
        </div>
      </main>

      {chatOpen && <div className="chat-overlay" role="dialog" aria-modal="true" aria-label="AI Assistant"><div className="chat-panel"><div className="chat-header"><div className="ai-orb"><Bot size={22} /></div><div><strong>AI Assistant</strong><span>Asisten akademik Research Academic</span></div><button className="icon-button" onClick={() => setChatOpen(false)} aria-label="Tutup chat"><X /></button></div><div className="chat-body"><div className="chat-welcome"><Sparkles size={27} /><h3>Apa yang sedang Anda teliti?</h3><p>AI Assistant akan membantu berdasarkan konteks proyek dan referensi yang Anda pilih.</p></div><div className="suggestion">Bantu saya menyusun kerangka kajian pustaka</div><div className="suggestion">Jelaskan perbedaan SEM-PLS dan regresi</div></div><div className="chat-input"><input placeholder="Tulis pertanyaan akademik..." disabled /><button disabled><ArrowRight size={17} /></button></div><small className="chat-note">Tampilan awal. Koneksi model AI akan diaktifkan setelah konfigurasi penyedia AI.</small></div></div>}
    </div>
  );
}

function Metric({ icon: Icon, label, value, note }: { icon: typeof House; label: string; value: string; note: string }) {
  return <div className="metric-card"><div className="metric-icon"><Icon size={19} /></div><div><span>{label}</span><strong>{value}</strong><small>{note}</small></div></div>;
}
function Quick({ icon: Icon, label, onClick }: { icon: typeof House; label: string; onClick: () => void }) {
  return <button className="quick-item" onClick={onClick}><span><Icon size={21} /></span><strong>{label}</strong></button>;
}

export default App;
