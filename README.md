# NexusAI

A responsive landing page for a fictional AI customer support product, with a working newsletter demo.

**[View the live site](https://nexusai-landing-page-nu.vercel.app/)**

> NexusAI is a concept project. The product, pricing, sample data, and testimonial layout are examples, not real customers or results.

![NexusAI landing page in the dark theme](docs/screenshots/desktop-dark.png)

Read the [case study](docs/case-study.md) for the problem, the main decision, and what I learned.

## Screenshots

| Pricing, light theme                                                    | Welcome email preview                                                           | Mobile                                                                                 |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| ![Pricing plans in the light theme](docs/screenshots/pricing-light.png) | ![Preview of the welcome email in a dialog](docs/screenshots/email-preview.png) | <img src="docs/screenshots/mobile-dark.png" alt="Landing page on a phone" width="220"> |

## Highlights

- Responsive layout with light and dark themes
- Newsletter form with server-side validation, rate limiting, and an email preview
- Keyboard support, including focus handling in the email dialog
- Search and sharing metadata: structured data, sitemap, and a generated share image

## Technical decisions

| Decision                                | Reason                                                                                                             |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Server Components by default            | Only the interactive parts, such as the mobile menu, pricing switch, and form, need component code in the browser. |
| Validation on the server                | Browser checks can be bypassed, so the Server Action validates every address with Zod.                             |
| Native `<dialog>` for the email preview | The browser handles focus, the Escape key, and the inactive page behind it without another dependency.             |
| One source for the FAQ                  | The page and its structured data read the same file, so they cannot drift apart.                                   |
| Tests without the rate limiter          | Tests stay repeatable and never reach the real Redis database.                                                     |

## How the newsletter demo works

```mermaid
flowchart LR
  A[Visitor submits an email] --> B[Server Action]
  B --> C{Valid address?}
  C -- No --> E[Error message]
  C -- Yes --> D{Within rate limit?}
  D -- No --> E
  D -- Yes --> F[React Email renders the message]
  F --> G[Preview opens in a sandboxed iframe]
```

The demo does not send an email or store the address. When rate limiting is configured, each IP address can submit twice every 10 minutes.

## Results

Lighthouse scores for the live site, measured on December 28, 2026. Scores can vary slightly between runs.

|         | Performance | Accessibility | Best practices | SEO |
| ------- | ----------- | ------------- | -------------- | --- |
| Mobile  | 98          | 100           | 100            | 100 |
| Desktop | 100         | 100           | 100            | 100 |

Eleven Playwright tests cover section links, the mobile menu, the pricing switch, and the newsletter form. GitHub Actions runs them, along with linting and type checking, on every push to `main` and on pull requests.

## Built with

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Zod, React Email, Upstash Redis, Playwright, and Vercel.

## Run it locally

You need Node.js 20.9 or later and [pnpm](https://pnpm.io/installation).

```bash
git clone https://github.com/yusufagbyglu/NexusAI-Landing-Page.git
cd NexusAI-Landing-Page
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables are required. To turn on rate limiting, copy `.env.example` to `.env.local` and add your Upstash credentials.

Run the checks:

```bash
pnpm lint
pnpm build
pnpm exec tsc --noEmit
```

Run the tests. The first command downloads the test browser and is needed only once:

```bash
pnpm exec playwright install chromium
pnpm test
```

## Project structure

```text
src/
  actions/      Server Action for the newsletter form
  app/          Page, layout, metadata, and generated share image
  components/   Page sections, shared layout, newsletter, and email
  lib/          Site configuration, FAQ content, validation, and rate limiting
tests/          Playwright tests
```

## Contact

Built by Muhammed Yusuf Ağabeyoğlu. For a similar project, contact me on [Upwork](https://www.upwork.com/freelancers/~01451f89ba1ab4a1cc) or [LinkedIn](https://www.linkedin.com/in/muhammed-yusuf-agabeyoglu).
