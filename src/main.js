import './style.css'
import {
  profile,
  stats,
  stack,
  buildingNow,
  github,
  services,
  projects,
  journey,
  events,
} from './content.js'

const $ = (sel, root = document) => root.querySelector(sel)
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]
const esc = (s) =>
  String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

const mailComposeHref = (subject = 'Project inquiry') => {
  const q = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: profile.email,
    su: subject,
  })
  return `https://mail.google.com/mail/?${q.toString()}`
}

const icons = {
  sun: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`,
  moon: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5z"/></svg>`,
  copy: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  download: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>`,
  external: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4h6v6M10 14 20 4M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5"/></svg>`,
  check: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg>`,
  pin: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
  code: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m8 6-6 6 6 6M16 6l6 6-6 6"/></svg>`,
  mail: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/></svg>`,
  flame: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2s4 4 4 8a4 4 0 0 1-8 0c0-2 1-3.5 2-5 0 2 1 3 2 3 0-2 0-4 0-6z"/></svg>`,
  star: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 2.8 6.6L22 10l-5 4.4L18.4 22 12 18.2 5.6 22 7 14.4 2 10l7.2-1.4L12 2z"/></svg>`,
  bars: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 20V10M12 20V4M18 20v-7"/></svg>`,
  commit: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 3v6M12 15v6"/></svg>`,
  phone: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>`,
  android: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M17.6 9.5 19 7.1l-1.3-.7-1.5 2.5A8.4 8.4 0 0 0 12 7.5c-1.6 0-3 .4-4.2 1.1L6.3 6.1 5 6.8l1.4 2.4A8.5 8.5 0 0 0 3.5 15v1h17v-1a8.5 8.5 0 0 0-2.9-5.5zM8.5 13.2a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm7 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/></svg>`,
  apple: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M16.7 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.9-3.5.9s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-.1 2.9-2.3c1-.1 2-1.4 2.5-2.5-2.2-1-2.6-3.2-2.6-3.9zM14.8 5.8c.6-.8 1.1-1.9.9-3-1 .1-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.2-.5 2.9-1.4z"/></svg>`,
  api: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h6M14 7h6M9 7v10a2 2 0 0 1-2 2H5M15 7v10a2 2 0 0 0 2 2h2"/></svg>`,
  web: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.8 4 6 4 9s-1.5 6.2-4 9c-2.5-2.8-4-6-4-9s1.5-6.2 4-9z"/></svg>`,
  years: `<svg class="ico ico-3d" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="yA" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse"><stop stop-color="#7ef3ff"/><stop offset="1" stop-color="#1a9dff"/></linearGradient><linearGradient id="yB" x1="18" y1="16" x2="46" y2="48" gradientUnits="userSpaceOnUse"><stop stop-color="#e8fbff"/><stop offset="1" stop-color="#67e8f9"/></linearGradient></defs><circle cx="32" cy="32" r="24" fill="url(#yA)"/><circle cx="32" cy="32" r="17.5" fill="url(#yB)"/><circle cx="32" cy="32" r="17.5" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.2"/><circle cx="32" cy="32" r="2.6" fill="#0c4a6e"/><path d="M32 17.5v15l9.5 5.5" fill="none" stroke="#0c4a6e" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 10v3.4M32 50.6V54M10 32h3.4M50.6 32H54" stroke="#fff" stroke-opacity=".75" stroke-width="2.6" stroke-linecap="round"/><circle cx="23" cy="21" r="3.4" fill="#fff" opacity=".38"/></svg>`,
  apps: `<svg class="ico ico-3d" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="a1" x1="6" y1="6" x2="30" y2="30" gradientUnits="userSpaceOnUse"><stop stop-color="#f9a8d4"/><stop offset="1" stop-color="#db2777"/></linearGradient><linearGradient id="a2" x1="34" y1="6" x2="58" y2="30" gradientUnits="userSpaceOnUse"><stop stop-color="#c4b5fd"/><stop offset="1" stop-color="#7c3aed"/></linearGradient><linearGradient id="a3" x1="6" y1="34" x2="30" y2="58" gradientUnits="userSpaceOnUse"><stop stop-color="#fda4af"/><stop offset="1" stop-color="#e11d48"/></linearGradient><linearGradient id="a4" x1="34" y1="34" x2="58" y2="58" gradientUnits="userSpaceOnUse"><stop stop-color="#fbcfe8"/><stop offset="1" stop-color="#ec4899"/></linearGradient></defs><rect x="5" y="5" width="25" height="25" rx="8" fill="url(#a1)"/><rect x="34" y="5" width="25" height="25" rx="8" fill="url(#a2)"/><rect x="5" y="34" width="25" height="25" rx="8" fill="url(#a3)"/><rect x="34" y="34" width="25" height="25" rx="8" fill="url(#a4)"/><path d="M9 11h11M38 11h11M9 40h11M38 40h11" stroke="#fff" stroke-opacity=".5" stroke-width="2.6" stroke-linecap="round"/><circle cx="13" cy="18" r="2.3" fill="#fff" opacity=".55"/><circle cx="42" cy="18" r="2.3" fill="#fff" opacity=".55"/><circle cx="13" cy="47" r="2.3" fill="#fff" opacity=".55"/><circle cx="42" cy="47" r="2.3" fill="#fff" opacity=".55"/></svg>`,
  certs: `<svg class="ico ico-3d" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="cA" x1="12" y1="8" x2="52" y2="44" gradientUnits="userSpaceOnUse"><stop stop-color="#fde68a"/><stop offset="1" stop-color="#f59e0b"/></linearGradient><linearGradient id="cB" x1="22" y1="16" x2="42" y2="36" gradientUnits="userSpaceOnUse"><stop stop-color="#fff7ed"/><stop offset="1" stop-color="#fbbf24"/></linearGradient><linearGradient id="cR" x1="20" y1="38" x2="44" y2="58" gradientUnits="userSpaceOnUse"><stop stop-color="#fb7185"/><stop offset="1" stop-color="#be123c"/></linearGradient></defs><path d="M24 38 19 56l13-6.5L45 56l-5-18" fill="url(#cR)"/><circle cx="32" cy="28" r="20" fill="url(#cA)"/><circle cx="32" cy="28" r="13.5" fill="url(#cB)"/><circle cx="32" cy="28" r="13.5" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.2"/><path d="m25.8 28.2 3.6 3.6 8.8-8.8" fill="none" stroke="#92400e" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="19" r="3.2" fill="#fff" opacity=".42"/></svg>`,
  events: `<svg class="ico ico-3d" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="eA" x1="8" y1="10" x2="56" y2="56" gradientUnits="userSpaceOnUse"><stop stop-color="#67e8f9"/><stop offset="1" stop-color="#0891b2"/></linearGradient><linearGradient id="eB" x1="14" y1="26" x2="50" y2="54" gradientUnits="userSpaceOnUse"><stop stop-color="#ecfeff"/><stop offset="1" stop-color="#a5f3fc"/></linearGradient><linearGradient id="eH" x1="8" y1="10" x2="56" y2="26" gradientUnits="userSpaceOnUse"><stop stop-color="#22d3ee"/><stop offset="1" stop-color="#4f46e5"/></linearGradient></defs><rect x="8" y="12" width="48" height="42" rx="11" fill="url(#eA)"/><rect x="8" y="12" width="48" height="15" rx="11" fill="url(#eH)"/><rect x="8" y="21" width="48" height="6" fill="url(#eH)"/><rect x="13" y="30" width="38" height="19" rx="5" fill="url(#eB)"/><g fill="#0e7490"><rect x="17" y="33.5" width="6" height="6" rx="1.6"/><rect x="29" y="33.5" width="6" height="6" rx="1.6"/><rect x="41" y="33.5" width="6" height="6" rx="1.6"/><rect x="17" y="42" width="6" height="6" rx="1.6"/><rect x="29" y="42" width="6" height="6" rx="1.6"/></g><rect x="19" y="8" width="5.5" height="11" rx="2.75" fill="#e0f2fe"/><rect x="39.5" y="8" width="5.5" height="11" rx="2.75" fill="#e0f2fe"/><circle cx="19" cy="17" r="2.3" fill="#fff" opacity=".5"/></svg>`,
  gh: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7c-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.3 4.7-4.6 5 .4.3.7 1 .7 2v2.9c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>`,
}

function setTheme(next) {
  document.documentElement.dataset.theme = next
  try {
    localStorage.setItem('theme', next)
  } catch {}
  const btn = $('#theme-toggle')
  if (btn) {
    btn.innerHTML = next === 'dark' ? icons.sun : icons.moon
    btn.setAttribute('aria-label', next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme')
  }
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.content = next === 'dark' ? '#05050f' : '#f5f3ff'
}

function initTheme() {
  const cur = document.documentElement.dataset.theme || 'dark'
  setTheme(cur)
  $('#theme-toggle')?.addEventListener('click', () => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark')
  })
}

function avatarHtml(sizeClass) {
  if (profile.avatar) {
    return `<img class="avatar ${sizeClass}" src="${esc(profile.avatar)}" alt="${esc(profile.name)}" width="116" height="116" decoding="async" />`
  }
  return `<span class="avatar ${sizeClass}" aria-hidden="true">${esc(profile.initials)}</span>`
}

function bindGlow(root = document) {
  $$('.tile, .card, .tl-card, .form-card, .service', root).forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    })
  })
}

function observeReveal(root = document) {
  const els = $$('.reveal', root)
  if (!els.length) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach((el) => el.classList.add('in'))
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('in')
          io.unobserve(en.target)
        }
      })
    },
    { threshold: 0.12 },
  )
  els.forEach((el) => io.observe(el))
}

function padIndex(i, total) {
  return `${String(i + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`
}

function projectCard(p, index, total) {
  const live = p.live
    ? `<a class="btn btn-soft" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">Live ${icons.external}</a>`
    : ''
  return `
    <article class="card reveal" data-category="${esc(p.category)}">
      <a class="cover" href="#/projects/${esc(p.id)}" aria-label="${esc(p.title)} details">
        <img src="${esc(p.image)}" alt="${esc(p.title)} cover" width="640" height="400" loading="lazy" />
        <span class="index-pill">${padIndex(index, total)}</span>
      </a>
      <div class="card-body">
        <div class="meta-row">
          <span class="meta-tag">${esc(p.kind).toUpperCase()} · ${esc(p.status).toUpperCase()}</span>
        </div>
        <h3><a href="#/projects/${esc(p.id)}">${esc(p.title)}</a></h3>
        <p>${esc(p.description)}</p>
        <div class="tag-row">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        <div class="card-links">
          <a class="btn btn-primary" href="#/projects/${esc(p.id)}">Details ›</a>
          ${live}
        </div>
      </div>
    </article>`
}

function heatmapHtml() {
  // Match reference density: ~26 recent weeks, not a clipped 52-week strip
  const weeks = github.weeks.slice(-26)
  const cells = weeks
    .map(
      (week) =>
        `<div class="gh-week">${week.map((v) => `<span class="gh-day lv${v}"></span>`).join('')}</div>`,
    )
    .join('')
  return `<div class="gh-heat" aria-hidden="true">${cells}</div>`
}

function formatGhPush(text) {
  const m = String(text ?? '').match(/^(pushed to)\s+(\S+)(.*)$/i)
  if (!m) return esc(text)
  return `${esc(m[1].toLowerCase())} <b>${esc(m[2])}</b>${esc(m[3])}`
}

function clockSvg() {
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = ((i * 30 - 90) * Math.PI) / 180
    const x1 = 100 + Math.cos(a) * 78
    const y1 = 100 + Math.sin(a) * 78
    const x2 = 100 + Math.cos(a) * 88
    const y2 = 100 + Math.sin(a) * 88
    return `<line class="tick" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" />`
  }).join('')
  return `
    <svg class="clock" viewBox="0 0 200 200" aria-hidden="true">
      <circle class="clock-face" cx="100" cy="100" r="96" />
      ${ticks}
      <line class="hand hand-hour" id="hand-hour" x1="100" y1="100" x2="100" y2="55" />
      <line class="hand hand-min" id="hand-min" x1="100" y1="100" x2="100" y2="40" />
      <line class="hand hand-sec" id="hand-sec" x1="100" y1="100" x2="100" y2="30" />
      <circle class="clock-dot" cx="100" cy="100" r="5" />
    </svg>`
}

