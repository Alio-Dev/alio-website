<!-- README maintained as part of the aristoteles-projects GitLab archive. -->

# Alio — Company Website (2025)

Marketing website for **Alio**, presenting the company's service lines with a multi-language
interface and a Formspree-backed contact flow.

## Stack

React 18 + Vite + TypeScript · React Router · Tailwind CSS · Font Awesome + Lucide icons ·
Formspree (`@formspree/react`)

## Structure

```
src/
  App.tsx
  components/       Layout, Footer, LanguageSwitcher, ContactModal,
                    ScreenshotsModal, ServiceHero, ServiceFeatures
  pages/
    HomePage.tsx
    services/       WebMobilePage, ITServicesPage, DigitalSolutionsPage,
                    AnalyticsPage, GISPage, DesignPage
  data/
    translations.ts all UI copy, keyed by language
  hooks/
    useLanguage.ts  language selection and persistence
  types/
    language.ts
```

### Service lines presented

Web & mobile development · IT services · digital solutions · analytics · GIS · design.

## Internationalisation

Copy is not hard-coded in components. Every string lives in `src/data/translations.ts` and is
resolved through `useLanguage`, so adding a language means extending one file.

## Getting started

```bash
npm install
npm run dev
npm run build
```

## Origin

Previously tracked at `github.com/Alio-Dev/alio-website`; that remote is preserved in the git
history of this repository.

## Status

**Archived snapshot** of the 2025 site.

---

## Archive context

This repository is part of **`alio-analytics/aristoteles-projects`**, an organised archive of
the local `~/Dev` workspace. Older generations of a product are kept deliberately — either as
their own repository or as a branch — so nothing is lost.
