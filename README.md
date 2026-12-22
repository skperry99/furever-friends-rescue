# 🐾 Furever Friends Rescue

[Explore the live demo](https://furever-friends-rescue.netlify.app/) · [Meet the animals](https://furever-friends-rescue.netlify.app/animals) · [Try Oliver’s adoption form](https://furever-friends-rescue.netlify.app/adoption/oliver)

Furever Friends Rescue is a responsive React app for a fictional animal shelter. Browse 12 illustrated pet profiles, from Oliver the mischievous kitten to Ralphie the “Fire-Breathing Demon” of a guinea pig.

> **Demo only.** Adoption and contact forms let you review and edit your answers without sending or saving them. Stories you add disappear when you leave the page or refresh. Use sample information when trying the forms.

## Take a tour

- **Find a friend.** Meet four featured pets on the homepage or filter the full gallery by dogs, cats, and other pets.
- **Try an adoption inquiry.** Open a pet’s card to see their bio beside the form, or start at [Adoption](https://furever-friends-rescue.netlify.app/adoption) and choose a pet from the list. Required fields and email validation run before review.
- **Visit the rescue.** The [Contact page](https://furever-friends-rescue.netlify.app/contact) pairs a message form with the fictional shelter’s hours, address, and phone number.
- **Read [adoption stories](https://furever-friends-rescue.netlify.app/stories).** Add a story of up to 800 characters to preview it at the top of the list.
- **Get involved.** Learn [about the rescue](https://furever-friends-rescue.netlify.app/about), explore [volunteer roles](https://furever-friends-rescue.netlify.app/volunteer), or browse [careers](https://furever-friends-rescue.netlify.app/careers).

## Run locally

Use npm and Node.js 20.19.0 or later, below 23, as specified in [package.json](./package.json). Netlify uses Node.js 20.19.0.

```sh
git clone https://github.com/skperry99/furever-friends-rescue.git
cd furever-friends-rescue
npm ci
npm run dev
```

Open the local URL printed by Vite. No API keys, database, or backend service are required.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server with live updates |
| `npm run lint` | Check the code with ESLint |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Serve the production build locally after building |

## Project guide

The app uses React 19, React Router 7, Vite 7, and Font Awesome. Custom CSS pairs a cream and teal palette with Fredoka headings and Nunito body text. On smaller screens, the navigation collapses and form fields stack vertically.

| To change | Start here |
| --- | --- |
| Pet names, bios, images, and filter categories | [Animal data](./src/helpers/animals.js) |
| Featured pets | [Homepage](./src/pages/HomePage.jsx) |
| Adoption and contact validation and review | [Shared form](./src/components/Form.jsx) |
| Story previews | [Stories page](./src/pages/StoriesPage.jsx) and [story form](./src/components/StoryForm.jsx) |
| Routes and navigation | [App routes](./src/app/App.jsx) and [navigation](./src/components/layout/Navbar.jsx) |
| Colors, typography, and responsive layouts | [Global styles](./src/globals.css) |

Pet profile URLs use slugs generated from pet names. If you rename a featured animal, update its slug in the homepage’s `featured` list too.

## Deployment

Netlify builds from `main` with `npm run build` and publishes `dist/`. The rewrite in [netlify.toml](./netlify.toml) serves `index.html` for client-side routes so visitors can open or refresh a link like `/adoption/oliver` directly.

## License

[MIT](./LICENSE) © 2025 Sarah Perry