function updateClock() {
  const now = new Date()
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: profile.timezone,
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).formatToParts(now)
  const get = (t) => parts.find((p) => p.type === t)?.value || '00'
  const h12 = Number(get('hour'))
  const m = Number(get('minute'))
  const s = Number(get('second'))
  const ap = get('dayPeriod')
  const h = (h12 % 12) + m / 60
  const hourEl = $('#hand-hour')
  const minEl = $('#hand-min')
  const secEl = $('#hand-sec')
  if (hourEl) hourEl.setAttribute('transform', `rotate(${h * 30} 100 100)`)
  if (minEl) minEl.setAttribute('transform', `rotate(${m * 6 + s * 0.1} 100 100)`)
  if (secEl) secEl.setAttribute('transform', `rotate(${s * 6} 100 100)`)
  const digital = $('#clock-digital')
  if (digital) {
    digital.innerHTML = `<span>${String(h12).padStart(2, '0')}</span><span class="cd-s">:</span><span>${String(m).padStart(2, '0')}</span><span class="cd-ap">${esc(ap)}</span>`
  }
  const badge = $('#day-badge')
  if (badge) {
    const hour24 = new Intl.DateTimeFormat('en-GB', {
      timeZone: profile.timezone,
      hour: 'numeric',
      hour12: false,
    }).format(now)
    const night = Number(hour24) >= 19 || Number(hour24) < 6
    badge.textContent = night ? 'Night' : 'Day'
  }
}

