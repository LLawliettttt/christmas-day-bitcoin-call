import * as fs from "node:fs";

const headlinePrice = 54250;
const rangeLow = 46000;
const rangeHigh = 64000;
const confidencePct = 65;
const fmt = (n: number): string => "$" + n.toLocaleString("en-US");

const entry =
  `Bitcoin trades near $47,404, up 15.7% from its Dec 5-6 washout low of $40,953, its lowest since Jan 2024; ` +
  `my Christmas Day 2026 call is ${fmt(headlinePrice)}, range ${fmt(rangeLow)}-${fmt(rangeHigh)}, confidence ${confidencePct}%. ` +
  `US spot BTC ETFs shed a record $5.78B in November and $1.4B more in December, with IBIT down $1.13B; ` +
  `Dec 2's +$190.2M inflow ended a 10-session $4.18B outflow streak, and Fear & Greed reads 6, extreme fear. ` +
  `Post-April-2024-halving issuance is about 450 BTC/day with 20.12M of 21M BTC circulating, while BTC is down 37.8% in one month. ` +
  `The Dec 9-10 FOMC decision is the catalyst: a dovish outcome extends the bounce. ` +
  `The call fails if US spot ETF net outflows exceed $3B between Dec 8-20 and break the $40,953 low, or if the Fed hikes or turns hawkish on Dec 9-10.`;

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry);
