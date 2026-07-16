import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Star, ShieldCheck, Heart, Flame, Package, TrendingUp, BadgeCheck, BellRing, CheckCircle2, AlertTriangle } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import heroImg from "@assets/sambal_dengan_nasi_1778829488068.jpeg";
import closeupImg from "@assets/sambal_teri_extreme_close_up_1778829488067.jpeg";
import jarImg from "@assets/Pertahankan_botolnya__obsidian_pantri__ini,_202605151403_1778829488068.jpeg";
import logoImg from "@assets/obsidian_pantri_logo_1778833348005.png";
import bundle1Img from "@assets/bundle_1.png";
import bundle2Img from "@assets/2_jar_bundle_1778830260777.jpeg";
import bundle3Img from "@assets/3_jar_bundle_1778830260778.jpeg";
import bundle1HeroImg from "@assets/1_jar_bundle_1778831226234.jpeg";
import jaguarImg from "@assets/sambal_teri_with_jaguar_1778832770520.jpeg";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
};

const WA_NUMBER = "6283153437044";

const bundles = [
  {
    id: "single",
    label: "1 Botol",
    qty: 1,
    price: 39000,
    originalPrice: 45000,
    perBottle: 39000,
    badge: null as string | null,
    desc: "Coba rasa otentik untuk makan praktis.",
    highlight: false,
    img: bundle1HeroImg,
  },
  {
    id: "double",
    label: "2 Botol",
    qty: 2,
    price: 75000,
    originalPrice: 85000,
    perBottle: 37500,
    badge: "TERLARIS",
    desc: "Lebih hemat, pas untuk lauk keluarga.",
    highlight: true,
    img: bundle2Img,
  },
  {
    id: "trio",
    label: "3 Botol",
    qty: 3,
    price: 109000,
    originalPrice: 125000,
    perBottle: 36333,
    badge: "HEMAT MAKSIMAL",
    desc: "Stok aman, harga per botol termurah.",
    highlight: false,
    img: bundle3Img,
  },
];

const problemPoints = [
  { icon: <Package size={18} />, title: "Teri Nasi Melimpah", desc: "Setiap botol penuh teri nasi pilihan, bukan cuma bumbu." },
  { icon: <ShieldCheck size={18} />, title: "Minyak Tidak Rembes", desc: "Pakai induction sealer — tutup rapat, anti bocor." },
  { icon: <CheckCircle2 size={18} />, title: "Teri Selalu Renyah", desc: "Diproses khusus agar tidak keras atau alot." },
  { icon: <Flame size={18} />, title: "Rasa Sesuai Ekspektasi", desc: "Pedas-nya tidak tanggung, gurih tetap seimbang." },
  { icon: <Package size={18} />, title: "Isi Lebih Berasa", desc: "Buat yang bilang mahal tapi dikit — isinya memang bikin puas." },
  { icon: <TrendingUp size={18} />, title: "Pengiriman Cepat", desc: "Diproses hari yang sama, tidak nunggu lama." },
];

const buyerPool = [
  { name: "Fitri H.", area: "Medan Kota" },
  { name: "Salmiah", area: "Medan Timur" },
  { name: "Dewi R.", area: "Helvetia" },
  { name: "Nurul A.", area: "Binjai" },
  { name: "Marlina S.", area: "Sunggal" },
  { name: "Hasanah", area: "Deli Serdang" },
  { name: "Syarifah", area: "Medan Denai" },
  { name: "Tiara D.", area: "Lubuk Pakam" },
  { name: "Rini M.", area: "P. Siantar" },
  { name: "Aisyah", area: "Tebing Tinggi" },
  { name: "Rosmaini", area: "Medan Timur" },
  { name: "Mardiah", area: "Sunggal" },
  { name: "Sari N.", area: "Binjai" },
  { name: "Delima", area: "Helvetia" },
  { name: "Yanti P.", area: "Medan Kota" },
  { name: "Hani R.", area: "Deli Serdang" },
  { name: "Lisnawati", area: "Medan Johor" },
  { name: "Endang S.", area: "Medan Tembung" },
  { name: "Sri W.", area: "Medan Baru" },
  { name: "Sulastri", area: "Medan Selayang" },
];
const bundlePurchased = ["2 botol", "2 botol", "3 botol", "1 botol", "2 botol"];

function formatRupiah(n: number) {
  return "Rp " + n.toLocaleString("id-ID");
}