function renderBento() {
  const root = $('#bento')
  if (!root) return

  const trackCount = 4
  const techTracks = Array.from({ length: trackCount }, (_, i) => {
    // Interleave the full stack across rows so every skill shows, staggered.
    const row = stack.filter((_, idx) => idx % trackCount === i)
    const sequence = row.length ? row : stack
    const pills = sequence
      .map((t, idx) => `<span class="tech" style="--h:${(idx * 47 + 18 + i * 55) % 360}">${esc(t)}</span>`)
      .join('')
      .repeat(4)
    return `<div class="marquee ${i % 2 ? 'rev' : ''}"><div class="track">${pills}</div></div>`
  }).join('')

  const recent = buildingNow
    .map(
      (r) => `
      <li>
        <a class="row-link" href="#work">
          <span class="row-badge" style="--h:${r.hue}">${esc(r.name.slice(0, 1))}</span>
          <span class="row-text">
            <strong>${esc(r.name)}</strong>
            <span>${esc(r.blurb)}</span>
          </span>
        </a>
      </li>`,
    )
    .join('')

  root.innerHTML = `
    <article class="tile tile-hero reveal">
      <div class="hero-top">
        <div class="avatar-wrap">
          <span class="avatar-pulse" aria-hidden="true"><i></i><i></i><i></i></span>
          ${avatarHtml('avatar-lg')}
          <span class="avatar-dot" title="Available"></span>
        </div>
        <div>
          <p class="status-pill"><span class="live-dot"></span> ${esc(profile.oneLiner)}</p>
        </div>
      </div>
      <h1 class="hero-name">${esc(profile.name)}</h1>
      <p class="hero-role">
        ${esc(profile.roleLead)}
        <span class="chip chip-pink">${esc(profile.roleHighlightA)}</span>,
        <span class="chip chip-green">${esc(profile.roleHighlightB)}</span>
        <span class="dim">${esc(profile.roleTail)}</span>
      </p>
      <p class="hero-pitch">${esc(profile.pitch)}</p>
      <ul class="values">${profile.values.map((v) => `<li>${esc(v)}</li>`).join('')}</ul>
      <div class="hero-cta">
        <a class="btn btn-primary" href="#work">See my work</a>
        <a class="btn btn-soft hero-cv" href="${esc(profile.cvDrive || profile.cv)}" download="Suleman_Hassan_Resume.pdf" target="_blank" rel="noopener noreferrer">Download CV ${icons.download}</a>
        <a class="btn btn-link" href="#contact">Get in touch ›</a>
      </div>
    </article>

    <article class="tile tile-gh reveal">
      <header class="tile-head gh-head">
        <span class="tile-icon tile-icon-gh" aria-hidden="true">${icons.gh}</span>
        <h2 class="gh-title">GitHub</h2>
        <span class="live-pill"><span class="live-dot"></span> Synced</span>
      </header>
      <div class="gh-hero">
        <p class="gh-big">${esc(Number(github.contributions).toLocaleString('en-US'))}</p>
        <p class="gh-big-label">contributions in the last year</p>
      </div>
      ${heatmapHtml()}
      <div class="gh-meta">
        <ul class="gh-stats">
          <li class="gh-stat gh-stat-streak">${icons.flame}<span><b>${esc(github.streak)}</b> day streak</span></li>
          <li class="gh-stat gh-stat-best">${icons.bars}<span>best day <b>${esc(github.bestDay)}</b></span></li>
        </ul>
        <p class="gh-push">${icons.commit}<span>${formatGhPush(github.lastPush)}</span></p>
      </div>
      <div class="gh-totals">
        <div class="gh-total"><span>Repos</span><strong>${esc(github.repos)}</strong></div>
        <div class="gh-total"><span>Followers</span><strong>${esc(github.followers)}</strong></div>
        <div class="gh-total"><span>Stars</span><strong>${esc(github.stars)}</strong></div>
      </div>
      <div class="gh-foot">
        <a class="gh-link" href="${esc(github.url)}" target="_blank" rel="noopener noreferrer">@${esc(github.handle)} ${icons.external}</a>
        <span class="gh-updated">Updated ${esc(github.updated)}</span>
      </div>
    </article>

    <article class="tile reveal">
      <header class="tile-head">
        <span class="tile-icon grad-orange">${icons.code}</span>
        <h2 class="tile-title tt-orange">Building now</h2>
        <span class="count-pill">${buildingNow.length} <small>recent</small></span>
      </header>
      <ul class="rows">${recent}</ul>
    </article>

    <article class="tile tile-clock reveal">
      <header class="tile-head">
        <span class="tile-icon grad-clock">${icons.pin}</span>
        <h2 class="tile-title tt-clock">Local time</h2>
        <span class="count-pill" id="day-badge">Day</span>
      </header>
      ${clockSvg()}
      <div class="clock-digital" id="clock-digital"></div>
      <p class="clock-place">${icons.pin} ${esc(profile.location)}</p>
    </article>

    <article class="tile tile-hello reveal">
      <header class="tile-head">
        <span class="tile-icon grad-pink">${icons.mail}</span>
        <h2 class="tile-title tt-pink">Say hello</h2>
      </header>
      <p class="tile-copy">Open to Flutter, web, and product collaborations.</p>
      <a class="email-link" href="${mailComposeHref()}" target="_blank" rel="noopener noreferrer" title="Compose in Gmail">${esc(profile.email)} ${icons.external}</a>
      <a class="btn btn-primary" href="${mailComposeHref()}" target="_blank" rel="noopener noreferrer">Email me ${icons.mail}</a>
      <p class="mini-label">Open to</p>
      <ul class="pill-list">${profile.openTo.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    </article>

    <article class="tile tile-stack solo reveal">
      <header class="tile-head">
        <span class="tile-icon grad-purple">${icons.code}</span>
        <h2 class="tile-title tt-purple">The Stack</h2>
      </header>
      <div class="stack-marquees">${techTracks}</div>
    </article>
  `
}

