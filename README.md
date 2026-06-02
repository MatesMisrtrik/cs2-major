# 🏆 Praha Major 2026 — CS2

Fanouškovský web pro fiktivní Counter-Strike 2 Major v Praze. Statická stránka
(HTML / CSS / vanilla JS) s tmavým herním designem.

## ✨ Co web obsahuje

- **Hero** s živým odpočtem do velkého finále
- **O turnaji** — statistiky a tři fáze (Opening / Elimination / Champions Stage)
- **Týmy** — 8 účastníků Champions Stage s rostery
- **Rozpis** — zápasy playoff s odznaky ŽIVĚ / Odehráno / Nadcházející
- **Pavouk** — single-elimination bracket až po finále Bo5
- **Tabulka** — konečné pořadí a prizepool

Plně responzivní, bez závislostí a build kroku.

## 📁 Struktura

```
index.html        # struktura stránky
css/style.css     # design, animace, responzivita
js/main.js        # data + vykreslování + odpočet
```

## ▶️ Spuštění lokálně

Stačí otevřít `index.html` v prohlížeči, nebo spustit libovolný statický server:

```bash
# Python
python -m http.server 5599

# Node
npx serve
```

## ⚠️ Disclaimer

Neoficiální fanouškovský projekt. Counter-Strike 2 je ochranná známka
společnosti Valve Corporation. Data o týmech a zápasech jsou ukázková.

---
🤖 Vytvořeno s [Claude Code](https://claude.com/claude-code)