function useBatchStock() {
  const compute = useCallback(() => {
    const BATCH_HOURS = 168;
    const START_STOCK = 24;
    const DECREMENT_EVERY_HOURS = 4.5;

    const weekKey = (() => {
      const d = new Date();
      const day = d.getDay();
      const diff = day === 0 ? -6 : 1 - day;
      const mon = new Date(d);
      mon.setDate(d.getDate() + diff);
      mon.setHours(0, 0, 0, 0);
      return `obs_batch_${mon.getTime()}`;
    })();

    let batchStart: number;
    const stored = localStorage.getItem(weekKey);
    if (stored) {
      batchStart = JSON.parse(stored).start;
    } else {
      batchStart = Date.now() - Math.random() * 4 * 3600 * 1000;
      localStorage.setItem(weekKey, JSON.stringify({ start: batchStart }));
    }

    const hoursElapsed = (Date.now() - batchStart) / 3600000;
    const hoursLeft = Math.max(0, BATCH_HOURS - hoursElapsed);
    const used = Math.floor(hoursElapsed / DECREMENT_EVERY_HOURS);
    const stock = Math.max(4, START_STOCK - used);
    const daysLeft = Math.ceil(hoursLeft / 24);
    return { stock, daysLeft };
  }, []);

  const [state, setState] = useState(compute);
  useEffect(() => {
    const id = setInterval(() => setState(compute()), 60 * 1000);
    return () => clearInterval(id);
  }, [compute]);
  return state;
}