function renderStats() {
  const el = $('#stats')
  if (!el) return
  el.hidden = false
  el.innerHTML = `<ul class="stats-grid stats-grid-rich">${stats
    .map((s) => {
      const ico = icons[s.icon] || icons.star
      return `
      <li class="stat-card reveal" data-accent="${esc(s.accent || 'blue')}">
        <div class="stat-top">
          <span class="stat-ico">${ico}</span>
          <strong class="stat-value" data-stat-value>${esc(s.value)}</strong>
        </div>
        <span class="stat-label">${esc(s.label)}</span>
        <span class="stat-hint">${esc(s.hint || '')}</span>
      </li>`
    })
    .join('')}</ul>`
}

function renderWork() {
  const featured = projects.filter((p) => p.featured)
  const list = featured.length ? featured : projects.slice(0, 6)
  const total = projects.length
  const grid = $('#work-grid')
  const all = $('#work-all')
  const more = $('#work-more')
  if (all) all.textContent = `All ${total} projects ›`
  if (grid) {
    grid.innerHTML = list
      .map((p) => projectCard(p, projects.findIndex((x) => x.id === p.id), total))
      .join('')
  }
  if (more) {
    more.innerHTML = `<a class="btn btn-soft" href="#/projects">See all ${total} projects ›</a>`
  }
}

function renderServices() {
  const root = $('#services-grid')
  if (!root) return
  root.innerHTML = services
    .map((s) => {
      const ico = icons[s.icon] || icons.code
      return `
      <article class="tile service reveal">
        <span class="tile-icon grad-blue">${ico}</span>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.copy)}</p>
      </article>`
    })
    .join('')
}

function typeClass(type) {
  return `t-${String(type || 'work').toLowerCase()}`
}

function sortJourney(items) {
  return [...items].sort((a, b) => {
    const end = String(b.end || '').localeCompare(String(a.end || ''))
    if (end) return end
    return String(b.start || '').localeCompare(String(a.start || ''))
  })
}

function renderJourney(filter = 'All') {
  const filters = $('#journey-filters')
  const list = $('#timeline')
  const types = ['All', ...new Set(journey.map((j) => j.type))]
  if (filters && !filters.dataset.ready) {
    filters.innerHTML = types
      .map(
        (t) =>
          `<button type="button" class="filter" data-filter="${esc(t)}" aria-pressed="${t === 'All'}">${esc(t)}</button>`,
      )
      .join('')
    filters.dataset.ready = '1'
    filters.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]')
      if (!btn) return
      $$('.filter', filters).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)))
      renderJourney(btn.dataset.filter)
      observeReveal(list)
      bindGlow(list)
    })
  }
  const items = sortJourney(
    journey.filter((j) => filter === 'All' || j.type === filter),
  )
  if (list) {
    list.innerHTML = items
      .map((j) => {
        const tc = typeClass(j.type)
        return `
      <li class="tl-item reveal">
        <span class="tl-dot ${tc}" aria-hidden="true"></span>
        <article class="tl-card">
          <div class="tl-meta">
            <time class="tl-when" datetime="${esc(j.start || '')}">${esc(j.when)}</time>
            <span class="type-pill ${tc}">${esc(j.type)}</span>
          </div>
          <h3>${esc(j.title)}</h3>
          <p class="tl-org">${esc(j.org)}</p>
          <p class="tl-desc">${esc(j.description)}</p>
        </article>
      </li>`
      })
      .join('')
  }
}

function eventCounts() {
  const conferences = events.filter((e) => e.kind === 'Conference').length
  const meetups = events.filter((e) => e.kind === 'Meetup').length
  const masterclasses = events.filter((e) => e.kind === 'Masterclass').length
  const parts = []
  if (conferences) parts.push(`${conferences} conference${conferences === 1 ? '' : 's'}`)
  if (meetups) parts.push(`${meetups} meetup${meetups === 1 ? '' : 's'}`)
  if (masterclasses) parts.push(`${masterclasses} masterclass${masterclasses === 1 ? '' : 'es'}`)
  return `${events.length} events · ${parts.join(' · ')}`
}

function renderEvents(filter = 'All') {
  const grid = $('#events-grid')
  const section = $('#events')
  const filters = $('#events-filters')
  const sub = $('#events-sub')
  if (!grid || !section) return
  if (!events.length) {
    section.hidden = true
    return
  }
  section.hidden = false
  if (sub) sub.textContent = eventCounts()

  const kinds = ['All', ...new Set(events.map((e) => e.kind))]
  if (filters) {
    filters.hidden = false
    if (!filters.dataset.ready) {
      filters.innerHTML = kinds
        .map(
          (k) =>
            `<button type="button" class="filter" data-filter="${esc(k)}" aria-pressed="${k === 'All'}">${esc(k)}</button>`,
        )
        .join('')
      filters.dataset.ready = '1'
      filters.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-filter]')
        if (!btn) return
        $$('.filter', filters).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)))
        renderEvents(btn.dataset.filter)
        observeReveal(grid)
        bindGlow(grid)
      })
    }
  }

  const list = events.filter((e) => filter === 'All' || e.kind === filter)
  grid.innerHTML = list
    .map(
      (e) => `
    <article class="card reveal" data-kind="${esc(e.kind)}">
      <div class="cover">
        <img src="${esc(e.image)}" alt="${esc(e.title)}" width="640" height="400" loading="lazy" />
      </div>
      <div class="card-body">
        <div class="meta-row">
          <span class="type-pill t-${esc(String(e.kind).toLowerCase())}">${esc(e.kind)}</span>
          <span class="meta-tag">${esc(e.year || e.when)}</span>
        </div>
        <h3>${esc(e.title)}</h3>
        <p class="ev-org">${esc(e.org)}</p>
        <p>${esc(e.description)}</p>
        <div class="tag-row">${(e.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        ${
          e.certUrl
            ? `<a class="btn btn-soft cert-link" href="${esc(e.certUrl)}" target="_blank" rel="noopener noreferrer">View certificate ${icons.external}</a>`
            : e.link
              ? `<a class="btn btn-soft cert-link" href="${esc(e.link)}" target="_blank" rel="noopener noreferrer">View post ${icons.external}</a>`
              : ''
        }
      </div>
    </article>`,
    )
    .join('')
}

function renderContact() {
  const root = $('#contact-root')
  if (!root) return
  root.innerHTML = `
    <div class="reveal">
      <h2 class="section-title big" id="contact-title">Let's talk<span class="dot">.</span></h2>
      <p class="section-sub">Got a Flutter app, a website, or a freelance brief? Tell me what you're building and let's ship it.</p>
      <p class="mini-label">Or find me where you already are</p>
      <div class="find-me">
        <a class="find-row" href="${mailComposeHref()}" target="_blank" rel="noopener noreferrer" title="Compose in Gmail"><span>Email</span><span>${esc(profile.email)}</span>${icons.external}</a>
        <a class="find-row" href="${esc(profile.github)}" target="_blank" rel="noopener noreferrer"><span>GitHub</span><span>@${esc(github.handle)}</span>${icons.external}</a>
        <a class="find-row" href="${esc(profile.linkedin)}" target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><span>suleman-hassan</span>${icons.external}</a>
      </div>
    </div>
  `
}

