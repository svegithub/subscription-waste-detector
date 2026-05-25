# Subscription Waste Detector

A simple React project that helps users find wasted subscription spending. Users can add subscriptions, enter monthly costs, choose how often they use each service, and see estimated yearly waste.

## Features

- Add subscriptions such as Netflix, Spotify, gym, apps, and cloud storage.
- Track monthly and yearly subscription spend.
- Ask usage frequency: daily, weekly, monthly, rarely, or never.
- Estimate possible yearly waste based on usage.
- Show labels such as Worth keeping, Watch, Review soon, and Cancel candidate.
- Save subscriptions in localStorage.
- Reset to sample data.

## How To Run

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal.

## Project Structure

```text
subscription-waste-detector/
├── src/
│   ├── data/
│   │   └── starterSubscriptions.js
│   ├── utils/
│   │   └── subscriptions.js
│   ├── App.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── README.md
└── vite.config.js
```
