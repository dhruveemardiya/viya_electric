import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, ShieldCheck } from 'lucide-react';
import { SafeImage } from '../../components/SafeImage';
import { ClipReveal, DirectionalReveal, TiltSurface } from '../../components/MotionPrimitives';
import { EV_ABOUT_DATA, EV_PRODUCTS, EvProduct, EvProductSpecRow } from '../../data/evData';

interface SpecGroup {
  category: string;
  rows: EvProductSpecRow[];
}

function groupSpecs(specs: EvProductSpecRow[]): SpecGroup[] {
  const groups: SpecGroup[] = [];
  let currentCategory = 'General Specifications';
  for (const row of specs) {
    if (row.category && row.category.trim()) {
      currentCategory = row.category.trim();
    }
    const existing = groups[groups.length - 1];
    if (existing && existing.category === currentCategory) {
      existing.rows.push(row);
    } else {
      groups.push({ category: currentCategory, rows: [row] });
    }
  }
  return groups;
}

const BADGE_VALUES = new Set(['Available', 'ARAI', 'CE', 'CE / ARAI', 'IP54']);

function SpecGroupRows({
  group,
  groupNumber,
  colCount,
}: {
  group: SpecGroup;
  groupNumber: number;
  colCount: number;
}) {
  return (
    <>
      <tr className="border-y border-[#CFE2F3] dark:border-[#32567A] bg-gradient-to-r from-[#EAF4FD] via-[#F1F8FE] to-[#EAF4FD] dark:from-[#162E47] dark:via-[#1B3755] dark:to-[#162E47]">
        <td colSpan={colCount + 1} className="relative py-3 px-4 sm:px-6">
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#00B557] to-[#3199D5]"
          />
          <div className="flex items-center gap-3">
            <span className="inline-flex h-6 min-w-[26px] items-center justify-center rounded-md bg-[#176EAD]/12 dark:bg-[#55B5F2]/18 px-1.5 font-mono-tech text-[11px] font-extrabold text-[#176EAD] dark:text-[#66C0F4]">
              {String(groupNumber).padStart(2, '0')}
            </span>
            <span className="text-xs sm:text-[13px] font-extrabold uppercase tracking-wider text-[#153A59] dark:text-[#F2F7FC]">
              {group.category}
            </span>
          </div>
        </td>
      </tr>
      {group.rows.map((row, idx) => (
        <tr
          key={`${group.category}-${row.parameter}-${idx}`}
          className={`group/row border-b border-[#E7F1FA] dark:border-[#2C4E70] transition-colors duration-150 hover:bg-[#EAF4FD]/75 dark:hover:bg-[#254668]/80 ${
            idx % 2 === 1 ? 'bg-[#F8FBFF] dark:bg-[#1A344F]/75' : 'bg-white dark:bg-[#1E3A57]'
          }`}
        >
          <td className="py-3.5 px-4 sm:px-6 font-semibold text-[#153A59] dark:text-[#EAF3FC] align-top transition-colors group-hover/row:text-[#176EAD] dark:group-hover/row:text-[#7AC7F8]">
            {row.parameter}
          </td>
          {row.values.map((val, vIdx) => {
            const isBadge = BADGE_VALUES.has(val.trim());
            return (
              <td
                key={vIdx}
                className="py-3.5 px-4 sm:px-6 border-l border-[#E7F1FA] dark:border-[#2C4E70] font-mono-tech text-xs sm:text-[13.5px] leading-relaxed text-[#35526B] dark:text-[#D9E7F5] align-top"
              >
                {isBadge ? (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#00B557]/30 bg-[#00B557]/10 dark:bg-[#00B557]/16 px-2.5 py-0.5 text-xs font-bold text-[#008A43] dark:text-[#4ADE80]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    <span>{val}</span>
                  </span>
                ) : (
                  <span>{val}</span>
                )}
              </td>
            );
          })}
        </tr>
      ))}
    </>
  );
}