function renderFooter() {
  const el = $('#footer')
  if (!el) return
  el.innerHTML = `
    <p>© ${new Date().getFullYear()} ${esc(profile.name)}. ${esc(profile.location)}.</p>
    <nav aria-label="Footer">
      <a href="#work">Work</a>
      <a href="#journey">Journey</a>
      <a href="#events">Events</a>
      <a href="#contact">Contact</a>
      <a href="${esc(profile.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a href="${mailComposeHref()}" target="_blank" rel="noopener noreferrer">Email</a>
    </nav>
  `
}

function renderProjectsPage(filter = 'All') {
  const sub = $('#projects-sub')
  const filters = $('#projects-filters')
  const grid = $('#projects-grid')
  const cats = ['All', ...new Set(projects.map((p) => p.category))]
  if (sub) sub.textContent = `${projects.length} projects across mobile apps, systems, and client work.`
  if (filters && !filters.dataset.ready) {
    filters.innerHTML = cats
      .map(
        (c) =>
          `<button type="button" class="filter" data-filter="${esc(c)}" aria-pressed="${c === 'All'}">${esc(c)}</button>`,
      )
      .join('')
    filters.dataset.ready = '1'
    filters.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]')
      if (!btn) return
      $$('.filter', filters).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)))
      renderProjectsPage(btn.dataset.filter)
      observeReveal(grid)
      bindGlow(grid)
    })
  }
  const list = projects.filter((p) => filter === 'All' || p.category === filter)
  if (grid) {
    grid.innerHTML = list
      .map((p) => projectCard(p, projects.findIndex((x) => x.id === p.id), projects.length))
      .join('')
  }
}

function renderProjectDetail(id) {
  const root = $('[data-view="project"]')
  if (!root) return
  const idx = projects.findIndex((p) => p.id === id)
  const p = projects[idx]
  if (!p) {
    location.hash = '#/projects'
    return
  }
  const prev = projects[(idx - 1 + projects.length) % projects.length]
  const next = projects[(idx + 1) % projects.length]
  const live = p.live
    ? `<a class="btn btn-primary" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">Visit live site ${icons.external}</a>`
    : ''
  root.innerHTML = `
    <a class="back-link" href="#/projects">← All projects</a>
    <header class="pd-head reveal">
      <div class="pd-eyebrow">
        <span class="type-pill" data-type="Work">${esc(p.category)}</span>
        <span class="meta-tag">${esc(p.kind).toUpperCase()} · ${esc(p.status).toUpperCase()}</span>
      </div>
      <h1 class="pd-title" tabindex="-1">${esc(p.title)}</h1>
      <p class="pd-lede">${esc(p.description)}</p>
      <div class="pd-actions">${live}<a class="btn btn-soft" href="#contact">Discuss a similar project</a></div>
    </header>
    <figure class="pd-shot pd-cover reveal">
      <img src="${esc(p.image)}" alt="${esc(p.title)} preview" width="1200" height="600" />
    </figure>
    <div class="pd-body reveal">
      <div class="pd-main">
        <h2>What it does</h2>
        <ul class="pd-list">${p.bullets.map((b) => `<li>${icons.check}<span>${esc(b)}</span></li>`).join('')}</ul>
        <h2>Stack</h2>
        <div class="tag-row">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      </div>
      <aside class="tile pd-facts">
        <dl>
          <div><dt>Category</dt><dd>${esc(p.category)}</dd></div>
          <div><dt>Type</dt><dd>${esc(p.kind)}</dd></div>
          <div><dt>Status</dt><dd>${esc(p.status)}</dd></div>
          <div><dt>My role</dt><dd>${esc(p.role)}</dd></div>
        </dl>
      </aside>
    </div>
    <nav class="pd-nav" aria-label="Adjacent projects">
      <a class="pd-nav-card" href="#/projects/${esc(prev.id)}">
        <span class="mini-label">Previous</span>
        <strong>${esc(prev.title)}</strong>
        <small>${esc(prev.kind)}</small>
      </a>
      <a class="pd-nav-card next" href="#/projects/${esc(next.id)}">
        <span class="mini-label">Next</span>
        <strong>${esc(next.title)}</strong>
        <small>${esc(next.kind)}</small>
      </a>
    </nav>
  `
  root.querySelector('.pd-title')?.focus({ preventScroll: true })
}

function setView(name) {
  $$('[data-view]').forEach((el) => {
    el.hidden = el.getAttribute('data-view') !== name
  })
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
}

function parseRoute() {
  const hash = location.hash || '#top'
  if (hash.startsWith('#/projects/')) {
    const id = hash.slice('#/projects/'.length).split(/[?#]/)[0]
    setView('project')
    renderProjectDetail(id)
    observeReveal($('[data-view="project"]'))
    bindGlow($('[data-view="project"]'))
    return
  }
  if (hash.startsWith('#/projects')) {
    setView('projects')
    renderProjectsPage()
    observeReveal($('[data-view="projects"]'))
    bindGlow($('[data-view="projects"]'))
    $('#projects-title')?.focus({ preventScroll: true })
    return
  }
  setView('home')
  const id = hash.replace(/^#/, '') || 'top'
  if (id && id !== 'top') {
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    })
  }
}

function initScrollSpy() {
  const map = [
    ['top', null],
    ['work', 'work'],
    ['services', 'work'],
    ['journey', 'journey'],
    ['events', 'events'],
    ['contact', 'contact'],
  ]
  const links = $$('[data-nav]')
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return
        const key = map.find(([id]) => id === en.target.id)?.[1] ?? null
        links.forEach((a) => a.classList.toggle('active', key != null && a.dataset.nav === key))
      })
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
  )
  map.forEach(([id]) => {
    const el = document.getElementById(id)
    if (el) io.observe(el)
  })
}

function fillChrome() {
  $$('[data-name]').forEach((el) => {
    el.textContent = profile.name
  })
  $$('[data-avatar-sm]').forEach((el) => {
    if (profile.avatar) {
      const img = document.createElement('img')
      img.className = el.className
      img.src = profile.avatar
      img.alt = profile.name
      img.width = 32
      img.height = 32
      img.decoding = 'async'
      el.replaceWith(img)
    } else {
      el.textContent = profile.initials
    }
  })
}

