# Khmer Living Archive — Viral Cambodian Slang and Memes

A community archive preserving the Khmer words Cambodians are actually using online — built for ICT 340 at AUPP.

**Collection:** Viral Cambodian Slang and Memes  
**Curator:** Dokku  
**Source:** Accurate information used by Gen Z and university students  
**Default language:** Khmer (ខ្មែរ), with full English toggle  
**Fonts:** Kantumruy Pro (Khmer), Baloo 2, Lobster Two

---

## 1. Project Overview

This is a Khmer Living Archive — a student-built collection of Khmer culture hosted on Next.js 15 with the App Router. The archive collects viral Cambodian slang and memes, showing how Khmer communication evolves on the internet. Every piece of text, label, and message is available in both English and Khmer, and the site opens in Khmer by default.

The archive identity lives in `collection.config.js` (name, description, curator, source). Edit those four values and the whole site updates — no other file needs changing for the collection details.

---

## 2. Browse & Search

**Home page** (`app/page.js`) loads published entries from Supabase and renders three sections:

- **Hero** (`components/Hero.js`) — parallax orbs with the archive title and two call-to-action buttons (Explore / Practice).
- **PhraseCarousel** (`components/PhraseCarousel.js`) — auto-rotating featured phrases drawn from the translation dictionary, with pagination dots.
- **EntryList** (`components/EntryList.js`) — a paginated, searchable grid of entries. Users can type a word to filter by title, description, contributor, or place. Search matches against both English and Khmer fields.

Each entry is rendered by **EntryCard** (`components/EntryCard.js`), which shows the slang term, description, contributor, place, and photo. In Khmer mode, the card automatically displays the Khmer versions of each field (`title_km`, `khmer`, `contributor_km`, `place_km`) and falls back to English if a Khmer field is empty. Photos use `object-fit: contain` with centered, rounded corners so nothing gets cut off.

---

## 3. Contributor Accounts

**Authentication** is handled by Supabase Auth.

- **Login page** (`app/login/page.js`) — email/password sign-in with translated error messages.
- **Signup page** (`app/signup/page.js`) — account creation with translated validation.
- **AuthStatus** (`components/AuthStatus.js`) — shows "Log in" / "Sign up" when logged out, or the user's email plus "Contribute" and "Log out" when logged in. All text is translated.

---

## 4. Own Your Entries

Logged-in users can add and manage their own submissions.

- **Contribute page** (`app/contribute/page.js`) → **EntryForm** (`components/EntryForm.js`) — a form to submit a new slang entry with title, description, contributor, place, year, and an optional photo. Field labels adapt to the selected language, and in Khmer mode the form shows Khmer field names (`ចំណងជើង`, `ការពិពណ៌នាជាភាសាខ្មែរ`, etc.). Form validation covers required fields, max length, year format (4 digits, 1900–present), and photo type/size (JPEG/PNG/WebP, max 5 MB).
- **My Entries** (`app/my-entries/page.js`) — lists all entries owned by the current user, with status badges (Processing / Done / Returned).
- **Edit page** (`app/entries/[id]/edit/page.js`) — lets owners edit their own entries. Row-level security prevents editing entries you didn't add.

Photos are uploaded to Supabase Storage and stored as `<userId>/<uuid>.<ext>`.

---

## 5. Submit-Review-Publish

The review workflow keeps quality control in the hands of designated reviewers.

- **Review page** (`app/review/page.js`) — only accessible to reviewers (checked via Supabase RPC `is_reviewer`). Shows pending entries oldest-first.
- **ReviewList** (`components/ReviewList.js`) — each pending entry displays its title, description, contributor, place, year, and submission date. Reviewers can **Publish** or **Return** each entry. Published entries appear on the home page; returned entries go back to the owner for fixes.

---

## 6. Language Support (English / Khmer)

The entire site is bilingual and defaults to **Khmer**.

- **Translation dictionary** (`components/Providers.js`) — a `dict` object with `en` and `km` keys covering every user-facing string: nav, hero, footer, carousel, search, pagination, quiz, review queue, contribute form, auth pages, and error messages.
- **`t()` function** — looks up the current language and supports interpolation (e.g. `t("errMax", { n: 100 })`). The `<T k="..." />` component (`components/T.js`) lets server components render translated keys.
- **Toggle button** — in the header, clicking `kh`/`en` switches languages instantly, saves to `localStorage`, and sets `document.documentElement.lang` so the correct font loads. The `initScript` in `layout.js` reads the saved language before paint to prevent flashing.
- **Fonts** — `Kantumruy Pro` (Khmer subset) is loaded in `layout.js` and applied to `<html>`, so Khmer text renders correctly. Baloo 2 and Lobster Two handle Latin text.

---

## 7. Technical Stack & How to Run

**Stack:** Next.js 15, App Router, React 19, JavaScript only (no TypeScript), plain CSS, Supabase (database + auth + storage).

**Dependencies:** `next`, `react`, `react-dom`, `@supabase/supabase-js`, `@supabase/ssr`

**Install and run:**

```bash
npm install
npm run dev
```

Open http://localhost:3000.

**Deploy:** Connect the repository to Vercel. Add your Supabase environment variables (URL and anon key) in Vercel project settings. Never commit keys to the repository.

**Folder structure:**

```
app/               # Next.js App Router pages
components/        # React components (EntryCard, EntryForm, Quiz, ReviewList, etc.)
lib/supabase/      # Supabase client (server + browser)
collection.config.js  # Archive identity (name, description, curator, source)
design.css         # Shared styles
```

---

## 8. Submission Checklist

Before committing and pushing, verify:

- [ ] **Eight sections present** — all sections above describe code that actually exists in the repository.
- [ ] **Default language is Khmer** — site loads in Khmer on first visit (`Providers.js` `useState('km')`, `layout.js` `<html lang="km">`).
- [ ] **Language toggle works** — clicking `kh`/`en` in the header switches every page to the other language.
- [ ] **No secrets committed** — no API keys, tokens, or passwords in any file (checked `.env.local` is in `.gitignore`).
- [ ] **Small, focused commits** — each commit addresses one change; no mega-commits.
- [ ] **AI-assisted commits marked** — any commit written with AI help includes "(AI-assisted)" in the message.
- [ ] **`collection.config.js` reflects your archive** — name, description, curator, source are your own values.
- [ ] **Build passes** — `npm run build` completes without errors.
- [ ] **Local dev runs** — `npm run dev` starts and http://localhost:3000 loads.

---

### Commit History

This project uses small, focused commits. AI-assisted commits are marked with `(AI-assisted)` in the commit message. Recent history includes:

```
5d75a96 Finale: Entry Photo fixed & Full Khmer support
f9876c8 review fix: remove links to pages that don't exist (AI-assisted)
f1c6d48 review fix: submit message says the entry waits for review (AI-assisted)
8c1c001 review fix: remove lab placeholder brackets from search text (AI-assisted)
cd0c046 sprint 3: review queue (AI-assisted)
b2ebad6 sprint 3: entries wait for review (AI-assisted)
9c48189 Update EntryCard and EntryList components
ef3e7c8 sprint 2: add contribute link to header (AI-assisted)
4155085 sprint 2: edit and delete own entries (AI-assisted)
```

No secrets, tokens, or passwords appear in any commit.
