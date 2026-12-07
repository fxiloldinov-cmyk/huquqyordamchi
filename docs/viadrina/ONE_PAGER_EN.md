# HuquqYordamchi — one-page summary

*Prepared for the meeting at Viadrina Gründungszentrum, 8 December 2026. Status: test phase.*

**Contact:** [name] · [email] · [phone]
**Website:** https://huquqyordamchiuz.netlify.app · **Code:** github.com/fxiloldinov-cmyk/huquqyordamchi

## What it is

HuquqYordamchi ("Legal Assistant") is a free, independent legal-information website for Uzbekistan law. A person describes an everyday problem in plain words and gets the relevant official text, a plain-language explanation and a practical next step.

It is information and education, not legal advice, and it is not a government site.

## The problem

- The official texts are public on lex.uz, but they are written for lawyers. A person with an unpaid salary or a fine does not know which code or article applies.
- A general AI chatbot can answer a legal question fluently and still cite an article that does not exist.
- Law students need a place to practise case studies (kazus) and check the structure of their answers.

## How it works

- **Local database of official texts.** 15 codes and laws plus Supreme Court Plenum resolutions and traffic rules, 19 documents and about 6,100 articles in total, imported from lex.uz with edition dates and file hashes.
- **Retrieval first, AI second.** The system finds the relevant articles and gives only those excerpts to the AI model (Google Gemini). The answer shows its sources.
- **A source check after the answer.** Each article the AI mentions is compared with the database. An article that is not in the database is marked as such. A matching word is never shown as a confirmation.
- **Honest limits.** If the database does not cover a topic (for example visa rules), the system says so and does not call the AI.
- **Privacy.** Phone numbers, emails, passport, card and personal ID numbers are masked before text is sent to the AI.

## What exists today

| Area | State |
|---|---|
| Smart search and AI chat with sources | Built; Uzbek (Latin and Cyrillic), Russian, English interface |
| 32 everyday-situation guides, 8 document templates | Built |
| Codes "in simple words" | Built |
| Case-study workshop for law students (analysis, hint mode, Word export) | Built |
| Accounts, saved cases, installable web app | Built |
| Telegram bot | Built, answers through the website |
| Business Legal / Travel Legal (English) | Beta, switched off on the public site; shown as a demo |
| Germany section for Uzbek students (registration, residence permit, student jobs, rent) | Static pages from official German sources |

Quality control: 227 automated software tests and an offline retrieval check over 46 test questions. These measure the software, not legal accuracy.

## What is not done yet

- No independent review by a lawyer. Nothing on the site is presented as lawyer-reviewed.
- The public site still runs an older version; the current version is shown from a laptop.
- AI answers on the public site are currently off (provider billing is not set up).
- No own domain and no email service yet. No company is registered; the service is free and earns nothing.

## Who it is for

1. Citizens of Uzbekistan with everyday legal questions.
2. Law students and young lawyers (case-study practice).
3. Later: foreign founders and small companies that need a first orientation in Uzbek law, in English.

## What I am looking for

- Feedback on the idea and on which user group to focus on first.
- Advice on founding from a German university (legal form, liability for legal-information services, data protection).
- Contacts: mentors in legal tech, and lawyers qualified in Uzbek law for content review.