function ensureExtraStyles() {
  // Small additions for classes fareha CSS expects but we generate
  let style = $('#extra-styles')
  if (!style) {
    style = document.createElement('style')
    style.id = 'extra-styles'
    document.head.appendChild(style)
  }
  style.textContent = `
    .tile-gh{display:flex;flex-direction:column;justify-content:space-between;gap:0;padding:24px;min-height:100%;height:100%;box-sizing:border-box}
    .tile-gh .gh-head{display:flex;align-items:center;gap:10px;margin:0}
    .tile-gh .tile-icon-gh{background:#fff;color:#0d1117;border-radius:9px;width:32px;height:32px;flex:none}
    .tile-gh .tile-icon-gh .ico{width:17px;height:17px}
    .tile-gh .gh-title{margin:0;font-size:17px;font-weight:650;letter-spacing:-.02em;color:var(--text);background:none;-webkit-text-fill-color:unset}
    .tile-gh .live-pill{margin-left:auto;padding:4px 10px;border:1px solid color-mix(in srgb,#3fb950 55%,transparent);border-radius:999px;background:color-mix(in srgb,#3fb950 10%,transparent);color:#3fb950;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;gap:6px}
    .tile-gh .live-pill .live-dot{width:6px;height:6px;background:#3fb950;animation:none;box-shadow:none}
    .tile-gh .gh-hero{margin:0}
    .tile-gh .gh-big{margin:0;font-size:clamp(48px,5.6vw,56px);font-weight:650;line-height:1;letter-spacing:-.05em;font-variant-numeric:tabular-nums;color:var(--text)}
    .tile-gh .gh-big-label{margin:6px 0 0;font-size:14px;line-height:1.3;color:var(--muted)}
    .tile-gh .gh-heat{display:flex;justify-content:space-between;gap:3px;width:100%;overflow:visible;padding:0;margin:0;border:0;border-radius:0;background:transparent}
    .tile-gh .gh-week{display:grid;gap:3px;flex:none}
    .tile-gh .gh-day{width:8px;height:8px;border-radius:2px;background:#161b22}
    .tile-gh .gh-day.lv1{background:#0e4429}
    .tile-gh .gh-day.lv2{background:#006d32}
    .tile-gh .gh-day.lv3{background:#26a641}
    .tile-gh .gh-day.lv4{background:#39d353}
    :root[data-theme=light] .tile-gh .gh-day{background:#ebedf0}
    :root[data-theme=light] .tile-gh .gh-day.lv1{background:#9be9a8}
    :root[data-theme=light] .tile-gh .gh-day.lv2{background:#40c463}
    :root[data-theme=light] .tile-gh .gh-day.lv3{background:#30a14e}
    :root[data-theme=light] .tile-gh .gh-day.lv4{background:#216e39}
    .tile-gh .gh-meta{display:grid;gap:10px;margin:0}
    .tile-gh .gh-stats{display:flex;flex-wrap:nowrap;align-items:center;gap:16px;margin:0;font-size:13.5px;color:var(--muted);white-space:nowrap}
    .tile-gh .gh-stat{display:inline-flex;align-items:center;gap:7px;min-width:0}
    .tile-gh .gh-stat .ico{width:14px;height:14px;flex:none}
    .tile-gh .gh-stat-streak .ico{color:#ff9f0a}
    .tile-gh .gh-stat-best .ico{color:#3fb950}
    .tile-gh .gh-stat b{color:var(--text);font-weight:650}
    .tile-gh .gh-push{display:flex;align-items:center;gap:7px;margin:0;font-size:13.5px;line-height:1.35;color:var(--muted)}
    .tile-gh .gh-push .ico{width:14px;height:14px;margin-top:0;color:#3fb950;flex:none}
    .tile-gh .gh-push b{color:var(--text);font-weight:650}
    .tile-gh .gh-totals{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:0;padding:0}
    .tile-gh .gh-total{padding:14px 8px 12px;border:1px solid var(--line);border-radius:14px;background:color-mix(in srgb,var(--bg) 88%,transparent);text-align:center}
    .tile-gh .gh-total span{display:block;font-size:10px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--faint)}
    .tile-gh .gh-total strong{display:block;margin-top:6px;font-size:20px;font-weight:650;letter-spacing:-.025em;color:var(--text)}
    .tile-gh .gh-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0;flex-wrap:nowrap}
    .tile-gh .gh-link{display:inline-flex;align-items:center;gap:5px;margin:0;padding:0;font-size:13px;font-weight:600;color:var(--link);min-width:0}
    .tile-gh .gh-link .ico{width:12px;height:12px;flex:none}
    .tile-gh .gh-link:hover{text-decoration:underline;text-underline-offset:3px}
    .tile-gh .gh-updated{font-size:12px;color:var(--faint);white-space:nowrap}
    @container (max-width: 300px){
      .tile-gh .gh-day{width:7px;height:7px}
      .tile-gh .gh-stats{gap:12px;font-size:12.5px}
    }
    .stack-marquees{display:grid;gap:10px;margin-top:4px}
    .marquee{overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
    .marquee .track{display:flex;gap:10px;width:max-content;animation:scroll 80s linear infinite}
    .marquee.rev .track{animation-direction:reverse;animation-duration:95s}
    .marquee:nth-child(3) .track{animation-duration:88s}
    .marquee:nth-child(4) .track{animation-duration:102s}
    .marquee:hover .track{animation-play-state:paused}
    .tile-stack .tech{font-size:13px;padding:8px 14px}
    .stats-grid-rich{gap:14px}
    .stat-card{position:relative;overflow:hidden;display:grid;gap:6px;padding:22px 22px 20px;border:1px solid var(--line);border-radius:var(--r-lg);background:
      radial-gradient(120% 90% at 100% 0%,color-mix(in srgb,var(--accent,var(--blue)) 18%,transparent),transparent 55%),
      var(--surface);transition:transform .35s var(--ease),border-color .3s,box-shadow .3s}
    .stat-card:hover{transform:translateY(-4px);border-color:color-mix(in srgb,var(--accent,var(--blue)) 45%,transparent);box-shadow:0 16px 40px color-mix(in srgb,var(--accent,var(--blue)) 12%,transparent)}
    .stat-card[data-accent=blue]{--accent:var(--blue)}
    .stat-card[data-accent=pink]{--accent:var(--pink)}
    .stat-card[data-accent=orange]{--accent:var(--orange)}
    .stat-card[data-accent=green]{--accent:var(--green)}
    .stat-top{display:flex;align-items:center;justify-content:space-between;gap:14px}
    .stats-grid-rich .stat-ico,.stat-card .stat-ico{display:grid!important;place-items:center;align-content:center;justify-items:center;width:64px;height:64px;margin:0!important;padding:0;flex:none;line-height:0;border-radius:20px;color:var(--accent);background:
      radial-gradient(120% 100% at 30% 20%,color-mix(in srgb,var(--accent) 28%,transparent),transparent 60%),
      color-mix(in srgb,var(--accent) 12%,var(--surface-2));
      border:1px solid color-mix(in srgb,var(--accent) 38%,transparent);
      box-shadow:inset 0 1px 0 color-mix(in srgb,#fff 12%,transparent),0 10px 24px color-mix(in srgb,var(--accent) 18%,transparent)}
    .stats-grid-rich .stat-ico .ico,.stats-grid-rich .stat-ico .ico-3d,.stat-card .stat-ico svg{width:42px!important;height:42px!important;max-width:42px;max-height:42px;display:block;margin:0;padding:0;flex:none;overflow:visible;filter:drop-shadow(0 4px 8px color-mix(in srgb,var(--accent) 35%,transparent))}
    .stats-grid-rich .stat-label,.stats-grid-rich .stat-hint{margin-top:0}
    .stats-grid-rich .stat-hint{margin-top:2px}
    @media (max-width:720px){
      .stats-grid-rich .stat-ico,.stat-card .stat-ico{width:56px;height:56px;border-radius:18px}
      .stats-grid-rich .stat-ico .ico,.stats-grid-rich .stat-ico .ico-3d,.stat-card .stat-ico svg{width:38px!important;height:38px!important;max-width:38px;max-height:38px}
    }
    .stat-value{font-size:clamp(34px,4.2vw,46px);font-weight:650;letter-spacing:-.04em;line-height:1;background:linear-gradient(135deg,var(--text),var(--accent));-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}
    .stat-label{font-size:15px;font-weight:600;letter-spacing:-.01em}
    .stat-hint{font-size:13px;color:var(--muted);line-height:1.35}
    .t-conference{--c: var(--blue)}
    .t-meetup{--c: var(--green)}
    .t-masterclass{--c: var(--orange)}
    .card .ev-org{margin-top:-2px;margin-bottom:2px;font-size:15px;color:var(--muted)}
    .type-pill{padding:3px 10px;border:1px solid color-mix(in srgb,var(--c,var(--blue)) 35%,transparent);border-radius:999px;font-size:12px;font-weight:600;color:var(--c,var(--blue));background:color-mix(in srgb,var(--c,var(--blue)) 14%,transparent)}
    @keyframes scroll{to{transform:translateX(-50%)}}
    .cover{position:relative;display:block;aspect-ratio:16/10;overflow:hidden;background:#000}
    .cover img{width:100%;height:100%;object-fit:cover}
    .index-pill{position:absolute;left:14px;top:14px;padding:6px 10px;border-radius:999px;background:#00000099;color:#fff;font-size:12px;font-weight:600;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
    .btn-soft{background:var(--surface-2);color:var(--text);border:1px solid var(--line)}
    .btn-soft:hover{background:color-mix(in srgb,var(--surface-2) 70%,var(--text) 8%)}
    .find-me{display:grid;gap:10px;margin-top:14px;width:100%;min-width:0}
    .find-row{display:grid;grid-template-columns:110px minmax(0,1fr) auto;gap:12px;align-items:center;padding:16px 18px;border:1px solid var(--line);border-radius:16px;background:var(--surface);min-width:0;box-sizing:border-box}
    .find-row span:first-child{font-weight:600}
    .find-row span:nth-child(2){color:var(--muted);overflow-wrap:anywhere}
    .find-row .ico{width:16px;height:16px;flex:none;opacity:.75}
    @media (max-width:520px){
      .find-row{grid-template-columns:minmax(0,1fr) auto;gap:8px 12px;padding:14px 16px}
      .find-row span:first-child{grid-column:1 / -1;font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);font-weight:600}
      .find-row span:nth-child(2){color:var(--text);font-weight:500}
    }
    img.avatar{object-fit:cover;display:block;padding:0;background:var(--surface-2);position:relative;z-index:1}
    .avatar-wrap{position:relative;width:fit-content;isolation:isolate}
    .avatar-pulse{position:absolute;inset:50% auto auto 50%;width:116px;height:116px;transform:translate(-50%,-50%);pointer-events:none;z-index:0}
    .avatar-pulse i{position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(236,72,153,.55);box-shadow:0 0 0 1px rgba(79,70,229,.18);animation:avatar-beat 2.4s ease-out infinite}
    .avatar-pulse i:nth-child(2){animation-delay:.7s}
    .avatar-pulse i:nth-child(3){animation-delay:1.4s}
    .avatar-dot{z-index:2}
    @keyframes avatar-beat{
      0%{transform:scale(.92);opacity:.65}
      65%{transform:scale(1.72);opacity:0}
      100%{transform:scale(1.72);opacity:0}
    }
    html.has-cursor,html.has-cursor *{cursor:none!important}
    #cursor{position:fixed;inset:0;z-index:10000;pointer-events:none;opacity:0;transition:opacity .2s ease}
    #cursor.is-on.is-visible{opacity:1}
    #cursor .cursor-dot,#cursor .cursor-ring{position:fixed;top:0;left:0;border-radius:50%;will-change:transform}
    #cursor .cursor-dot{
      width:8px;height:8px;background:#2fe6ff;
      box-shadow:0 0 10px 3px rgba(47,230,255,.55),0 0 28px 8px rgba(47,230,255,.22);
      transition:width .2s var(--ease),height .2s var(--ease),background .2s,box-shadow .2s;
    }
    #cursor .cursor-ring{
      width:40px;height:40px;border:1.5px solid rgba(47,230,255,.9);
      background:radial-gradient(circle,rgba(47,230,255,.18) 0%,rgba(47,230,255,.05) 42%,transparent 70%);
      box-shadow:0 0 18px rgba(47,230,255,.2);
      transition:width .22s var(--ease),height .22s var(--ease),border-color .2s,background .2s,opacity .2s;
    }
    #cursor.is-hover .cursor-dot{width:6px;height:6px;background:#7ef3ff}
    #cursor.is-hover .cursor-ring{width:54px;height:54px;border-color:#2fe6ff;background:radial-gradient(circle,rgba(47,230,255,.22) 0%,transparent 68%)}
    #cursor.is-down .cursor-ring{width:28px;height:28px;opacity:.75}
    #cursor.is-down .cursor-dot{width:10px;height:10px}
    .btn-primary{background:linear-gradient(135deg,#4f46e5,#ec4899);border:0;box-shadow:0 4px 20px rgba(79,70,229,.4)}
    .btn-primary:hover{filter:brightness(1.05);box-shadow:0 8px 30px rgba(236,72,153,.35)}
    .section-title .dot{background:linear-gradient(90deg,#06b6d4,#ec4899);-webkit-background-clip:text;background-clip:text;color:transparent}
    .live-dot,.avatar-dot{background:#2fe6ff!important;box-shadow:0 0 0 0 rgba(47,230,255,.45)}
    @media (max-width:720px){
      .avatar-pulse{width:88px;height:88px}
    }
    @media (prefers-reduced-motion:reduce){
      .avatar-pulse i{animation:none;opacity:.28;transform:scale(1.25)}
    }
    .tl-dot[data-type=Work]{background:var(--blue)}
    .tl-dot[data-type=Learning]{background:var(--orange)}
    .tl-dot[data-type=Community]{background:var(--green)}
    .type-pill[data-type=Work]{color:var(--blue);border-color:color-mix(in srgb,var(--blue) 35%,transparent);background:color-mix(in srgb,var(--blue) 12%,transparent)}
    .type-pill[data-type=Learning]{color:var(--orange);border-color:color-mix(in srgb,var(--orange) 35%,transparent);background:color-mix(in srgb,var(--orange) 12%,transparent)}
    .type-pill[data-type=Community]{color:var(--green);border-color:color-mix(in srgb,var(--green) 35%,transparent);background:color-mix(in srgb,var(--green) 12%,transparent)}
    .card p{font-size:15px;color:var(--muted);line-height:1.45}
    .email-link{display:inline-flex;align-items:center;gap:8px;max-width:100%;margin:12px 0 14px;padding:14px 16px;border:1px solid var(--line);border-radius:14px;background:var(--surface-2);color:var(--link);font-size:15px;font-weight:600;letter-spacing:-.01em;overflow-wrap:anywhere;text-decoration:none;transition:border-color .2s var(--ease),background .2s var(--ease)}
    .email-link:hover{border-color:color-mix(in srgb,var(--link) 40%,var(--line));background:color-mix(in srgb,var(--link) 10%,var(--surface-2));text-decoration:underline}
    .email-link .ico{width:14px;height:14px;flex:none;opacity:.8}
    .tile-hello .btn{width:fit-content;max-width:100%}
    .container{width:min(100% - 32px,var(--max));margin-inline:auto;box-sizing:border-box}
    .bento,.stats-grid,.work-grid,.services-grid,.timeline,.filters{width:100%;min-width:0}
    .tile,.card,.service,.stat-card,.tl-card{min-width:0;box-sizing:border-box}
    .section-head{gap:16px}
    .hero-cta{width:100%}
    @media (max-width:920px){
      .bento{grid-template-columns:repeat(2,minmax(0,1fr))}
      .tile-hero,.tile-stack.solo{grid-column:1 / -1}
      .tile-gh{grid-row:auto}
      .stats-grid,.stats-grid-rich{grid-template-columns:repeat(2,minmax(0,1fr))}
      .work-grid,.services-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
      .section-head{align-items:flex-start}
    }
    @media (max-width:720px){
      .container{width:min(100% - 24px,var(--max))}
      .nav{flex-wrap:wrap;justify-content:center;gap:8px 10px;padding:10px 12px}
      .nav-sep{display:none}
      .bento,.work-grid,.services-grid{grid-template-columns:minmax(0,1fr);gap:12px}
      .tile-hero,.tile-gh,.tile-hello,.tile-stack,.tile-clock{grid-column:1 / -1;grid-row:auto}
      .tile,.card,.service{padding:18px}
      .tile-hero{padding:22px}
      .hero-cta{flex-direction:column;align-items:stretch;gap:10px;padding-top:24px}
      .hero-cta .btn,.hero-cta .btn-link{width:100%;justify-content:center;text-align:center}
      .stats-grid,.stats-grid-rich{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
      .stat-card{padding:16px}
      .section-head{flex-direction:column;align-items:stretch}
      .section-head .btn,.section-head .all-link{align-self:flex-start}
      .filters{flex-wrap:wrap;width:100%}
      .footer{flex-direction:column;align-items:flex-start;gap:12px}
      .footer nav{flex-wrap:wrap;gap:10px 14px}
      .email-link{width:100%;box-sizing:border-box}
      .tile-hello .btn{width:100%;justify-content:center}
      .pd-actions{flex-direction:column;align-items:stretch}
      .pd-actions .btn{width:100%;justify-content:center}
    }
    @media (max-width:420px){
      .container{width:min(100% - 16px,var(--max))}
      .stats-grid,.stats-grid-rich{grid-template-columns:minmax(0,1fr)}
      .nav-link{font-size:13px}
    }
  `
}

