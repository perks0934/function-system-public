# third-party code and fonts

function-system includes, or loads at run time, the work of others. Each keeps its own licence; this list says what is where. The licence texts are those of each project, linked below.

## bundled in the site

| what | where | licence |
|---|---|---|
| Excalidraw | `site/boards/` (fling) | MIT, https://github.com/excalidraw/excalidraw |
| supabase-js | `site/vendor/supabase.js`, and inside the x-nihil and fling bundles | MIT, https://github.com/supabase/supabase-js |
| PDF.js (Mozilla) | `site/vendor/pdf.min.js`, `site/vendor/pdf.worker.min.js` | Apache-2.0, https://github.com/mozilla/pdf.js |
| mammoth.js | `site/vendor/mammoth.min.js` | BSD-2-Clause, https://github.com/mwilliamson/mammoth.js |
| jsPDF 2.5 | x-nihil bundle | MIT, https://github.com/parallax/jsPDF |
| html2canvas | x-nihil bundle | MIT, https://github.com/niklasvh/html2canvas |
| JSZip 3.10 | x-nihil bundle | MIT or GPL-3.0, https://github.com/Stuk/jszip |
| DOMPurify 2.5 | x-nihil bundle | Apache-2.0 or MPL-2.0, https://github.com/cure53/DOMPurify |
| heic2any 0.4 | x-nihil bundle | MIT, https://github.com/alexcorvi/heic2any |
| mp4-muxer | x-nihil bundle | MIT, https://github.com/Vanilagy/mp4-muxer |
| ProseMirror | cormac bundle | MIT, https://prosemirror.net |
| meSpeak 1.9.6, speak.js, eSpeak | `site/x-nihil/ggl/voice-worker.js`, `espeak-config.json`, `voices/` (GG–L voices) | GPL-3.0, https://github.com/mikolalysenko/mespeak |
| Italian thesaurus of LibreOffice | `site/x-nihil/cormac-thes-it.txt` | the licence of the LibreOffice Italian dictionaries, https://github.com/LibreOffice/dictionaries |

The bundles in `site/` were built with the notices stripped by the minifier; this file stands for them.

## loaded at run time from their own servers

| what | used by | licence |
|---|---|---|
| Piper voices (rhasspy/piper-voices on Hugging Face) | GG–L natural voices | each voice has its own licence, listed on its page |
| piper phonemizer for the web (espeak-ng) | GG–L natural voices | GPL-3.0 |
| onnxruntime-web (Microsoft) | GG–L voices, x-n cut captions | MIT |
| transformers.js (Hugging Face) and Whisper (OpenAI) | x-n cut captions | Apache-2.0 and MIT |
| Datamuse API | cormac, English synonyms | free service, https://www.datamuse.com/api/ |
| Google Fonts | JL–t, GG–L | SIL Open Font License |

## fonts

- `site/x-nihil/fonts`: free families, each with its source and licence in `site/x-nihil/fonts/LICENSES.txt` (SIL Open Font License, the ITF Free Font License of Fontshare, Apache-2.0); the families from Fontsource are under the SIL Open Font License.
- `site/boards/fonts`: Inter Tight, Instrument Serif, IBM Plex Mono and Archivo Black (SIL Open Font License), Liberation Sans 1.x (GNU GPL v2 with the font exception, Red Hat and Ascender); the fonts inside `site/boards/assets` come with Excalidraw (SIL Open Font License).
- The site names "ABC Diatype" in its styles but does not include it: without the font, browsers fall back to Helvetica or Arial.
