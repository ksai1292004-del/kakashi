# KAKASHI OS — Personal Portfolio

Personal portfolio website for **Kotakonda Dinesh**, showcasing background,
skills, projects, achievements and career goals across Artificial
Intelligence, Robotics, and Web Development — built with plain HTML, CSS
and JavaScript (no frameworks, no build step).

**Live-ish look:** dark, futuristic "OS" theme with a neural-network canvas
background, custom cursor, typewriter hero text, scroll-reveal animations,
and animated stat counters.

---

## 🗂️ Project Structure

```
├── index.html
├── resume.pdf              ← add your own (not included yet)
└── assets/
    ├── css/
    │   ├── variables.css   ← color/spacing custom properties
    │   ├── style.css       ← base styles, layout, nav, hero, shared components
    │   ├── hero.css
    │   ├── about.css
    │   ├── skills.css
    │   ├── projects.css
    │   ├── timeline.css
    │   ├── contact.css
    │   ├── footer.css
    │   ├── animations.css  ← keyframes + reveal system
    │   └── responsive.css  ← mobile/tablet breakpoints
    ├── js/
    │   ├── loader.js       ← boot/preloader
    │   ├── typing.js       ← hero role typewriter effect
    │   ├── cursor.js       ← custom cursor + magnetic buttons + tilt card
    │   ├── particles.js    ← animated network-canvas background
    │   ├── scroll.js       ← scroll-reveal, stat counters, active nav link
    │   └── app.js          ← mobile menu toggle, contact form handling
    └── images/
        ├── profile-placeholder.svg  ← swap for a real photo
        └── favicon.svg
```

## ✨ Sections

| Section   | What it covers                                              |
|-----------|--------------------------------------------------------------|
| Hero      | Name, typewriter role text, quick stats, profile card        |
| About     | Bio, focus areas, mission statement, stat counters           |
| Skills    | Python, AI/ML, Robotics & IoT, Web Dev, Databases, Tools     |
| Projects  | KAKUSEI, Kiyosh, KrishiDrishti, SHINKA                        |
| Journey   | Timeline from 2023 → 2026                                    |
| Contact   | Email, GitHub, LinkedIn, and a message form                  |

## 🚀 Running Locally

No build tools or server required — it's a static site.

```bash
# just open it directly
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

## 🌐 Deploying to GitHub Pages

This portfolio is already set up to be published as a static site.

### Quick publish steps

1. Create a GitHub repository for your portfolio.
2. Push the contents of this folder to the repository.
3. In GitHub, go to **Settings → Pages**.
4. Choose **Deploy from a branch** and select the `main` branch with the `/root` folder.
5. Your site will be available at:
   `https://<your-username>.github.io/<your-repo-name>/`

### Automatic deployment

A GitHub Actions workflow is included in [.github/workflows/deploy.yml](.github/workflows/deploy.yml) so future pushes to `main` will publish automatically.

## ✅ Still To Do

- [ ] Add a real `resume.pdf` to the project root (both "Download Resume"
      buttons already point to it)
- [ ] Replace `assets/images/profile-placeholder.svg` with an actual photo
      (update the `<img>` src in `index.html` if you rename the file)
- [ ] Add real GitHub/live-demo links and final descriptions for each
      project card
- [ ] Connect the contact form to a real backend (e.g.
      [Formspree](https://formspree.io) or [EmailJS](https://www.emailjs.com))
      — right now it only shows a confirmation message client-side

## 🔧 Tech / Credits

- [Font Awesome](https://fontawesome.com) — icons
- [Google Fonts](https://fonts.google.com) — Orbitron & Poppins
- [GSAP](https://gsap.com) — loaded for optional future scroll animation use
- Vanilla JS — typewriter effect, canvas network background, scroll reveal,
  custom cursor, mobile nav

---

© 2026 Kotakonda Dinesh. Built with curiosity.
