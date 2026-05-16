# Arshpreet Gill — Portfolio

Built with React + Vite. Dark hacker aesthetic.

## Getting Started

```bash
npm install
npm run dev
```

## Project Structure

```
src/
  components/
    Navbar.jsx        # Fixed nav with scroll effect
    Hero.jsx          # Typing animation, CTA
    About.jsx         # Bio + stat cards
    Skills.jsx        # Tech stack with progress bars
    Projects.jsx      # Project cards
    Contact.jsx       # Contact form + links
    Footer.jsx
  data/
    skills.js         # Edit your skills here
    projects.js       # Edit your projects here
  App.jsx
  index.css           # Global CSS variables & resets
```

## Customising

### Adding a skill
Open `src/data/skills.js` and add to the array:
```js
{
  icon: '⚙',
  name: 'GraphQL',
  desc: 'Queries, mutations, subscriptions',
  level: 40,
  status: 'current' // 'current' | 'learning' | 'up next'
}
```

### Adding a project
Open `src/data/projects.js`:
```js
{
  id: '03',
  title: 'My Cool App',
  desc: 'What it does and what you learned.',
  stack: ['React', 'Node.js', 'MongoDB'],
  demo: 'https://your-demo-url.com',
  repo: 'https://github.com/arshpreetgill/my-cool-app',
}
```

### Contact form
In Contact.jsx, replace the console.log in handleSubmit with EmailJS or Formspree.

## Deploying to Vercel

1. Push this repo to GitHub
2. vercel.com → Add New Project → Import repo
3. Vercel auto-detects Vite — click Deploy
4. Every git push to main auto-deploys
# Portfolio_One