function dismissSplash() {
  const splash = $('#splash')
  if (!splash || splash.classList.contains('is-done')) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const finish = () => {
    splash.classList.add('is-done')
    splash.setAttribute('aria-hidden', 'true')
    window.setTimeout(() => splash.remove(), reduce ? 0 : 600)
  }
  if (reduce) {
    finish()
    return
  }
  window.setTimeout(finish, 1280)
}

function initCursor() {
  const root = $('#cursor')
  if (!root) return
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!fine || reduce) {
    root.remove()
    return
  }

  const ring = root.querySelector('.cursor-ring')
  const dot = root.querySelector('.cursor-dot')
  document.documentElement.classList.add('has-cursor')
  root.classList.add('is-on')

  let x = window.innerWidth / 2
  let y = window.innerHeight / 2
  let rx = x
  let ry = y
  let hovering = false

  const move = (e) => {
    x = e.clientX
    y = e.clientY
    root.classList.add('is-visible')
  }
  const leave = () => root.classList.remove('is-visible')
  const down = () => root.classList.add('is-down')
  const up = () => root.classList.remove('is-down')

  document.addEventListener('pointermove', move, { passive: true })
  document.addEventListener('pointerdown', down, { passive: true })
  document.addEventListener('pointerup', up, { passive: true })
  document.documentElement.addEventListener('mouseleave', leave)

  document.addEventListener(
    'pointerover',
    (e) => {
      const hit = e.target.closest('a, button, [role="button"], input, textarea, select, label, .btn, .filter, .find-row, .card, .tile')
      hovering = Boolean(hit)
      root.classList.toggle('is-hover', hovering)
    },
    { passive: true },
  )

  const tick = () => {
    rx += (x - rx) * 0.18
    ry += (y - ry) * 0.18
    if (dot) {
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
    }
    if (ring) {
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`
    }
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

function boot() {
  ensureExtraStyles()
  fillChrome()
  initTheme()
  initCursor()
  renderBento()
  renderStats()
  renderWork()
  renderServices()
  renderJourney()
  renderEvents()
  renderContact()
  renderFooter()
  parseRoute()
  observeReveal()
  bindGlow()
  initScrollSpy()
  updateClock()
  setInterval(updateClock, 1000)
  window.addEventListener('hashchange', parseRoute)
  dismissSplash()
}

boot()
