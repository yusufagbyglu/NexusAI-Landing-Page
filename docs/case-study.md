# NexusAI Case Study

A landing page for a fictional AI customer support product.

[Live site](https://nexusai-landing-page-nu.vercel.app/) · [Source code](https://github.com/yusufagbyglu/NexusAI-Landing-Page)

## Problem

SaaS teams need to present their product clearly and catch the attention of potential customers. NexusAI is a fictional product built to work on this problem.

## Solution

Visitors can explore the features, compare monthly and annual pricing, read common questions, and preview the welcome email that new subscribers would receive.

![NexusAI landing page in the dark theme](screenshots/desktop-dark.png)

## Key decision

The server checks the email format first. Only valid requests reach the next step, which limits each IP address to two attempts every 10 minutes. A typing mistake does not use up an attempt, and the limit helps prevent abuse.

## Result

The live site scored 98 on mobile and 100 on desktop for performance in Lighthouse on December 28, 2026. Eleven automated tests run on every push to the main branch.

## What I learned

- **Server-side validation matters.** Browser checks help visitors fix mistakes, but they can be bypassed, so the server has to check every request itself.
- **Navigation needs testing.** A menu link should take visitors to the right section. On phones, the sticky header also has to leave the heading visible.
- **Read the error before changing the code.** My first Playwright test failed because the test browser was missing, not because the test was wrong.
