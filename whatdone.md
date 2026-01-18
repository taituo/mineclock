# whatdone.md - Kelloharjoitus-sovellus

## Toteutettu (spec §14 mukaan)

### ✅ Perusrakenne
- [x] React + Vite + TypeScript
- [x] 4 välilehteä: Opetus, Harjoittelu, Tehtävät, Asetukset
- [x] Hot reload toimii (`npm run dev`)

### ✅ Kello-UI (spec §3)
- [x] SVG analoginen kello numerot 1-12
- [x] Minuuttimerkit (60 pientä, 12 isoa)
- [x] Digitaalinen aika HH:MM synkassa
- [x] Iso viisari (minuutit) + pieni viisari (tunnit)

### ✅ Siirtonapit (spec §3.1-3.2)
- [x] ±1 min, ±5 min, ±30 min, ±1 h napit
- [x] Animoitu siirto askel kerrallaan
- [x] Napit lukitaan animaation ajaksi
- [x] "Siirretään..." teksti näkyy

### ✅ Viisarien raahaus (spec §4)
- [x] Pointer capture (mouse + touch)
- [x] Isoviisari → minuutit
- [x] Pieniviisari → tunnit
- [x] Snäppäys 5 min (oletus) tai 1 min

### ✅ Tunnin ylitys (spec §4.5)
- [x] Isoviisari 59→0 = tunti +1
- [x] Isoviisari 0→59 = tunti -1
- [x] Säädettävissä asetuksista

### ✅ Laskuri (spec §3.3)
- [x] Lähtöaika näkyy
- [x] Muutos +/- h min
- [x] Selkokielinen tulkinta ("Olet siirtänyt kelloa 60 minuuttia. Se on 1 tunti.")

### ✅ Opetus-välilehti (spec §6)
- [x] 8 vaihetta (Tervetuloa → 16:40→19:00)
- [x] Korostukset (highlightHand, highlightSectors)
- [x] Lukitukset (allowMinute, allowHour)
- [x] Tarkistusehto + palaute

### ✅ Tehtävät-välilehti (spec §8)
- [x] "Mitä kello on?" monivalinta
- [x] "Kuinka paljon kului?" monivalinta
- [x] "Siirrä kello aikaan..." toiminnallinen
- [x] Pisteet + palaute

### ✅ Asetukset (spec §9)
- [x] Snäppäys: 5 min / 1 min
- [x] Tunnin ylitys: on/off
- [x] Animaationopeus: hidas/normaali/nopea

### ✅ Historia (lisäominaisuus)
- [x] Siirrot tallentuvat listaan
- [x] Näyttää: lähtö → loppu, delta

---

## Tiedostorakenne

```
src/
├── main.tsx
├── App.tsx
├── index.css
├── types.ts
├── hooks/
│   ├── useTime.ts      # Aika-state + animaatio
│   └── useDrag.ts      # Viisarien raahaus
├── components/
│   ├── ClockFace.tsx   # SVG-kello
│   ├── TimeControls.tsx # ±1/5/30/60 napit
│   └── DeltaPanel.tsx  # Digitaalikello + delta
├── pages/
│   ├── LessonPage.tsx  # Opetus
│   ├── PracticePage.tsx # Harjoittelu
│   ├── QuizPage.tsx    # Tehtävät
│   └── SettingsPage.tsx # Asetukset
└── data/
    └── lessonSteps.ts  # Opetuksen vaiheet
```

---

## Käynnistys

```bash
cd /Users/etuotai/Documents/app
npm run dev
# → http://localhost:5173
```

---

## Tunnetut ongelmat

1. **Kello hyppii** - Layout ei ole täysin kiinteä, digitaalikello vaikuttaa sijaintiin
2. **CSS** - Minecraft-tyyli, mutta voisi olla hiotumpi

---

## Seuraavat askeleet

- [ ] Korjaa layout: kello keskellä, info oikealla kiinteästi
- [ ] Paranna CSS: selkeämpi, lapsiystävällisempi
- [ ] Äänet (valinnainen)
- [ ] Tallenna edistyminen localStorageen