function PurchaseToast({ name, area, bundle, onDone }: { name: string; area: string; bundle: string; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 4800);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.96 }}
      transition={{ duration: 0.28 }}
      className="bg-card border border-border shadow-2xl rounded-2xl px-4 py-3 flex items-center gap-3 w-72"
    >
      <div className="w-8 h-8 rounded-full bg-primary/15 border border-primary/25 flex items-center justify-center shrink-0">
        <BellRing size={14} className="text-primary" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-foreground leading-tight">{name} · {area}</p>
        <p className="text-xs text-muted-foreground mt-0.5">baru beli <span className="text-primary font-semibold">{bundle}</span></p>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [selectedBundle, setSelectedBundle] = useState("double");
  const { stock, daysLeft } = useBatchStock();
  const [toast, setToast] = useState<{ name: string; area: string; bundle: string } | null>(null);
  const [toastIdx, setToastIdx] = useState(0);

  const handleWhatsApp = (bundleId?: string) => {
    const id = bundleId ?? selectedBundle;
    const bundle = bundles.find(b => b.id === id);
    const msg = bundle
      ? `Halo Obsidian Pantri! Saya mau pesan *Sambal Teri Medan - ${bundle.label}* seharga *${formatRupiah(bundle.price)}*. Bisa diproses?`
      : "Halo Obsidian Pantri! Saya mau pesan Sambal Teri Medan.";

    const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

    if (window.fbq) {
      window.fbq("track", "Lead", {
        content_name: bundle?.label ?? "Sambal Teri Medan",
      });
      // Wait 300 ms so the Pixel beacon has time to leave the browser
      // before we open WhatsApp and shift browser focus.
      setTimeout(() => window.open(waUrl, "_blank"), 300);
    } else {
      // Fallback: Pixel not loaded yet (e.g. slow connection), open immediately
      window.open(waUrl, "_blank");
    }
  };

  useEffect(() => {
    let idx = 0;
    const showNext = () => {
      const buyer = buyerPool[idx % buyerPool.length];
      const bundle = bundlePurchased[idx % bundlePurchased.length];
      setToast({ name: buyer.name, area: buyer.area, bundle });
      setToastIdx(prev => prev + 1);
      idx++;
    };
    const first = setTimeout(showNext, 7000);
    let interval: ReturnType<typeof setInterval>;
    const setup = setTimeout(() => { interval = setInterval(showNext, 19000); }, 7500);
    return () => { clearTimeout(first); clearTimeout(setup); clearInterval(interval); };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-x-hidden pb-20 md:pb-0">
      {/* Sticky bottom CTA bar — mobile only */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
        <div className="bg-card/95 backdrop-blur-md border-t border-border px-4 py-3 flex items-center gap-3 shadow-2xl">
          <div className="flex-1 min-w-0">
            <p className="text-[11px] text-muted-foreground leading-none mb-0.5">Paket 2 Botol (Terlaris)</p>
            <div className="flex items-baseline gap-1.5">
              <span className="font-bold text-base text-foreground">Rp 75.000</span>
              <span className="text-muted-foreground line-through text-xs">Rp 85.000</span>
            </div>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => handleWhatsApp("double")}
            data-testid="button-floating-wa"
            className="bg-primary active:bg-primary/85 text-primary-foreground rounded-xl px-5 py-3 font-bold text-sm flex items-center gap-2 shadow-lg shadow-primary/20 shrink-0"
          >
            <MessageCircle size={18} />
            Pesan WA
          </motion.button>
        </div>
      </div>

      <div className="fixed left-3 bottom-3 z-50 md:left-4 md:bottom-4">
        <AnimatePresence>
          {toast && (
            <PurchaseToast key={toastIdx} name={toast.name} area={toast.area} bundle={toast.bundle} onDone={() => setToast(null)} />
          )}
        </AnimatePresence>
      </div>

      <div className="sticky top-0 z-40 bg-card border-b border-border py-2.5 px-4">
        <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-medium flex-wrap">
          <AlertTriangle size={13} className="text-primary shrink-0" />
          <span className="text-foreground/80">Khusus Area Medan:</span>
          <span className="font-bold text-primary">FREE Ongkir &lt; 8km &amp; Subsidi Ongkir</span>
          <span className="text-foreground/30 hidden sm:inline">—</span>
          <span className="hidden sm:inline text-muted-foreground">Sisa {stock} botol batch ini!</span>
        </div>
      </div>

      <section className="relative min-h-[100svh] flex items-end pb-12 sm:items-center sm:pb-0 sm:min-h-[90vh] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 z-10" style={{ background: "linear-gradient(to top, hsl(220 13% 7%) 25%, hsl(220 13% 7% / 0.48) 55%, hsl(220 13% 7% / 0.16) 100%)" }} />
          <div className="absolute inset-0 z-10 hidden sm:block" style={{ background: "linear-gradient(to right, hsl(220 13% 7%) 25%, hsl(220 13% 7% / 0.42) 55%, transparent 100%)" }} />
          <img src={heroImg} alt="Sambal Teri Medan Obsidian Pantri dengan nasi putih" className="w-full h-full object-cover object-center" fetchPriority="high" decoding="async" />
        </div>
        <div className="container mx-auto px-5 relative z-20 w-full">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-lg">
            <motion.div variants={fadeInUp} className="flex items-center gap-2.5 mb-5">
              <img
                src={logoImg}
                alt="Obsidian Pantri logo"
                className="w-8 h-8"
                style={{ filter: "none" }}
              />
              <span className="text-primary font-bold text-xs uppercase tracking-[0.18em]">Obsidian Pantri — Asli Medan</span>
            </motion.div>
            <motion.h1 variants={fadeInUp} className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold leading-[1.05] mb-4 text-foreground">
              Sambal Teri<br />Medan
              <span className="text-primary italic block">yang Bikin Nagih.</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-sm sm:text-base text-foreground/65 mb-5 max-w-sm leading-relaxed">
              Pedas nampol, gurih meresap, tanpa MSG, tanpa pengawet. Satu sendok bikin nasi habis.
            </motion.p>
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 bg-primary/12 border border-primary/30 text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse shrink-0" />
              Sisa {stock} botol dari batch minggu ini
            </motion.div>
            <motion.div variants={fadeInUp} className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => handleWhatsApp("double")}
                data-testid="button-hero-wa"
                className="bg-primary active:bg-primary/85 text-primary-foreground px-6 py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2.5 shadow-lg shadow-primary/20 transition-colors w-full sm:w-auto"
              >
                <MessageCircle size={20} />
                Pesan via WhatsApp
              </button>
              <a
                href="#bundel"
                data-testid="link-lihat-bundel"
                className="bg-white/8 border border-white/15 text-foreground px-6 py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 transition-colors w-full sm:w-auto hover:bg-white/12 hover:border-white/25"
              >
                Lihat Harga Bundel
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-card">
        <div className="container mx-auto px-5">
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={fadeInUp} className="w-full md:flex-1">
              <div className="relative max-w-sm mx-auto md:max-w-none">
                <div className="absolute -inset-3 bg-transparent rounded-3xl transform rotate-2 -z-10" />
                <img src={closeupImg} alt="Sambal Teri Medan Obsidian Pantri — close-up" className="w-full rounded-2xl shadow-2xl object-cover aspect-square" loading="lazy" decoding="async" />
                <div className="absolute -bottom-4 -right-3 bg-card border border-border px-4 py-2.5 rounded-xl shadow-xl">
                  <p className="font-serif font-bold text-primary text-base leading-none">100% Homemade</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">Tanpa bahan pengawet</p>
                </div>
              </div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={staggerContainer} className="w-full md:flex-1">
              <motion.h2 variants={fadeInUp} className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-foreground">Bukan Sambal Biasa.</motion.h2>
              <motion.div variants={fadeInUp} className="w-14 h-1 bg-primary mb-6 rounded-full" />
              <motion.p variants={fadeInUp} className="text-sm sm:text-base text-muted-foreground mb-4 leading-relaxed">
                Obsidian Pantri lahir dari cinta terhadap masakan rumahan Medan yang jujur dan berani. Sambal Teri Medan kami dibuat dari ikan teri nasi segar pilihan dan cabai rawit merah yang dipilih satu per satu.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-sm sm:text-base text-muted-foreground mb-7 leading-relaxed">
                Dimasak dengan api kecil selama berjam-jam hingga bumbu meresap sempurna. Gurih yang dalam, pedas yang nikmat, aroma yang menggugah — seperti masakan Ibu di hari Minggu.
              </motion.p>
              <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-4">
                {[
                  { icon: <ShieldCheck size={16} />, title: "Tanpa Pengawet", desc: "Aman setiap hari." },
                  { icon: <Heart size={16} />, title: "Tanpa MSG", desc: "Gurih alami teri." },
                  { icon: <Flame size={16} />, title: "Resep Asli Medan", desc: "Khas Sumatera Utara." },
                  { icon: <Package size={16} />, title: "Packing Aman", desc: "Induction sealed." },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-primary/15 flex items-center justify-center shrink-0 text-primary mt-0.5">{item.icon}</div>
                    <div>
                      <h4 className="font-bold text-xs text-foreground">{item.title}</h4>
                      <p className="text-[11px] text-muted-foreground mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Jar image — full bleed, no text overlay */}
      <section className="relative overflow-hidden" style={{ height: "56vw", maxHeight: 500, minHeight: 260 }}>
        <img src={jarImg} alt="Obsidian Pantri Sambal Teri Medan — produk asli" className="w-full h-full object-cover object-center" loading="lazy" decoding="async" />
        <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to bottom, hsl(220 13% 7% / 0.18) 0%, transparent 30%, transparent 60%, hsl(220 13% 7%) 100%)" }} />
      </section>

      {/* Dimasak dengan Cinta — text section on dark bg */}
      <section className="pt-5 pb-12 sm:pt-10 sm:pb-16 bg-background">
        <div className="container mx-auto px-5 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={staggerContainer} className="max-w-2xl mx-auto">
            <motion.div variants={fadeInUp} className="flex justify-center mb-5">
              <img src={logoImg} alt="Obsidian Pantri" className="w-12 h-12" style={{ filter: "none" }} />
            </motion.div>
            <motion.h2 variants={fadeInUp} className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-5 text-foreground">
              Dimasak dengan Cinta,<br className="hidden sm:block" /> Diaduk Penuh Kesabaran.
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-sm sm:text-base text-foreground/60 mb-8 leading-relaxed">
              Proses kami tidak bisa diburu-buru. Api kecil, adukan konstan, hingga warna berubah menjadi merah gelap kecoklatan yang khas.
            </motion.p>
            <motion.button variants={fadeInUp} onClick={() => handleWhatsApp("double")} data-testid="button-process-wa"
              className="bg-primary active:bg-primary/85 text-primary-foreground px-7 py-4 rounded-2xl font-bold text-base shadow-xl w-full sm:w-auto">
              Cobain Sekarang
            </motion.button>
          </motion.div>
        </div>
      </section>

      <section id="bundel" className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-5">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="bg-card border border-primary/25 rounded-2xl px-5 py-4 mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertTriangle size={20} className="text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-foreground text-sm">Stok Batch Minggu Ini Hampir Habis</p>
                <p className="text-xs text-muted-foreground mt-0.5">Sisa <strong className="text-primary">{stock} botol</strong> — batch berikutnya baru tersedia {daysLeft} hari lagi.</p>
              </div>
            </div>
            <div className="w-full sm:w-48 shrink-0">
              <div className="flex justify-between text-[11px] text-muted-foreground mb-1.5">
                <span>0</span>
                <span className="font-bold text-primary">{stock} tersisa</span>
                <span>24</span>
              </div>
              <div className="h-1.5 bg-border rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${(stock / 24) * 100}%` }} />
              </div>
            </div>
          </motion.div>

          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-2">Pilih Paket, Makin Hemat</h2>
            <p className="text-sm text-muted-foreground max-w-xs mx-auto sm:max-w-xl">Satuan tetap enak, bundel bikin dompet lebih senang.</p>
          </div>

          <div className="flex flex-col sm:grid sm:grid-cols-3 gap-4 sm:gap-6 items-start">
            {bundles.map((bundle, index) => {
              const isSelected = selectedBundle === bundle.id;
              return (
                <motion.div
                  key={bundle.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  onClick={() => setSelectedBundle(bundle.id)}
                  data-testid={`card-bundle-${bundle.id}`}
                  className={`relative rounded-2xl border-2 cursor-pointer transition-all duration-200
                    ${bundle.highlight
                      ? "border-primary bg-accent shadow-xl shadow-primary/10 sm:scale-[1.03]"
                      : isSelected
                      ? "border-primary/40 bg-card shadow-md"
                      : "border-border bg-card hover:border-primary/25"
                    }`}
                >
                  {bundle.badge && (
                    <div className={`absolute -top-3 left-4 px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider
                      ${bundle.highlight ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>
                      {bundle.badge}
                    </div>
                  )}
                  <div className="flex sm:block p-4 sm:p-6 gap-4">
                    <div className="w-24 shrink-0 sm:w-auto sm:mb-4 rounded-xl overflow-hidden bg-muted/40">
                      <img src={bundle.img} alt={`Paket ${bundle.label}`} className="w-full h-24 sm:h-36 object-cover" loading="lazy" decoding="async" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif text-xl sm:text-2xl font-bold mb-0.5 text-foreground">{bundle.label}</h3>
                      <p className="text-xs text-muted-foreground mb-3">{bundle.desc}</p>
                      <div>
                        <span className="text-muted-foreground line-through text-xs">{formatRupiah(bundle.originalPrice)}</span>
                        <div className="font-bold text-xl sm:text-2xl text-foreground">{formatRupiah(bundle.price)}</div>
                        <div className="text-xs text-primary font-semibold mb-3">{formatRupiah(bundle.perBottle)} / botol</div>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleWhatsApp(bundle.id); }}
                        data-testid={`button-order-${bundle.id}`}
                        className={`w-full py-3 rounded-xl font-bold text-sm transition-colors
                          ${bundle.highlight
                            ? "bg-primary text-primary-foreground active:bg-primary/85"
                            : "bg-primary/12 text-primary border border-primary/20 active:bg-primary active:text-primary-foreground"}`}
                      >
                        Pesan via WA
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 text-xs sm:text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><BadgeCheck size={14} className="text-primary" />Pengiriman dari Medan (Free &lt; 8km)</span>
            <span className="hidden sm:block text-border">|</span>
            <span className="flex items-center gap-1.5"><BadgeCheck size={14} className="text-primary" />Diproduksi oleh Horizon Pacific Group</span>
          </motion.div>
        </div>
      </section>

      {/* Jaguar — premium brand visual, no text overlay */}
      <section className="relative overflow-hidden" style={{ height: "56vw", maxHeight: 520, minHeight: 260 }}>
        <img src={jaguarImg} alt="Obsidian Pantri Sambal Teri Medan — edisi premium" className="w-full h-full object-cover object-center" loading="lazy" decoding="async" />
        <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to bottom, hsl(220 13% 7% / 0.15) 0%, transparent 25%, transparent 65%, hsl(220 13% 7%) 100%)" }} />
      </section>

      <section className="py-16 sm:py-24 bg-accent">
        <div className="container mx-auto px-5">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-2 text-foreground">Kenapa Obsidian Pantri?</h2>
            <p className="text-sm text-muted-foreground max-w-xs mx-auto sm:max-w-md">Kami tahu kekhawatiranmu — dan sudah kami selesaikan semuanya.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {problemPoints.map((item, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07 }}
                className="bg-card rounded-2xl p-4 border border-border flex sm:block items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-primary/15 flex items-center justify-center text-primary shrink-0 sm:mb-3">{item.icon}</div>
                <div>
                  <h4 className="font-bold text-sm text-foreground mb-0.5">{item.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-card">
        <div className="container mx-auto px-5">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-3 text-foreground">Yang Bilang, Bukan Kami</h2>
            <div className="flex justify-center gap-0.5 text-primary mt-3">
              {[...Array(5)].map((_, i) => <Star key={i} size={17} fill="currentColor" />)}
              <span className="ml-2 text-xs text-muted-foreground font-medium self-center">4.9 · 130+ pembeli</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                initial: "Y",
                name: "Kak Yusra, Medan Johor",
                bundle: "2 botol",
                stars: 5,
                text: "jujur ga nyangka sebagus ini.. udah nyoba 3-4 merk sambal teri online, ini yang pertama beneran kerasa terinya. nasi 2 piring abis sendiri wkwk. langsung re-order yang 3 botol",
              },
              {
                initial: "M",
                name: "Bu Marlina, Helvetia",
                bundle: "2 botol",
                stars: 5,
                text: "Packingnya mantap, ga ada minyak rembes sama sekali pas nyampe. Rasanya? Ya Allah, pedesnya nampol tapi ga bikin mules. Udah 3x order ini. Suami minta tiap minggu ada stok di rumah",
              },
              {
                initial: "S",
                name: "Kak Sri, Sunggal",
                bundle: "1 botol",
                stars: 4,
                text: "pertama coba 1 botol dulu takut ga cocok. ternyata enak banget, teri-nya renyah ga keras. cuma menurut saya agak mahal dikit tapi worth it sih. udah order 2 botol sekarang",
              },
            ].map((testi, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                className="bg-background p-5 rounded-2xl border border-border" data-testid={`card-testimonial-${i}`}>
                <div className="flex gap-0.5 text-primary mb-3">
                  {[...Array(testi.stars)].map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
                  {testi.stars < 5 && <Star size={14} className="text-border" />}
                </div>
                <p className="text-sm text-foreground/75 leading-relaxed mb-4">"{testi.text}"</p>
                <div className="flex items-center gap-2.5 pt-3 border-t border-border/60">
                  <div className="w-9 h-9 bg-primary/12 rounded-full flex items-center justify-center font-bold text-primary text-sm shrink-0">{testi.initial}</div>
                  <div>
                    <p className="font-semibold text-sm text-foreground">{testi.name}</p>
                    <p className="text-[11px] text-primary font-medium">Beli {testi.bundle}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-background text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 50% at 50% 100%, hsl(42 72% 52% / 0.05), transparent)" }} />
        <div className="container mx-auto px-5 relative z-10">
          <div className="flex justify-center mb-6">
            <img src={logoImg} alt="Obsidian Pantri" className="w-14 h-14" style={{ filter: "none" }} />
          </div>
          <div className="inline-flex items-center gap-2 bg-primary/12 border border-primary/25 text-primary text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Sisa {stock} botol batch minggu ini
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold mb-3 text-foreground">Siap Bikin Nasi Habis?</h2>
          <p className="text-sm sm:text-base text-muted-foreground mb-2 max-w-sm mx-auto leading-relaxed">Beli sekarang, amankan botolmu sebelum batch ini habis.</p>
          <p className="text-xs text-muted-foreground/50 mb-8">Kamu pilih paketnya, kami siapkan sambalnya.</p>
          <button
            onClick={() => handleWhatsApp("double")}
            data-testid="button-footer-wa"
            className="bg-primary active:bg-primary/85 text-primary-foreground px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-primary/20 flex items-center justify-center gap-3 mx-auto w-full max-w-xs sm:w-auto sm:max-w-none"
          >
            <MessageCircle size={22} />
            Pesan Sekarang via WA
          </button>
          <p className="mt-3 text-xs text-muted-foreground/50">Tim kami biasanya balas dalam beberapa menit</p>
        </div>
      </section>

      <footer className="py-8 text-center bg-card border-t border-border">
        <div className="container mx-auto px-5">
          <div className="flex justify-center mb-3">
            <img src={logoImg} alt="Obsidian Pantri" className="w-8 h-8" style={{ filter: "none" }} />
          </div>
          <p className="font-bold text-foreground font-serif text-lg mb-1">Obsidian Pantri</p>
          <p className="text-xs text-muted-foreground">Sambal Teri Medan — Tanpa MSG, Tanpa Pengawet, Penuh Cinta.</p>
          <p className="text-[11px] text-muted-foreground/50 mt-1.5">Diproduksi oleh Horizon Pacific Group (Perseroan Perorangan Resmi). Halal &amp; Legal.</p>
          <p className="text-[11px] text-muted-foreground/30 mt-1">© {new Date().getFullYear()} Obsidian Pantri.</p>
        </div>
      </footer>
    </div>
  );
}
