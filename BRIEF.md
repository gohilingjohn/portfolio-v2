# Portfolio v2 — Employer-Facing Build Brief

Build a NEW single-page portfolio site in THIS directory (/home/john/portfolio-v2) using Vite + vanilla JS. This is the exact contract for the build. Implement it faithfully. The copy below is final and must be used VERBATIM (only escape HTML entities where required, e.g. & -> &amp;).

## Hard rules (non-negotiable)

1. ZERO em dashes (—) anywhere in code, copy, comments or metadata. Use colons, commas, periods or parentheses instead.
2. ZERO emojis anywhere. All icons are inline SVG line icons (stroke="currentColor", stroke-width="1.8", stroke-linecap/linejoin="round"), hand-drawn style.
3. No AI-slop writing: the copy is provided, do not rewrite it, do not add filler, do not add "welcome to my portfolio" style lines.
4. Content must be visible without JavaScript. Animations are progressive enhancement only (use IntersectionObserver + a .in class, never hide content behind JS).
5. Accessibility: skip link, :focus-visible outlines, aria-expanded + aria-controls on the mobile menu button, semantic landmarks (header/nav/main/section/footer), lang="en".
6. prefers-reduced-motion: disable all animations/transitions.
7. Opsec: no real surnames, no Facebook page names or handles, no IP addresses. "John" only. Generic project descriptions only.
8. Dark theme only. Colors below.

## Stack & files

- Vite (package.json: dev/build/preview scripts, vite ^5.4.0 devDependency, "type": "module").
- index.html at repo root (Vite convention), public/style.css, public/avatar.svg, public/og.png (these two assets ALREADY exist in public/, reuse them, do not regenerate), main.js at repo root.
- Run `npm install` then `npm run build` and fix anything that fails before finishing.

## Design system (exact tokens)

```
--bg: #0b0b10            (page background)
--bg-soft: #12121a       (skip link / panels)
--card: rgba(255,255,255,0.03)
--card-hover: rgba(255,255,255,0.05)
--border: rgba(255,255,255,0.08)
--text: #e7e7ef
--muted: #9a9ab0
--violet: #7c3aed
--violet-soft: rgba(124,58,237,0.12)
--cyan: #22d3ee
--warm: #fbbf24
--grad: linear-gradient(90deg, #a78bfa, #67e8f9)
--ease: cubic-bezier(0.22, 0.61, 0.36, 1)
```

- Fonts: Space Grotesk (400-700) for h1/h2/h3/nav-brand/footer strong; Inter (400-600) for body. Google Fonts link in head. color-scheme: dark on :root. html { scroll-behavior: smooth; scroll-padding-top: 84px; }.
- Headings: letter-spacing -0.02/-0.03em, line-height ~1.05-1.15, text-wrap: balance.
- Body line-height 1.65, -webkit-font-smoothing: antialiased, overflow-x: hidden.
- ::selection violet tint. :focus-visible { outline: 2px solid var(--cyan); outline-offset: 3px; }.

## Page structure (top to bottom)

