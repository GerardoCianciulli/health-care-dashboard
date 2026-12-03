# Tech.Care Patient Dashboard

![Design preview for the Coalition Technologies Tech.Care Patient Dashboard FED Skills Test coding challenge](./design/preview.png)

A single page patient dashboard built with React, TypeScript and Vite from the Tech.Care design. It loads patient records from the Coalition Technologies Patient Data API, and choosing a patient updates the diagnosis history chart, vitals, diagnostic list, profile and lab results.

To run it locally, copy `.env.example` to `.env`, set `VITE_API_AUTH` to the Base64 of `username:password`, then run `npm install` and `npm run dev`.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)

## Overview

### The challenge

My challenge was to build the Tech.Care patient dashboard from its design, and get it looking as close to the design as possible. All the data comes from the Coalition Technologies Patient Data API, fetched with Basic Auth, and the blood pressure graph is a Chart.js line chart.

Your users should be able to:

- See a list of patients and search it by name, gender or age
- Select a patient to see their diagnosis history, blood pressure chart, respiratory rate, temperature and heart rate
- See the selected patient's diagnostic list, profile and lab results
- Switch the blood pressure chart between the last 6, 12 and 24 months
- View the optimal layout depending on their device's screen size
- See hover states for interactive elements

### Links

- Live Site URL: [github pages](https://GerardoCianciulli.github.io/health-care-dashboard/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- CSS Grid
- Flexbox
- Media Queries
- React
- Typescript
- Vite
- vite-plugin-svgr for SVG icons
- Fetch API with Basic Auth
- Chart.js line chart (interpolation mode)
- jQuery for interactions with buttons, input fields and other web elements
- gh-pages for deployment

### What I learned

I learned how to keep API credentials out of the source code. The Basic Auth key is stored Base64-encoded in `.env`, which is git-ignored, and Vite exposes it through `import.meta.env`. Base64 is an encoding, not real encryption, and anything a browser app uses ends up in the built JavaScript. A truly secret key would need a small server or proxy in front of the API.

```ts
const API_URL = import.meta.env.VITE_API_URL;
const API_AUTH = import.meta.env.VITE_API_AUTH; // Base64 of "username:password"

const response = await fetch(API_URL, {
  headers: { Authorization: `Basic ${API_AUTH}` },
});
```

The blood pressure graph uses Chart.js's cubic interpolation mode. A `tension` of 0.4 gives the smooth curves from the design. I create the chart once and only swap its data when another patient is selected, so it doesn't flicker:

```ts
const dataset = {
  label: "Systolic",
  data: [],
  borderColor: "#C26EB4",
  pointBackgroundColor: "#E66FD2",
  pointRadius: 7,
  cubicInterpolationMode: "default",
  tension: 0.4,
};

chart.data.datasets[0].data = records.map(
  (r) => r.blood_pressure.systolic.value,
);
chart.update();
```

jQuery and React can work together if jQuery only listens to events and hands the result to React state. Each binding lives in a `useEffect` with a namespaced event, so the cleanup removes exactly what was added:

```tsx
useEffect(() => {
  const $section = $(sectionRef.current!);

  $section.on("click.patients", ".patient__select", function () {
    onSelect(Number($(this).attr("data-index")));
  });
  $section.find(".patients__search-input").on("input.patients", function () {
    setQuery(String($(this).val() ?? ""));
  });

  return () => {
    $section.off(".patients");
    $section.find(".patients__search-input").off(".patients");
  };
}, []);
```

With vite-plugin-svgr, I learned that several design exports shared the same `id="clip-path"`. When they're inlined on one page, the icons pick up each other's clipping. SVGO's `prefixIds` plugin gives every icon its own ids:

```ts
svgr({
  svgrOptions: {
    plugins: ["@svgr/plugin-svgo", "@svgr/plugin-jsx"],
    svgoConfig: { plugins: ["preset-default", "prefixIds"] },
  },
});
```

## Author

- Portfolio - [Gerardo Cianciulli](https://www.behance.net/gerardo-cianciulli)
- Frontend Mentor - [Gerardo Cianciulli](https://www.frontendmentor.io/profile/GerardoCianciulli)
- Linkedin - [Gerardo Cianciulli](https://www.linkedin.com/in/gerardo-cianciulli/)
