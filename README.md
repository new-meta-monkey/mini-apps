# Mini Apps

Small apps, one tap each — hosted on GitHub Pages at
https://new-meta-monkey.github.io/mini-apps/

## Apps

| App | Folder | What it does |
| --- | --- | --- |
| Wonder Kids GK | `wonder-kids-gk/` | Kids' general knowledge: flip-card learning + Challenge quiz, 11 topics, Supabase leaderboard |
| SleepPulse | `sleep-pulse/` | One-click sleep tracker: log bedtime and wake-up, weekly chart, private local storage |
| ShopPulse | `shop-pulse/` | Offline shop manager: POS billing, stock, sales, expenses, customers, reports, multi-shop |
| PolyPrism 3D | `polyprism-3d/` | Colorful geometric physics game: launch rainbow marbles, bounce off trampolines, pop the blocks, levels + endless mode |
| Minnal Auto | `minnal-auto/` | AAA Indian street drift racer: slide the auto, chain drifts, build combos, best score |
| Aadu Puli Aattam | `aadu-puli-aattam/` | Classic Tamil strategy board game: 3 tigers vs 15 goats, play vs computer, English + Tamil rules |
| HabitLoop | `habit-loop/` | Tiny daily habits with a streak flame: one-tap check-in, 7-day view, today progress, private local storage |
| Formula Hub | `formula-hub/` | Maths, Physics and Chemistry formulas for classes 10, 11 and 12 (CBSE + TN State Board): 54 formulas, step-by-step explanations, worked examples, diagrams, video links, search, favourites, copy |
| SipTrack | `siptrack/` | Daily water intake tracker: one-tap logging (100/200/250/500 ml or custom), daily goal ring, streak, 7-day week view, history, private local storage |
| SpendSnap | `spendsnap/` | Daily expense tracker: one-tap expense logging with quick amounts, monthly budget bar with daily allowance, week view, category breakdown, history with edit/delete, CSV export, private local storage |
| RiddleBox | `riddlebox/` | Daily riddle game: one fresh riddle a day with hint and answer reveal, solved streak, week view, history and practice mode, private local storage |
| BillBuddy | `billbuddy/` | Bills and subscriptions tracker: overdue and due-this-week lists, mark paid with payment history, yearly cost by category, CSV export, private local storage |
| FocusPop | `focuspop/` | Focus timer: work in rounds with short and long breaks, presets 25/5, 50/10 and 15/3, streaks, week view, private local storage |
| InvoiceMaker | `invoicemaker/` | Invoice maker for small businesses: GST invoices with CGST/SGST and IGST splits, amount in words, print-ready documents, outstanding and overdue tracking, CSV export, private local storage |
| SavingsCalc | `savingscalc/` | Savings calculators: daily compound simulator with top-ups, step-ups, withdrawals and weekend skip, FD, RD, PPF and compound interest, day/month/year views, charts, CSV export, saved scenarios, private local storage |
| SIPCalc | `sipcalc/` | SIP growth calculator: monthly SIP, expected return and duration to invested amount, estimated gains and maturity value, step-up SIP, goal planner, lumpsum comparison, year-by-year table, saved plans, private local storage |

Each app is its own installable PWA (own `manifest.json` + `sw.js`, scoped to its
folder), so it installs separately on a phone with its own icon and works offline.

## Adding a new mini app

1. Add a folder, e.g. `my-new-app/`, with its own `index.html`, `manifest.json`
   (relative `scope`/`start_url`), `sw.js` and icon.
2. Add a card for it on the dashboard `index.html` and in the table above.
3. Push to `main` — GitHub Pages serves it automatically.
| PeerLink | `peerlink/` | P2P video, chat and file share (up to 50 MB) over WebRTC; Quick Connect via PeerJS cloud or Manual Mode with no server; needs internet |