1. Skip link "Skip to content" -> #main (visually hidden until focused, fixed top-left, cyan border).
2. Scroll progress bar: fixed 2px top gradient bar, width set by JS on scroll.
3. Sticky nav: translucent blur (rgba(11,11,16,0.72), backdrop-filter blur(14px)), bottom border. Brand "john." (cyan dot accent, avatar svg 28px, hover spin). Links: How it works / Work / Skills / About + pill CTA "Contact". Gradient underline hover (scaleX). MOBILE (max-width 640px): links hidden, hamburger button (3 bars -> X on open, aria-expanded, panel drops below nav, full width, blur bg, close on link click / Escape / outside click). Toggle hidden on desktop.
4. HERO (centered, padding ~84px, relative, overflow hidden, three drifting blurred orbs: violet top-left 480px, cyan top-right 420px, faint warm amber bottom 340px; slow 20s alternate drift).
   - "Open to work" pill: small bordered chip, pulsing green dot (#34d399 with expanding box-shadow ring), text muted.
   - Avatar 132px circle, violet ring glow, hover tilt.
   - Eyebrow "Hi, I'm" (uppercase, tracked 0.22em, cyan, 0.72rem).
   - H1: "John" (clamp 2.6rem->4rem, 700).
   - Role line: "AI Content & Automation Builder" in gradient text (a78bfa->67e8f9 animated shifting, bg-size 200%).
   - Tagline (muted, max-width 560px): "I build AI systems that create content, grow audiences and run themselves. You get consistent output without the busywork."
   - CTA row: primary gradient pill "See my work" -> #work, ghost pill "Get in touch" -> #contact (hover lift + glow).
   - Live status line (small, muted, green dot, JS-updated): "My systems are running right now · 2 of 10 bots online". JS fetches https://noypinews.blog/office-status.json every 60s (cache: 'no-store'); on success set text "My systems are running right now · N of M bots online" (gateway.state === 'running') else "Systems idle right now · ..."; dot turns amber (#fbbf24, no pulse) when idle. On fetch failure keep the default static text. Never break the page on error.
   - Social links row: TikTok / GitHub / X (hover underline, turn cyan).
5. STATS strip (section, border-top, centered, 4 stats in a row, 2x2 on mobile): big Space Grotesk numbers with gradient, small muted labels.
   - 10 — bots running on my automation farm
   - 2× — daily posts, fully automated
   - 30 — scheduled jobs on one VPS
   - 24/7 — monitoring with self-recovery
6. OFFICE BANNER (same as a slim promo card, max-width 640px, Game Boy pixel svg 40px, "Visit the Tambay Office" strong + "Watch Hermie and the crew work live from the VPS, Game Boy style" muted + cyan arrow, hover lift). Link https://tambay-office.vercel.app target _blank rel noopener.
7. WORKFLOW section (#workflow, eyebrow "The workflow", h2 "One pipeline, end to end", lede "Every project runs through the same loop: simple on purpose, boring on purpose. Boring means it keeps running."). 5 steps in a row (1 column mobile) with numbered circles (01-05) and a dotted animated connector line behind them on desktop:
   - 01 Intake: "Ideas and briefs land in one place: a folder, a chat, a prompt. Nothing gets lost, nothing needs chasing."
   - 02 Build: "AI and automation produce the assets: images, captions, videos, quote-cards. Each one gets generated, checked and approved."
   - 03 Orchestrate: "Bots queue the work, schedule it and dispatch it across platforms from one control panel."
   - 04 Publish: "Content goes live on schedule. Twice a day, every day, without anyone watching the clock."
   - 05 Improve: "Watchdogs keep an eye on everything, flag what breaks, and feed what works back into the loop."
8. SERVICES section (eyebrow "What I can do for you", h2 "Four ways I take work off your plate"). 4 cards with SVG line icons (spark/bolt for AI content, megaphone for social, plug/circuit for automation, radar/shield for monitoring):
   - "AI content production" — "Scripts, images, captions, videos and quote-cards, generated and quality-checked on autopilot."
   - "Social media management" — "Scheduling, posting and engagement loops that run on their own, across platforms."
   - "Automation & integrations" — "APIs, bots, webhooks and cron jobs that connect your tools and remove busywork."
   - "Monitoring & reliability" — "Watchdogs, health checks and self-recovery so nothing fails silently."
9. WORK section (#work, eyebrow "Selected work", h2 "Things I've built that run themselves"). Cards grid (auto-fit minmax 290px), each: icon box, title, one result paragraph, tag chips. Exact copy:
   - @day.with.john (TikTok pipeline, play icon): "An AI pipeline that produces and posts twice a day, at 6AM and 6PM, in 1080p. Intake, image generation, assembly and scheduling all run automatically. Consistent content, zero daily effort." tags: AI pipeline, Automation, TikTok, Python
   - Facebook Bot Farm (bot icon): "10 bots on a Singapore VPS, orchestrated over Telegram: auto-posting across pages, news reposting as quote-cards, health watchdogs and self-recovery. The engine behind our campaigns." tags: Bot farm, Telegram, systemd, Watchdogs
   - PawHealthHQ (heart icon): "A pet-health affiliate site driven by a Pinterest keyword engine. SEO content earns affiliate commissions while the audience grows organically." tags: SEO, Affiliate, Pinterest
   - Beat Strategy Paper Trader (chart icon): "A trading bot that only runs strategies which passed backtesting first. It paper trades live on my VPS, logging every signal and alerting over Telegram until the results justify real money." tags: Trading, Backtesting, Python, Telegram
   - Tambay Office (pixel/terminal icon): "A live, Game Boy-styled dashboard where anyone can watch my VPS agents work in real time. Proof that the systems actually run." tags: VPS, Real-time, Vercel, Monitoring
10. SKILLS section (#skills, eyebrow "What I work with", h2 "Skills & tools"). Chips: Python, Automation, AI content pipelines, Social media automation, Prompt engineering, SEO, Affiliate marketing, Telegram bots, Linux / VPS, PM2 · nginx · Docker, Backtesting, Data & analytics.
11. ABOUT section (#about, eyebrow "About", h2 "Builder first, marketer second", max-width 680px muted paragraph): "I'm a hands-on builder from the Philippines who treats every project like an engineering problem: if a task repeats, I automate it. That mindset turned a TikTok experiment into a twice-daily publishing machine, a pet blog into a Pinterest-driven affiliate asset, and a side interest in trading into a backtested bot that now paper trades on its own. A handful of scripts became a bot farm that posts around the clock. I run my own infrastructure from the VPS to the content those bots push. Remote-friendly, self-managing, and allergic to busywork."
12. CONTACT section (#contact, centered, eyebrow "Contact", h2 "Let's build something that runs itself", muted line "Open to full-time, freelance and interesting projects. Fastest replies on TikTok or GitHub.", CTAs: primary "DM me on TikTok" https://www.tiktok.com/@day.with.john, ghost "GitHub" https://github.com/gohilingjohn).
13. Footer: centered, "© YEAR John · Built by hand & automation" (year via JS) + link "The Office → watch the agents work" (https://tambay-office.vercel.app, cyan).

## Interactions (main.js)

- Footer year.
- Scroll progress bar width.
- IntersectionObserver reveal: all .reveal elements get .in when 15% visible (rootMargin -40px bottom), unobserve after; stagger via nth-child delays in CSS. Content visible by default.
- Cursor-follow glow on cards (--mx/--my CSS vars, radial gradient ::before).
- Mobile nav toggle (aria-expanded sync, close on link/Escape/outside click).
- Live status fetch (see hero).

## Head metadata

- <title>John | AI Content & Automation Builder</title>
- meta description: "John builds AI systems that create content, grow audiences and run themselves. Open to work: social media management, AI content creation and automation engineering."
- og:title "John | AI Content & Automation Builder", og:description "AI content pipelines, social media automation and self-running systems, built to impress.", og:type website, og:image https://portfolio-v2.vercel.app/og.png (absolute), twitter:card summary_large_image, theme-color #0b0b10, icon /avatar.svg.

## CSS structure notes

Keep one public/style.css, organized with section comments (scroll progress, nav, hero, orbs, pills, stats, office banner, workflow, services, work cards, chips, about/contact, footer, responsive, reduced-motion). Buttons: pill radius 999px, gradient primary with bg-size 200% + hover shift, ghost bordered. Cards: radius 16px, card bg, hover lift -4/-5px + violet border + shadow. Tags/chips: cyan tint rgba(34,211,238,0.07) bg, 0.22 border, hover intensify. Workflow connector: dotted gradient line with marching-ants animation, hidden on mobile.

## Verification before done

1. `npm run build` exits clean.
2. Grep the source: zero occurrences of the em dash character —.
3. Grep the source: no emoji characters.
4. index.html copy matches the brief verbatim.
5. Live status fetch code uses the exact URL and graceful fallback.