function EvProductDetailView({ product }: { product: EvProduct }) {
  const [imageTab, setImageTab] = useState<'detail' | 'catalog'>('detail');
  const [selectedSpecCat, setSelectedSpecCat] = useState('All');

  useEffect(() => {
    setImageTab('detail');
    setSelectedSpecCat('All');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.slug]);

  const specGroups = groupSpecs(product.specs);
  const filteredGroups =
    selectedSpecCat === 'All'
      ? specGroups
      : specGroups.filter((g) => g.category === selectedSpecCat);
  const otherProducts = EV_PRODUCTS.filter((p) => p.id !== product.id);

  return (
    <div className="viya-surface pt-[76px] sm:pt-[84px]">
      <div className="sticky top-[60px] sm:top-[64px] md:top-[102px] z-30 border-b viya-border bg-[var(--viya-header-bg)] backdrop-blur-xl shadow-[0_6px_20px_-14px_rgba(11,30,52,0.22)]">
        <div className="viya-container py-2.5 flex items-center justify-between gap-4">
          <Link
            to="/ev/products/"
            className="group inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#176EAD]/25 dark:border-[#55B5F2]/35 bg-[#EAF3FC]/85 dark:bg-[#1B3552]/90 px-4 py-1.5 text-sm font-bold text-[#176EAD] dark:text-[#7AC7F8] transition-all duration-200 hover:border-transparent hover:bg-[#176EAD] dark:hover:bg-[#3B9BE0] hover:text-white dark:hover:text-white whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Back to All EV Products</span>
          </Link>
          <span className="hidden sm:inline-block truncate text-xs sm:text-sm font-semibold viya-muted">
            {product.fullTitle}
          </span>
        </div>
      </div>

      <section className="viya-surface-secondary border-b viya-border py-10 lg:py-14 overflow-x-clip">
        <div className="viya-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <DirectionalReveal direction="left" className="lg:col-span-5">
              <div className="viya-card rounded-2xl p-6 sm:p-8 bg-gradient-to-b from-[#EAF3FC] to-[#DCEBF8] dark:from-[#1B3552] dark:to-[#244466]">
                <div className="h-72 sm:h-80 w-full flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={imageTab}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.25 }}
                      className="h-full w-full flex items-center justify-center"
                    >
                      <SafeImage
                        src={imageTab === 'detail' ? product.detailImage : product.catalogImage}
                        alt={product.fullTitle}
                        priority
                        className="max-h-full max-w-full object-contain drop-shadow-lg"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-5 pt-4 border-t viya-border flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setImageTab('detail')}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                      imageTab === 'detail'
                        ? 'viya-btn-primary'
                        : 'border viya-border viya-heading bg-[var(--viya-card)]'
                    }`}
                  >
                    Hardware View
                  </button>
                  <button
                    type="button"
                    onClick={() => setImageTab('catalog')}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                      imageTab === 'catalog'
                        ? 'viya-btn-primary'
                        : 'border viya-border viya-heading bg-[var(--viya-card)]'
                    }`}
                  >
                    Catalog Photo
                  </button>
                </div>
              </div>
            </DirectionalReveal>

            <DirectionalReveal direction="right" className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold viya-primary-text">
                <span>Available in India</span>
                <span aria-hidden="true">·</span>
                <span>{product.category} Charger Series</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tech">{product.powerRange}</span>
              </div>
              <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold viya-heading">
                {product.fullTitle}
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed viya-body">
                {product.shortDescription}
              </p>

              <div className="mt-5 flex items-start gap-3 rounded-xl border viya-border bg-[var(--viya-card)] p-4">
                <ShieldCheck className="h-5 w-5 viya-primary-text shrink-0 mt-0.5" />
                <p className="text-sm leading-relaxed viya-body">{product.safetyIntro}</p>
              </div>

              <ul className="mt-6 space-y-2.5">
                {product.highlights.map((hl, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm sm:text-base viya-heading font-medium">
                    <CheckCircle2 className="h-5 w-5 viya-primary-text shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/ev/contact-us/"
                  className="inline-flex items-center gap-2 rounded-lg viya-btn-primary px-6 py-3 text-sm font-semibold whitespace-nowrap"
                >
                  <span>Enquire About {product.name}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#technical-specs"
                  className="inline-flex items-center gap-2 rounded-lg viya-btn-outline px-6 py-3 text-sm font-semibold whitespace-nowrap"
                >
                  <span>View Technical Specifications</span>
                </a>
              </div>
            </DirectionalReveal>
          </div>
        </div>
      </section>

      <section id="technical-specs" className="scroll-mt-36 relative overflow-hidden py-16 lg:py-24 viya-surface">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-[#3199D5]/10 dark:bg-[#3B9BE0]/14 blur-[110px]"
        />
        <div className="relative z-10 viya-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <ClipReveal>
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#176EAD] dark:text-[#55B5F2]">
                <FileText className="h-4 w-4" />
                <span>Verified Datasheet</span>
              </div>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold tracking-tight text-[#153A59] dark:text-[#F2F7FC]">
                Technical Specifications — {product.fullTitle}
              </h2>
              <div
                aria-hidden="true"
                className="mt-4 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#00B557] via-[#3199D5] to-[#7DD3FC]"
              />
            </ClipReveal>

            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-xl border border-[#CEE1F2] dark:border-[#365B80] bg-white/90 dark:bg-[#1E3A57]/90 px-4 py-2.5 shadow-xs">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#587590] dark:text-[#AFC4D9]">
                  Configurations
                </p>
                <p className="mt-0.5 font-mono-tech text-sm font-extrabold text-[#153A59] dark:text-[#F2F7FC]">
                  {product.specColumns.length} {product.specColumns.length === 1 ? 'Model' : 'Models'}
                </p>
              </div>
              <div className="rounded-xl border border-[#CEE1F2] dark:border-[#365B80] bg-white/90 dark:bg-[#1E3A57]/90 px-4 py-2.5 shadow-xs">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#587590] dark:text-[#AFC4D9]">
                  Rated Range
                </p>
                <p className="mt-0.5 font-mono-tech text-sm font-extrabold text-[#176EAD] dark:text-[#55B5F2]">
                  {product.powerRange}
                </p>
              </div>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter specification categories"
            className="mb-6 flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedSpecCat === 'All'}
              onClick={() => setSelectedSpecCat('All')}
              className={`min-h-[38px] rounded-xl px-4 py-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                selectedSpecCat === 'All'
                  ? 'bg-gradient-to-r from-[#176EAD] to-[#3199D5] text-white shadow-[0_8px_18px_-6px_rgba(23,110,173,0.55)]'
                  : 'border border-[#CEE1F2] dark:border-[#365B80] bg-white/90 dark:bg-[#1E3A57]/90 text-[#405B73] dark:text-[#CFE1F2] hover:border-[#3199D5] hover:text-[#176EAD] dark:hover:text-white'
              }`}
            >
              All Specs ({product.specs.length})
            </button>
            {specGroups.map((group) => {
              const active = selectedSpecCat === group.category;
              return (
                <button
                  key={group.category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedSpecCat(group.category)}
                  className={`min-h-[38px] rounded-xl px-4 py-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-gradient-to-r from-[#176EAD] to-[#3199D5] text-white shadow-[0_8px_18px_-6px_rgba(23,110,173,0.55)]'
                      : 'border border-[#CEE1F2] dark:border-[#365B80] bg-white/90 dark:bg-[#1E3A57]/90 text-[#405B73] dark:text-[#CFE1F2] hover:border-[#3199D5] hover:text-[#176EAD] dark:hover:text-white'
                  }`}
                >
                  {group.category}
                </button>
              );
            })}
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#CBE0F3] dark:border-[#395F85] bg-white dark:bg-[#1E3A57] shadow-[0_22px_54px_-18px_rgba(21,58,89,0.16)] dark:shadow-[0_26px_60px_-18px_rgba(4,12,24,0.68)]">
            <div className="overflow-x-auto">
              <table
                className={`w-full text-left border-collapse ${
                  product.specColumns.length > 2 ? 'min-w-[820px]' : 'min-w-[580px]'
                }`}
              >
                <thead>
                  <tr className="bg-gradient-to-r from-[#12304E] via-[#175080] to-[#176EAD] dark:from-[#0E243B] dark:via-[#153B60] dark:to-[#1C4D7B] text-white">
                    <th className="py-4 sm:py-5 px-4 sm:px-6 text-xs font-bold uppercase tracking-wider text-sky-100 w-[30%] min-w-[160px] sm:min-w-[210px]">
                      Technical Characteristic
                    </th>
                    {product.specColumns.map((col, idx) => (
                      <th key={col} className="py-4 sm:py-5 px-4 sm:px-6 border-l border-white/15 align-bottom">
                        <span className="block font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-sky-300/90">
                          Variant {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="mt-1 block text-xs sm:text-sm font-extrabold text-white leading-snug">
                          {col}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {filteredGroups.map((group) => {
                    const groupNumber = specGroups.findIndex((g) => g.category === group.category) + 1;
                    return (
                      <SpecGroupRows
                        key={group.category}
                        group={group}
                        groupNumber={groupNumber}
                        colCount={product.specColumns.length}
                      />
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCEBF8] dark:border-[#2F5275] bg-[#F5FAFF] dark:bg-[#17304A] px-6 py-4 text-xs text-[#587590] dark:text-[#AFC4D9]">
              <div className="flex items-center gap-2 font-medium">
                <ShieldCheck className="h-4 w-4 text-[#00B557] shrink-0" />
                <span>
                  Tested &amp; validated to IEC / ARAI EV safety standards by Viya Electric Private Limited.
                </span>
              </div>
              <Link
                to="/ev/contact-us/"
                className="inline-flex items-center gap-1.5 font-bold text-[#176EAD] dark:text-[#66C0F4] hover:underline whitespace-nowrap"
              >
                <span>Request Custom Project Quote</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 viya-surface-secondary border-t viya-border">
        <div className="viya-container">
          <h2 className="text-2xl font-extrabold viya-heading mb-6">
            Explore Other Viya EV Chargers
          </h2>
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {otherProducts.map((item) => (
              <Link
                key={item.id}
                to={`/ev/products/${item.slug}`}
                className="viya-card rounded-xl p-4 flex flex-col justify-between group hover:border-[var(--viya-primary)]"
              >
                <div className="h-32 w-full rounded-lg bg-[var(--viya-bg-section)] p-3 flex items-center justify-center">
                  <SafeImage
                    src={item.detailImage}
                    alt={item.fullTitle}
                    className="h-full w-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="mt-3">
                  <p className="font-mono-tech text-[11px] viya-primary-text">{item.powerRange}</p>
                  <p className="mt-0.5 text-sm font-bold viya-heading group-hover:text-[var(--viya-primary)]">
                    {item.name}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function EvProducts() {
  const { slug } = useParams<{ slug?: string }>();
  const [filter, setFilter] = useState<'All' | 'AC' | 'DC' | 'Combo'>('All');

  if (slug) {
    const matched = EV_PRODUCTS.find((p) => p.slug === slug);
    if (matched) return <EvProductDetailView product={matched} />;
  }

  const filtered = filter === 'All' ? EV_PRODUCTS : EV_PRODUCTS.filter((p) => p.category === filter);

  return (
    <div className="viya-surface pt-[76px] sm:pt-[84px]">
      <section className="relative overflow-hidden bg-[#12263C] py-16 lg:py-24">
        <SafeImage
          src="/assets/ev/ev-hero-banner.webp"
          srcSet="/assets/ev/ev-hero-banner-sm.webp 720w, /assets/ev/ev-hero-banner.webp 1440w"
          sizes="100vw"
          alt="Viya EV Charging Products Banner"
          priority
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D1E31]/92 via-[#122942]/80 to-[#0D1E31]/60" />
        <div className="relative z-10 viya-container">
          <p className="text-sm font-semibold text-sky-300">Viya EV Solutions · Certified Hardware</p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-white">Products</h1>
          <p className="mt-4 max-w-2xl text-base text-slate-200/90 leading-relaxed">
            {EV_ABOUT_DATA.introParagraphs[0]}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 viya-surface overflow-x-clip">
        <div className="viya-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <ClipReveal>
              <h2 className="text-3xl font-extrabold viya-heading">Our Product Portfolio</h2>
              <p className="mt-2 text-sm sm:text-base viya-body">
                Six certified Viya EV chargers with full IEC / ARAI technical datasheets.
              </p>
            </ClipReveal>

            <div
              role="group"
              aria-label="Filter EV products by charger type"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl p-1 bg-[var(--viya-bg-section)] border viya-border self-start sm:self-auto max-w-full"
            >
              {(['All', 'AC', 'DC', 'Combo'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-lg px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    filter === cat
                      ? 'bg-[var(--viya-primary)] text-white shadow-xs'
                      : 'text-[var(--viya-body)] hover:text-[var(--viya-heading)]'
                  }`}
                >
                  {cat === 'All' ? 'All (6)' : `${cat} Chargers`}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((product, idx) => (
              <DirectionalReveal key={product.id} direction="up" delay={idx * 0.05} className="h-full">
                <TiltSurface intensity={4.5} className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#CBE0F3] dark:border-[#395F85] bg-white dark:bg-[#213E5B] shadow-[0_14px_34px_-16px_rgba(21,58,89,0.14)] dark:shadow-[0_18px_40px_-16px_rgba(6,16,28,0.58)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#3199D5] dark:hover:border-[#55B5F2] hover:shadow-[0_22px_48px_-14px_rgba(23,110,173,0.28)] dark:hover:shadow-[0_24px_50px_-14px_rgba(59,155,224,0.34)]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#176EAD] via-[#3199D5] to-[#00A859] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                    />
                    <Link
                      to={`/ev/products/${product.slug}`}
                      className="relative h-60 w-full bg-gradient-to-b from-[#F4F9FE] via-[#FFFFFF] to-[#E6F2FC] dark:from-[#1A3552] dark:via-[#224368] dark:to-[#172F49] p-6 flex items-center justify-center overflow-hidden border-b border-[#DCEBF8] dark:border-[#355A80]"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute h-36 w-36 rounded-full bg-[#3199D5]/14 dark:bg-[#55B5F2]/18 blur-2xl transition-transform duration-500 group-hover:scale-125"
                      />
                      <SafeImage
                        src={product.detailImage}
                        alt={product.fullTitle}
                        className="relative z-10 h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108 drop-shadow-md"
                      />
                    </Link>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs viya-muted">
                          <span className="font-semibold viya-primary-text">
                            {product.category} Series
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-tech">{product.powerRange}</span>
                        </div>
                        <h3 className="mt-2 font-display text-xl font-extrabold viya-heading">
                          <Link
                            to={`/ev/products/${product.slug}`}
                            className="hover:text-[var(--viya-primary)] transition-colors"
                          >
                            {product.fullTitle}
                          </Link>
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed viya-body">
                          {product.shortDescription}
                        </p>
                        <ul className="mt-4 space-y-1.5 text-xs viya-muted">
                          {product.highlights.slice(0, 2).map((hl, hIdx) => (
                            <li key={hIdx} className="flex items-start gap-2">
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#00A859] dark:text-[#1FD17A] shrink-0 mt-0.5" />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-6 pt-4 border-t border-[#DFECF7] dark:border-[#34567A] flex items-center justify-between">
                        <span className="text-xs font-medium viya-muted">Available in India</span>
                        <Link
                          to={`/ev/products/${product.slug}`}
                          className="group/cta inline-flex items-center gap-1.5 rounded-lg border border-[#176EAD]/25 dark:border-[#55B5F2]/35 bg-[#EAF3FC]/85 dark:bg-[#1B3552]/90 px-3.5 py-1.5 text-xs font-bold text-[#176EAD] dark:text-[#7AC7F8] transition-all duration-200 hover:border-transparent hover:bg-[#176EAD] dark:hover:bg-[#3B9BE0] hover:text-white"
                        >
                          <span>See Details</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/cta:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </TiltSurface>
              </DirectionalReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
