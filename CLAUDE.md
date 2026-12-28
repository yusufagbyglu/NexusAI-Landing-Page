@AGENTS.md

## Project

NexusAI is the landing page of a fictional AI customer support product, built as a portfolio project with Next.js App Router, TypeScript, and Tailwind CSS.

## Structure

- `src/app`: page, layout, metadata, sitemap, robots, and manifest
- `src/components/sections`: landing page sections
- `src/components/shared`: header, navigation, footer, and theme controls
- `src/components/newsletter` and `src/components/emails`: demo subscription form and welcome email
- `src/actions`: Server Actions
- `src/lib`: site configuration, validation, and rate limiting
- `tests`: Playwright tests for the main user flows

## Rules

- Write all code, comments, UI text, documentation, and commits in English.
- Choose the simplest solution that meets the current need. Avoid unnecessary dependencies and duplicated content.
- Keep TypeScript strict and do not use `any`.
- Use Server Components by default. Add `"use client"` only when a component needs browser interaction.
- Validate all input on the server.
- Keep every section responsive, accessible, and readable in light and dark themes.
- Keep site-wide metadata in `src/lib/site.ts`.
- Do not present fictional customers, metrics, certifications, or testimonials as real.
- Never commit secrets. Document new environment variables in `.env.example` without values.
- Use small, focused commits in the Conventional Commits format.

## Checks

A change is complete when these pass:

- `pnpm lint`
- `pnpm exec tsc --noEmit`
- `pnpm build`
- `pnpm test` (Playwright, runs against a production build)
