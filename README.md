# NBU Official Exchange Rates — Light HTML & JavaScript (`bank.gov.ua`)

## English

Lightweight, zero-dependency **HTML + JavaScript** viewer and Node.js script that fetches the **latest official UAH exchange rates** live from the **National Bank of Ukraine (`bank.gov.ua`)**—no backend or local database required.

**Live Demo:** [https://dmitrenkoivan.github.io/nbu-fx-rates-web/](https://dmitrenkoivan.github.io/nbu-fx-rates-web/)

- [`index.html`](./index.html) — Open in any browser (or use the live GitHub Pages demo above) to view, search, and filter live NBU rates.
- [`nbu_rates.js`](./nbu_rates.js) — Minimal Node.js 18+ script (`node nbu_rates.js USD EUR PLN` or `node nbu_rates.js --all`).

### Notes
- Uses `fetch("https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json")` directly from the client.
- NBU publishes next-day official rates on business days; without a `date` query parameter, the API returns the latest active rates.

---

## Українською

Легкий **HTML + JavaScript** переглядач та скрипт для Node.js без сторонніх бібліотек, який завантажує **поточний (останній) офіційний курс гривні** напряму з **API НБУ (`bank.gov.ua`)** — без бекенду та локальної бази даних.

**Онлайн-демо:** [https://dmitrenkoivan.github.io/nbu-fx-rates-web/](https://dmitrenkoivan.github.io/nbu-fx-rates-web/)

- [`index.html`](./index.html) — Відкрийте у будь-якому браузері (або скористайтеся онлайн-версією на GitHub Pages вище) для перегляду та пошуку курсів НБУ.
- [`nbu_rates.js`](./nbu_rates.js) — Мінімальний скрипт для Node.js 18+ (`node nbu_rates.js USD EUR PLN` або `node nbu_rates.js --all`).

### Примітки
- Використовує прямий `fetch` до `https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json`.
- НБУ оновлює офіційний курс у робочі дні; без параметра `date` повертається останній чинний курс.

---

## Common NBU Currency Codes / Основні коди валют НБУ (ISO 4217)

| Code (`cc`) | Numeric (`r030`) | Currency (EN) | Валюта (UA) |
|---|---|---|---|
| `USD` | `840` | US Dollar | Долар США |
| `EUR` | `978` | Euro | Євро |
| `PLN` | `985` | Polish Zloty | Злотий |
| `GBP` | `826` | British Pound Sterling | Фунт стерлінгів |
| `CHF` | `756` | Swiss Franc | Швейцарський франк |
| `CAD` | `124` | Canadian Dollar | Канадський долар |
| `CZK` | `203` | Czech Koruna | Чеська крона |
| `HUF` | `348` | Hungarian Forint | Форинт |
| `RON` | `946` | Romanian Leu | Румунський лей |
| `MDL` | `498` | Moldovan Leu | Молдовський лей |
| `SEK` | `752` | Swedish Krona | Шведська крона |
| `NOK` | `578` | Norwegian Krone | Норвезька крона |
| `DKK` | `208` | Danish Krone | Данська крона |
| `JPY` | `392` | Japanese Yen | Єна |
| `CNY` | `156` | Chinese Yuan | Юань Женьміньбі |
| `TRY` | `949` | Turkish Lira | Турецька ліра |
| `AUD` | `036` | Australian Dollar | Австралійський долар |
| `XAU` | `959` | Gold (1 troy oz) | Золото |
| `XDR` | `960` | Special Drawing Rights (IMF) | СПЗ (МВФ) |

## License & Legal Notice / Ліцензія та правова інформація

- **Code License:** [MIT License](./LICENSE).
- **Data Source:** Live official exchange rates from [National Bank of Ukraine Open Data](https://bank.gov.ua/en/about/open-data) (`bank.gov.ua`).

## Related Projects

- [nbu-fx-rates](https://github.com/dmitrenkoivan/nbu-fx-rates) — Python CLI & CSV/JSON exporter for NBU official exchange rates
- [nbu-fx-rates-php](https://github.com/dmitrenkoivan/nbu-fx-rates-php) — PHP (5.0 – 8.4) CLI & Web importer for NBU official exchange rates
- [ua-bank-lookup](https://github.com/dmitrenkoivan/ua-bank-lookup) — Live Ukrainian bank lookup via NBU (`bank.gov.ua`)
- [iban-bank-lookup](https://github.com/dmitrenkoivan/iban-bank-lookup) — Multi-country live IBAN bank lookup (OpenIBAN + NBU)
