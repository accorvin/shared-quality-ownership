# Shared Quality Ownership — Enablement Guide

**[View the live site →](https://accorvin.github.io/shared-quality-ownership/)**

A static, interactive webapp to help engineering teams navigate the transition from dedicated quality engineering to shared quality responsibility.

## Who It's For

- **Engineering Managers** leading teams through QE-to-SE transitions
- **Team Leads / Principal Engineers** facilitating the day-to-day shift
- **Quality Engineers** navigating their own career transition

## What's Inside

1. **The Shift** — Why shared quality ownership matters
2. **QE Activities Today** — Interactive taxonomy of QE work
3. **Redistribution Patterns** — Practical approaches for absorbing quality work
4. **The Agentic SDLC** — How AI tooling changes the equation
5. **Conversations to Have** — Guided discussions for managers and leads
6. **Team Readiness Checklist** — Interactive + downloadable assessment
7. **Anti-patterns** — Common mistakes to avoid

## Running Locally

Just open `index.html` in a browser, or serve it:

```bash
cd qe-se-enablement
python3 -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

## Deploying to GitHub Pages

1. Create a new GitHub repository
2. Push this directory to the `main` branch
3. Go to **Settings → Pages**
4. Set source to **Deploy from a branch**, select `main`, root `/`
5. Your site will be live at `https://<username>.github.io/<repo-name>/`

## Tech Stack

- Pure HTML, CSS, JavaScript — no build step, no dependencies
- Google Fonts (Inter + Outfit)
- Vanilla JS for accordions, scroll animations, and checklist interactivity

## License

MIT
