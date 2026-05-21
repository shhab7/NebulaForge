╔══════════════════════════════════════════════════════════════════╗
║          NEBULAFORGE — TEMPLATE DOCUMENTATION                    ║
║          Version 1.0 · Project Kano 2040                         ║
╚══════════════════════════════════════════════════════════════════╝

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 FILE STRUCTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  nebulaforge/
  │
  ├── data.js          ← ⭐ MAIN CONTENT FILE — edit this for all content
  ├── shared.css       ← Global styles (colors, fonts, navbar, footer)
  ├── shared.js        ← Global JS (navbar, language switcher, scroll reveal)
  │
  ├── hero.html        ← Home / Landing page
  ├── about.html       ← About + Team + Values
  ├── services.html    ← Services + Process steps
  ├── projects.html    ← Project portfolio (auto-renders from data.js)
  ├── contact.html     ← Contact form
  │
  └── README.txt       ← This file


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 HOW TO USE (QUICK START)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Keep ALL files in the SAME folder.
  2. Open hero.html in any browser to see the site.
  3. To deploy: upload all files to any web host (Netlify, Vercel, GitHub Pages, etc.)
     — no server or build step needed, it's pure HTML/CSS/JS.


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 HOW TO EDIT CONTENT — data.js
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  ✅ You NEVER need to edit HTML files for content changes.
     All text, projects, team members, and services live in data.js.

  ─── COMPANY INFO ───────────────────────────────────────────────
  Find the COMPANY object and change name, email, etc:

    const COMPANY = {
      name: "YourCompanyName",
      email: "your@email.com",
      ...
    };

  ─── PROJECTS ───────────────────────────────────────────────────
  To ADD a project, add a new object to the PROJECTS array:

    {
      id: 7,                          // unique number
      title:    { en:"My Project",  ar:"مشروعي",  fr:"Mon Projet", zh:"我的项目" },
      category: { en:"Web Design",  ar:"تصميم",   fr:"Web Design", zh:"网页设计" },
      desc:     { en:"Description", ar:"الوصف",   fr:"Description",zh:"描述" },
      tag: "🚀",                      // emoji icon shown on card
      color: "#ff6b6b",               // card accent color (any hex)
      year: "2044"
    },

  To REMOVE a project: delete the object from the array.
  The projects.html page will automatically update — no HTML edits!

  ─── SERVICES ───────────────────────────────────────────────────
  Edit the SERVICES array to change the 4 service modules.
  Same structure: title, desc in all 4 languages, icon, color, load%.

  ─── TEAM MEMBERS ───────────────────────────────────────────────
  Edit ABOUT.team array:

    { name: "Full Name", role: { en:"Role", ar:"الدور", fr:"Rôle", zh:"职位" }, avatar: "AB" }
    // avatar = 2 initials, shown as a letter circle

  ─── NAVIGATION LINKS ───────────────────────────────────────────
  Edit NAV_LINKS to add/remove pages from the navbar.
  Must match the actual .html filename.


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 HOW TO CHANGE COLORS — shared.css
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Open shared.css and find the :root block at the top:

    :root {
      --cyan:   #00f5ff;   ← main brand accent (links, glows, borders)
      --gold:   #ffd700;   ← secondary accent
      --green:  #39ff6a;   ← status / success color
      --purple: #c77dff;   ← gradient second color
      --bg:     #020812;   ← page background (dark navy)
      --text:   #e8eef8;   ← main text color
      --muted:  rgba(232,238,248,0.45); ← secondary text
    }

  Change any hex value to retheme the entire site instantly.


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 HOW TO ADD A NEW PAGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Copy any existing page (e.g. about.html) as a starting point.
  2. Change <body data-page="about"> to <body data-page="yourpage">
  3. Add a new entry to NAV_LINKS in data.js:

       { key: "yourpage", href: "yourpage.html",
         label: { en:"Page", ar:"صفحة", fr:"Page", zh:"页面" } }

  4. The navbar will automatically include your new page everywhere.


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 LANGUAGE SUPPORT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Supported languages: 🇺🇸 English · 🇸🇦 Arabic · 🇫🇷 French · 🇨🇳 Chinese

  • User's choice is SAVED in localStorage (persists across pages & sessions).
  • Arabic automatically switches to RTL layout (right-to-left).
  • The flag + language name appear in the navbar dropdown.

  To ADD a new language:
  1. Add it to the LANGUAGES array in data.js:
       { code: "de", label: "Deutsch", flag: "🇩🇪", dir: "ltr" }
  2. Add "de" translations to every object in data.js that has language keys.
  3. Add "de" to the TRANSLATIONS object in each HTML page's <script> block.


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 RESPONSIVE BREAKPOINTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  • Desktop:  > 900px  — 2-column layouts, full navbar
  • Tablet:  600–900px — stacked layouts, hamburger menu
  • Mobile:  < 600px   — single column, compact typography

  The hamburger menu (☰) appears automatically on screens < 900px.


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 CONTACT FORM — CONNECTING TO A BACKEND
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  The form currently shows a success message on submit (no actual email sent).
  To connect it to a real email service, find this block in contact.html:

    // Here you'd POST to your backend/API
    // For now: show success state

  Replace it with a fetch() call to your preferred service, e.g.:

    ── Formspree (free, easy) ──────────────────────────────────────
    const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message: msg })
    });

    ── EmailJS ──────────────────────────────────────────────────────
    emailjs.send('SERVICE_ID','TEMPLATE_ID', { name, email, message: msg });


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 SCROLL REVEAL ANIMATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Any element with class="reveal" will fade+slide up when scrolled into view.
  Add it to any element in any page:

    <div class="reveal"> ... </div>

  Add a stagger delay with inline style:
    <div class="reveal" style="transition-delay: 0.2s"> ... </div>


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 TIPS & TRICKS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  • All fonts load from Google Fonts. For offline use, download and
    replace the <link> tags with local @font-face declarations.

  • The animated SVG nodes and lines in hero.html are pure SVG — no canvas,
    no library needed. Edit the <svg> block directly to change the visual.

  • The 3D CSS brain rings in about.html use CSS transforms + animations only.
    To slow/speed the rotation, change the animation duration in about.html:
      animation: spin3d 16s linear infinite;  ← change 16s

  • To disable the film grain overlay, remove the body::after block in shared.css.

  • To change which page opens first, just rename or link hero.html as index.html.


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 CREDITS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Fonts:   Orbitron + Syne via Google Fonts (fonts.google.com)
  Design:  Inspired by NebulaForge / Neural Forge / Project Kano 2040
  Built:   Pure HTML · CSS · Vanilla JavaScript — zero dependencies

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
