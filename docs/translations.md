# Translations

The interface is written in English. `static/i18n.js` translates it as it appears on screen:

- `ES`: exact English phrase → Spanish phrase.
- `PATTERNS`: regular expressions for text that contains names or numbers.
- Conversation content, anything typed, code blocks and the session title are never translated.

## Fixing or adding Spanish text

When you add interface text in English, add its Spanish version to `ES` (or a pattern to `PATTERNS`).
To check coverage, switch to **Español** and look for English text outside message bubbles.

## Adding another language

1. Copy the `ES` table and `PATTERNS` list into new ones, for example `PT` and `PT_PATTERNS`.
2. In `pick()`, accept the new language code, and in `tr()`, choose the table for the active language.
3. Add the language to the 🌐 cycle in `index.html` (`cycleLang`) and `guest.html`. The phone's pairing page and
   its "can't reach your computer" page (`PAIR_PAGE` in `server.py`, `static/sw.js`) carry their own short
   English/Spanish texts.
4. Open a pull request with screenshots of the main screens.
