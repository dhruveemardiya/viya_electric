import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  FileText,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from 'lucide-react';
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
      <tr className="border-y border-[#CBE0F3] dark:border-[#2C5378] bg-gradient-to-r from-[#EAF6FF] via-[#F3FAFF] to-[#EAF6FF] dark:from-[#122D48] dark:via-[#173B5E] dark:to-[#122D48]">
        <td colSpan={colCount + 1} className="relative py-3 px-4 sm:px-6">
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#16A58A] to-[#1677C8] dark:from-[#16A58A] dark:to-[#36BCEB]"
          />
          <div className="flex items-center gap-3">
            <span className="inline-flex h-6 min-w-[26px] items-center justify-center rounded-md bg-[#1677C8]/12 dark:bg-[#36BCEB]/18 px-1.5 font-mono-tech text-[11px] font-extrabold text-[#1677C8] dark:text-[#36BCEB]">
              {String(groupNumber).padStart(2, '0')}
            </span>
            <span className="text-xs sm:text-[13px] font-extrabold uppercase tracking-wider text-[#17324D] dark:text-white">
              {group.category}
            </span>
          </div>
        </td>
      </tr>
      {group.rows.map((row, idx) => (
        <tr
          key={`${group.category}-${row.parameter}-${idx}`}
          className={`group/row border-b border-[#D7E9F7] dark:border-[#294D70] transition-colors duration-150 hover:bg-[#DDF5FF]/65 dark:hover:bg-[#1E4870]/85 ${
            idx % 2 === 1 ? 'bg-[#F3FAFF] dark:bg-[#143350]' : 'bg-white dark:bg-[#102A43]'
          }`}
        >
          <td className="py-3.5 px-4 sm:px-6 font-semibold text-[#17324D] dark:text-white align-top transition-colors group-hover/row:text-[#1677C8] dark:group-hover/row:text-[#36BCEB]">
            {row.parameter}
          </td>
          {row.values.map((val, vIdx) => {
            const isBadge = BADGE_VALUES.has(val.trim());
            return (
              <td
                key={vIdx}
                className="py-3.5 px-4 sm:px-6 border-l border-[#E0EFFA] dark:border-[#26486B] font-mono-tech text-xs sm:text-[13.5px] leading-relaxed text-[#2F4B66] dark:text-[#D5E2EC] align-top"
              >
                {isBadge ? (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#16A58A]/35 bg-[#E6F8F4] dark:bg-[#16A58A]/18 px-2.5 py-0.5 text-xs font-bold text-[#0F7B66] dark:text-[#4ADE80]">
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

          <div className="overflow-hidden rounded-2xl border border-[#CBE0F3] dark:border-[#2C5378] bg-white dark:bg-[#102A43] shadow-[0_20px_50px_-18px_rgba(22,119,200,0.16)] dark:shadow-[0_26px_60px_-18px_rgba(4,12,24,0.7)]">
            <div className="overflow-x-auto">
              <table
                className={`w-full text-left border-collapse ${
                  product.specColumns.length > 2 ? 'min-w-[760px]' : 'min-w-[520px]'
                }`}
              >
                <thead>
                  <tr className="border-b-2 border-[#1677C8]/25 dark:border-[#36BCEB]/30 bg-gradient-to-r from-[#EAF6FF] via-[#DFF2FF] to-[#E6F8F4] dark:from-[#0C2136] dark:via-[#153B60] dark:to-[#173B5E] text-[#17324D] dark:text-white">
                    <th className="py-4 sm:py-5 px-4 sm:px-6 text-xs font-extrabold uppercase tracking-wider text-[#1677C8] dark:text-[#36BCEB] w-[30%] min-w-[160px] sm:min-w-[210px]">
                      Technical Characteristic
                    </th>
                    {product.specColumns.map((col, idx) => (
                      <th key={col} className="py-4 sm:py-5 px-4 sm:px-6 border-l border-[#CBE0F3] dark:border-white/15 align-bottom">
                        <span className="block font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[#1677C8] dark:text-[#36BCEB]">
                          Variant {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="mt-1 block text-xs sm:text-sm font-extrabold text-[#17324D] dark:text-white leading-snug">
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

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D3E7F7] dark:border-[#2C5378] bg-[#F3FAFF] dark:bg-[#13324F] px-4 sm:px-6 py-4 text-xs text-[#3D5B75] dark:text-[#D5E2EC]">
              <div className="flex items-center gap-2 font-medium">
                <ShieldCheck className="h-4 w-4 text-[#16A58A] shrink-0" />
                <span>
                  Tested &amp; validated to IEC / ARAI EV safety standards by Viya Electric Private Limited.
                </span>
              </div>
              <Link
                to="/ev/contact-us/"
                className="inline-flex items-center gap-1.5 font-bold text-[#1677C8] dark:text-[#36BCEB] hover:underline whitespace-nowrap"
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

type ProductCategoryFilter = 'AC' | 'DC' | 'Combo';
type PowerTierFilter = 'low' | 'mid' | 'high';
type MountingFilter = 'wall' | 'floor';
type AttributeFilter = 'type2' | 'ccs2' | 'arai';
type SortOption = 'default' | 'name-asc' | 'power-asc' | 'power-desc';

const CATEGORY_OPTIONS: { value: ProductCategoryFilter; label: string }[] = [
  { value: 'AC', label: 'AC Chargers' },
  { value: 'DC', label: 'DC Chargers' },
  { value: 'Combo', label: 'Combo Chargers' },
];

const POWER_TIER_OPTIONS: { value: PowerTierFilter; label: string }[] = [
  { value: 'low', label: '3.3 – 22 kW (AC)' },
  { value: 'mid', label: '15 – 30 kW (Compact DC)' },
  { value: 'high', label: '60 – 240 kW (Fast & Combo)' },
];

const MOUNTING_OPTIONS: { value: MountingFilter; label: string }[] = [
  { value: 'wall', label: 'Wall / Pole / Stand' },
  { value: 'floor', label: 'Floor Mount' },
];

const ATTRIBUTE_OPTIONS: { value: AttributeFilter; label: string }[] = [
  { value: 'type2', label: 'Type-2 (IEC 62196)' },
  { value: 'ccs2', label: 'CCS2 Fast Connector' },
  { value: 'arai', label: 'ARAI Certified' },
];

function getMaxPowerKw(product: EvProduct): number {
  const nums = Array.from(product.powerRange.matchAll(/(\d+(?:\.\d+)?)\s*kW/gi)).map((m) =>
    Number(m[1])
  );
  return nums.length ? Math.max(...nums) : 0;
}

function getMinPowerKw(product: EvProduct): number {
  const nums = Array.from(product.powerRange.matchAll(/(\d+(?:\.\d+)?)\s*kW/gi)).map((m) =>
    Number(m[1])
  );
  return nums.length ? Math.min(...nums) : 0;
}

function matchesPowerTier(product: EvProduct, tiers: PowerTierFilter[]): boolean {
  if (tiers.length === 0) return true;
  const minKw = getMinPowerKw(product);
  const maxKw = getMaxPowerKw(product);
  return tiers.some((tier) => {
    if (tier === 'low') return minKw <= 22;
    if (tier === 'mid') return maxKw >= 15 && minKw <= 30 && product.category === 'DC';
    return maxKw >= 60;
  });
}

function matchesMounting(product: EvProduct, mountings: MountingFilter[]): boolean {
  if (mountings.length === 0) return true;
  const mountingText = product.specs
    .filter((r) => r.parameter.toLowerCase().includes('mounting'))
    .flatMap((r) => r.values)
    .join(' ')
    .toLowerCase();
  return mountings.some((m) =>
    m === 'wall'
      ? mountingText.includes('wall') || mountingText.includes('pole') || mountingText.includes('stand')
      : mountingText.includes('floor')
  );
}

function matchesAttributes(product: EvProduct, attrs: AttributeFilter[]): boolean {
  if (attrs.length === 0) return true;
  const blob = `${product.fullTitle} ${product.shortDescription} ${product.highlights.join(' ')} ${product.specs
    .flatMap((s) => s.values)
    .join(' ')}`.toLowerCase();
  return attrs.some((attr) => {
    if (attr === 'type2') return blob.includes('type2') || blob.includes('type-2') || blob.includes('type 2');
    if (attr === 'ccs2') return blob.includes('ccs2');
    return blob.includes('arai');
  });
}

function FilterCheckboxRow({
  label,
  count,
  checked,
  onToggle,
}: {
  label: string;
  count?: number;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <label className="group flex items-center justify-between gap-2.5 rounded-lg px-2 py-1.5 cursor-pointer transition-colors hover:bg-[#EAF6FF] dark:hover:bg-[#173B5E]/70">
      <span className="flex items-center gap-2.5 min-w-0">
        <input
          type="checkbox"
          checked={checked}
          onChange={onToggle}
          className="sr-only"
        />
        <span
          aria-hidden="true"
          className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-[5px] border transition-colors ${
            checked
              ? 'border-[#1677C8] bg-[#1677C8] dark:border-[#36BCEB] dark:bg-[#36BCEB] text-white dark:text-[#0B2239]'
              : 'border-[#B6D4EE] dark:border-[#3A648C] bg-white dark:bg-[#0D2338] group-hover:border-[#1677C8] dark:group-hover:border-[#36BCEB]'
          }`}
        >
          {checked && <Check className="h-3 w-3 stroke-[3]" />}
        </span>
        <span
          className={`text-xs sm:text-[13px] truncate transition-colors ${
            checked
              ? 'font-bold text-[#17324D] dark:text-white'
              : 'font-medium text-[#35526B] dark:text-[#D5E2EC] group-hover:text-[#17324D] dark:group-hover:text-white'
          }`}
        >
          {label}
        </span>
      </span>
      {typeof count === 'number' && (
        <span className="font-mono-tech text-[11px] font-semibold text-[#5C7A94] dark:text-[#8FB0CC] shrink-0">
          {count}
        </span>
      )}
    </label>
  );
}

export function EvProducts() {
  const { slug } = useParams<{ slug?: string }>();
  const [selectedCategories, setSelectedCategories] = useState<ProductCategoryFilter[]>([]);
  const [selectedPowerTiers, setSelectedPowerTiers] = useState<PowerTierFilter[]>([]);
  const [selectedMountings, setSelectedMountings] = useState<MountingFilter[]>([]);
  const [selectedAttributes, setSelectedAttributes] = useState<AttributeFilter[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  if (slug) {
    const matched = EV_PRODUCTS.find((p) => p.slug === slug);
    if (matched) return <EvProductDetailView product={matched} />;
  }

  const toggleItem = <T extends string>(
    value: T,
    setter: React.Dispatch<React.SetStateAction<T[]>>
  ) => {
    setter((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedPowerTiers([]);
    setSelectedMountings([]);
    setSelectedAttributes([]);
    setSearchQuery('');
    setSortBy('default');
  };

  const activeFilterCount =
    selectedCategories.length +
    selectedPowerTiers.length +
    selectedMountings.length +
    selectedAttributes.length +
    (searchQuery.trim() ? 1 : 0);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = EV_PRODUCTS.filter((product) => {
      if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
        return false;
      }
      if (!matchesPowerTier(product, selectedPowerTiers)) return false;
      if (!matchesMounting(product, selectedMountings)) return false;
      if (!matchesAttributes(product, selectedAttributes)) return false;
      if (q) {
        const hay = `${product.fullTitle} ${product.name} ${product.category} ${product.powerRange} ${product.shortDescription} ${product.highlights.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'name-asc') {
      return [...list].sort((a, b) => a.fullTitle.localeCompare(b.fullTitle));
    }
    if (sortBy === 'power-asc') {
      return [...list].sort((a, b) => getMaxPowerKw(a) - getMaxPowerKw(b));
    }
    if (sortBy === 'power-desc') {
      return [...list].sort((a, b) => getMaxPowerKw(b) - getMaxPowerKw(a));
    }
    return list;
  }, [selectedCategories, selectedPowerTiers, selectedMountings, selectedAttributes, searchQuery, sortBy]);

  const activeChips: { key: string; label: string; onRemove: () => void }[] = [
    ...selectedCategories.map((c) => ({
      key: `cat-${c}`,
      label: `${c} Chargers`,
      onRemove: () => toggleItem(c, setSelectedCategories),
    })),
    ...selectedPowerTiers.map((p) => ({
      key: `pow-${p}`,
      label: POWER_TIER_OPTIONS.find((o) => o.value === p)?.label ?? p,
      onRemove: () => toggleItem(p, setSelectedPowerTiers),
    })),
    ...selectedMountings.map((m) => ({
      key: `mnt-${m}`,
      label: MOUNTING_OPTIONS.find((o) => o.value === m)?.label ?? m,
      onRemove: () => toggleItem(m, setSelectedMountings),
    })),
    ...selectedAttributes.map((a) => ({
      key: `att-${a}`,
      label: ATTRIBUTE_OPTIONS.find((o) => o.value === a)?.label ?? a,
      onRemove: () => toggleItem(a, setSelectedAttributes),
    })),
  ];

  return (
    <div className="viya-surface pt-[76px] sm:pt-[84px]">
      <section className="relative overflow-hidden border-b border-[#CBE0F3] dark:border-[#2C4E70] bg-gradient-to-br from-[#FFFFFF] via-[#F3FAFF] to-[#EAF6FF] dark:bg-none dark:bg-[#102A43] py-16 lg:py-24 transition-colors duration-300">
        <SafeImage
          src="/assets/ev/ev-hero-banner.webp"
          srcSet="/assets/ev/ev-hero-banner-sm.webp 720w, /assets/ev/ev-hero-banner.webp 1440w"
          sizes="100vw"
          alt="Viya EV Charging Products Banner"
          priority
          className="absolute inset-0 h-full w-full object-cover opacity-20 dark:opacity-35"
        />
        <div className="dark:hidden absolute inset-0 bg-gradient-to-r from-[#FFFFFF]/95 via-[#F3FAFF]/88 to-[#DDF5FF]/58" />
        <div className="hidden dark:block absolute inset-0 bg-gradient-to-r from-[#0D1E31]/92 via-[#122942]/80 to-[#0D1E31]/60" />
        <div className="relative z-10 viya-container">
          <p className="text-sm font-semibold text-[#1677C8] dark:text-[#36BCEB]">
            Viya EV Solutions · Certified Hardware
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-[#17324D] dark:text-white">
            Products
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#35526B] dark:text-[#D5E2EC] leading-relaxed">
            {EV_ABOUT_DATA.introParagraphs[0]}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-20 bg-gradient-to-b from-[#FFFFFF] via-[#F3FAFF]/65 to-[#EAF6FF]/60 dark:bg-none dark:viya-surface overflow-x-clip">
        <div className="viya-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#CBE0F3] dark:border-[#2C5378]">
            <ClipReveal>
              <h2 className="text-3xl font-extrabold text-[#17324D] dark:text-white">
                Our Product Portfolio
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#35526B] dark:text-[#D5E2EC]">
                Six certified Viya EV chargers with full IEC / ARAI technical datasheets.
              </p>
            </ClipReveal>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[210px] sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5C7A94] dark:text-[#8FB0CC]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search chargers or power..."
                  aria-label="Search EV products"
                  className="w-full min-h-[40px] rounded-xl border border-[#CBE0F3] dark:border-[#2C5378] bg-white dark:bg-[#102A43] pl-9 pr-3 py-2 text-xs sm:text-sm text-[#17324D] dark:text-white placeholder:text-[#6A88A2] dark:placeholder:text-[#8FB0CC] focus:border-[#1677C8] dark:focus:border-[#36BCEB] focus:outline-none"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort EV products"
                className="min-h-[40px] rounded-xl border border-[#CBE0F3] dark:border-[#2C5378] bg-white dark:bg-[#102A43] px-3 py-2 text-xs sm:text-sm font-semibold text-[#17324D] dark:text-white focus:border-[#1677C8] dark:focus:border-[#36BCEB] focus:outline-none cursor-pointer"
              >
                <option value="default">Sort: Featured</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="power-asc">Power: Low to High</option>
                <option value="power-desc">Power: High to Low</option>
              </select>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                aria-expanded={mobileFiltersOpen}
                className="lg:hidden inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#1677C8]/35 dark:border-[#36BCEB]/40 bg-[#EAF6FF] dark:bg-[#173B5E] px-3.5 py-2 text-xs font-bold text-[#1677C8] dark:text-[#36BCEB] cursor-pointer"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col lg:flex-row items-start gap-7 xl:gap-9">
            <aside
              aria-label="Filter EV products"
              className={`${
                mobileFiltersOpen ? 'block' : 'hidden'
              } lg:block w-full lg:w-[270px] xl:w-[290px] shrink-0 lg:sticky lg:top-32`}
            >
              <div className="rounded-2xl border border-[#CBE0F3] dark:border-[#2C5378] bg-white dark:bg-[#102A43] p-5 shadow-[0_14px_34px_-18px_rgba(22,119,200,0.16)] dark:shadow-[0_18px_40px_-18px_rgba(4,12,24,0.65)]">
                <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#D7E9F7] dark:border-[#274B6E]">
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="h-4 w-4 text-[#1677C8] dark:text-[#36BCEB]" />
                    <h3 className="text-sm font-extrabold text-[#17324D] dark:text-white tracking-tight">
                      Filter Products
                    </h3>
                    {activeFilterCount > 0 && (
                      <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#1677C8] dark:bg-[#36BCEB] px-1.5 text-[10px] font-bold text-white dark:text-[#0B2239]">
                        {activeFilterCount}
                      </span>
                    )}
                  </div>
                  {activeFilterCount > 0 && (
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#1677C8] dark:text-[#36BCEB] hover:underline cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Clear All</span>
                    </button>
                  )}
                </div>

                <div className="mt-4 space-y-5">
                  <div>
                    <p className="mb-1.5 px-2 text-[11px] font-extrabold uppercase tracking-wider text-[#1677C8] dark:text-[#36BCEB]">
                      Charger Category
                    </p>
                    <div className="space-y-0.5">
                      {CATEGORY_OPTIONS.map((opt) => (
                        <FilterCheckboxRow
                          key={opt.value}
                          label={opt.label}
                          count={EV_PRODUCTS.filter((p) => p.category === opt.value).length}
                          checked={selectedCategories.includes(opt.value)}
                          onToggle={() => toggleItem(opt.value, setSelectedCategories)}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E1EFFA] dark:border-[#244668]">
                    <p className="mb-1.5 px-2 text-[11px] font-extrabold uppercase tracking-wider text-[#1677C8] dark:text-[#36BCEB]">
                      Power Rating
                    </p>
                    <div className="space-y-0.5">
                      {POWER_TIER_OPTIONS.map((opt) => (
                        <FilterCheckboxRow
                          key={opt.value}
                          label={opt.label}
                          checked={selectedPowerTiers.includes(opt.value)}
                          onToggle={() => toggleItem(opt.value, setSelectedPowerTiers)}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E1EFFA] dark:border-[#244668]">
                    <p className="mb-1.5 px-2 text-[11px] font-extrabold uppercase tracking-wider text-[#1677C8] dark:text-[#36BCEB]">
                      Mounting Type
                    </p>
                    <div className="space-y-0.5">
                      {MOUNTING_OPTIONS.map((opt) => (
                        <FilterCheckboxRow
                          key={opt.value}
                          label={opt.label}
                          checked={selectedMountings.includes(opt.value)}
                          onToggle={() => toggleItem(opt.value, setSelectedMountings)}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E1EFFA] dark:border-[#244668]">
                    <p className="mb-1.5 px-2 text-[11px] font-extrabold uppercase tracking-wider text-[#1677C8] dark:text-[#36BCEB]">
                      Connector &amp; Standards
                    </p>
                    <div className="space-y-0.5">
                      {ATTRIBUTE_OPTIONS.map((opt) => (
                        <FilterCheckboxRow
                          key={opt.value}
                          label={opt.label}
                          checked={selectedAttributes.includes(opt.value)}
                          onToggle={() => toggleItem(opt.value, setSelectedAttributes)}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            <div className="flex-1 min-w-0 w-full">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs sm:text-sm font-semibold text-[#35526B] dark:text-[#D5E2EC]">
                  Showing{' '}
                  <span className="font-mono-tech font-extrabold text-[#17324D] dark:text-white">
                    {filtered.length}
                  </span>{' '}
                  of {EV_PRODUCTS.length} certified EV chargers
                </p>

                {activeChips.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    {activeChips.map((chip) => (
                      <button
                        key={chip.key}
                        type="button"
                        onClick={chip.onRemove}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#1677C8]/30 dark:border-[#36BCEB]/40 bg-[#EAF6FF] dark:bg-[#173B5E] px-3 py-1 text-xs font-semibold text-[#1677C8] dark:text-[#36BCEB] hover:border-[#1677C8] dark:hover:border-[#36BCEB] cursor-pointer"
                      >
                        <span>{chip.label}</span>
                        <X className="h-3 w-3" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {filtered.length === 0 ? (
                <div className="rounded-2xl border border-[#CBE0F3] dark:border-[#2C5378] bg-white dark:bg-[#102A43] p-10 text-center">
                  <p className="text-lg font-bold text-[#17324D] dark:text-white">
                    No matching EV chargers found
                  </p>
                  <p className="mt-2 text-sm text-[#35526B] dark:text-[#D5E2EC]">
                    Try adjusting or clearing your selected filters to see all available chargers.
                  </p>
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1677C8] to-[#16A58A] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer hover:brightness-105"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Clear All Filters</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filtered.map((product, idx) => (
                    <DirectionalReveal key={product.id} direction="up" delay={idx * 0.05} className="h-full">
                      <TiltSurface intensity={4.5} className="h-full">
                        <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#CBE0F3] dark:border-[#2C5378] bg-white dark:bg-[#173B5E]/90 shadow-[0_14px_34px_-16px_rgba(22,119,200,0.14)] dark:shadow-[0_18px_40px_-16px_rgba(6,16,28,0.58)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#1677C8] dark:hover:border-[#36BCEB] hover:shadow-[0_22px_48px_-14px_rgba(22,119,200,0.26)] dark:hover:shadow-[0_24px_50px_-14px_rgba(54,188,235,0.3)]">
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#1677C8] via-[#36BCEB] to-[#16A58A] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                          />
                          <Link
                            to={`/ev/products/${product.slug}`}
                            className="relative h-56 w-full bg-gradient-to-b from-[#F3FAFF] via-[#FFFFFF] to-[#EAF6FF] dark:from-[#102A43] dark:via-[#173B5E] dark:to-[#122D48] p-5 flex items-center justify-center overflow-hidden border-b border-[#D7E9F7] dark:border-[#2C5378]"
                          >
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute h-36 w-36 rounded-full bg-[#36BCEB]/16 dark:bg-[#36BCEB]/18 blur-2xl transition-transform duration-500 group-hover:scale-125"
                            />
                            <SafeImage
                              src={product.detailImage}
                              alt={product.fullTitle}
                              className="relative z-10 h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108 drop-shadow-md"
                            />
                          </Link>
                          <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                            <div>
                              <div className="flex items-center gap-2 text-xs text-[#46647E] dark:text-[#AFC6DB]">
                                <span className="font-semibold text-[#1677C8] dark:text-[#36BCEB]">
                                  {product.category} Series
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono-tech">{product.powerRange}</span>
                              </div>
                              <h3 className="mt-2 font-display text-xl font-extrabold text-[#17324D] dark:text-white">
                                <Link
                                  to={`/ev/products/${product.slug}`}
                                  className="hover:text-[#1677C8] dark:hover:text-[#36BCEB] transition-colors"
                                >
                                  {product.fullTitle}
                                </Link>
                              </h3>
                              <p className="mt-2.5 text-sm leading-relaxed text-[#35526B] dark:text-[#D5E2EC]">
                                {product.shortDescription}
                              </p>
                              <ul className="mt-4 space-y-1.5 text-xs text-[#44627C] dark:text-[#C5D8E9]">
                                {product.highlights.slice(0, 2).map((hl, hIdx) => (
                                  <li key={hIdx} className="flex items-start gap-2">
                                    <CheckCircle2 className="h-3.5 w-3.5 text-[#16A58A] shrink-0 mt-0.5" />
                                    <span>{hl}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div className="mt-6 pt-4 border-t border-[#E1EFFA] dark:border-[#2C5378] flex items-center justify-between">
                              <span className="text-xs font-medium text-[#54718B] dark:text-[#AFC6DB]">
                                Available in India
                              </span>
                              <Link
                                to={`/ev/products/${product.slug}`}
                                className="group/cta inline-flex items-center gap-1.5 rounded-lg border border-[#1677C8]/25 dark:border-[#36BCEB]/35 bg-[#EAF6FF] dark:bg-[#102A43]/90 px-3.5 py-1.5 text-xs font-bold text-[#1677C8] dark:text-[#36BCEB] transition-all duration-200 hover:border-transparent hover:bg-[#1677C8] dark:hover:bg-[#36BCEB] hover:text-white dark:hover:text-[#0B2239]"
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
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
