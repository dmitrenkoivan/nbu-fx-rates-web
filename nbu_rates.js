#!/usr/bin/env node
// Copyright (c) 2026 Ivan Dmytrenko (https://github.com/dmitrenkoivan/nbu-fx-rates-web)
// SPDX-License-Identifier: Apache-2.0
"use strict";

/**
 * EN: Fetch latest official UAH exchange rates from NBU (bank.gov.ua).
 * UA: Отримання поточного офіційного курсу гривні з API НБУ (bank.gov.ua).
 */
const API = "https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json";
const DEFAULT_CODES = ["USD", "EUR", "PLN", "GBP", "CHF"];

async function getNbuRates(codes = DEFAULT_CODES) {
  const res = await fetch(API);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const wanted = new Set(codes.map(c => c.toUpperCase()));
  return wanted.size ? data.filter(r => wanted.has(r.cc)) : data;
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const codes = args.includes("--all") ? [] : (args.length ? args : DEFAULT_CODES);
  getNbuRates(codes).then(rates => {
    for (const r of rates) {
      console.log(`${r.cc.padEnd(4)} (${r.r030}) | ${Number(r.rate).toFixed(4).padStart(9)} UAH | ${r.exchangedate} | ${r.txt}`);
    }
  }).catch(err => {
    console.error("Error:", err.message);
    process.exit(1);
  });
}

module.exports = { getNbuRates };
