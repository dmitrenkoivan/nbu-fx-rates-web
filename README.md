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

## All NBU Currency Codes / Усі коди валют НБУ (45 currencies, ISO 4217)

| Code (`cc`) | Numeric (`r030`) | Currency / Валюта (NBU `txt`) |
|---|---|---|
| `AED` | `784` | Дирхам ОАЕ |
| `AUD` | `036` | Австралійський долар |
| `AZN` | `944` | Азербайджанський манат |
| `BDT` | `050` | Така |
| `CAD` | `124` | Канадський долар |
| `CHF` | `756` | Швейцарський франк |
| `CNY` | `156` | Юань Женьміньбі |
| `CZK` | `203` | Чеська крона |
| `DKK` | `208` | Данська крона |
| `DZD` | `012` | Алжирський динар |
| `EGP` | `818` | Єгипетський фунт |
| `EUR` | `978` | Євро |
| `GBP` | `826` | Фунт стерлінгів |
| `GEL` | `981` | Ларі |
| `HKD` | `344` | Гонконгівський долар |
| `HUF` | `348` | Форинт |
| `IDR` | `360` | Рупія |
| `ILS` | `376` | Новий ізраїльський шекель |
| `INR` | `356` | Індійська рупія |
| `JPY` | `392` | Єна |
| `KRW` | `410` | Вона |
| `KZT` | `398` | Теньге |
| `LBP` | `422` | Ліванський фунт |
| `MDL` | `498` | Молдовський лей |
| `MXN` | `484` | Мексиканське песо |
| `MYR` | `458` | Малайзійський ринггіт |
| `NOK` | `578` | Норвезька крона |
| `NZD` | `554` | Новозеландський долар |
| `PLN` | `985` | Злотий |
| `RON` | `946` | Румунський лей |
| `RSD` | `941` | Сербський динар |
| `SAR` | `682` | Саудівський ріял |
| `SEK` | `752` | Шведська крона |
| `SGD` | `702` | Сінгапурський долар |
| `THB` | `764` | Бат |
| `TND` | `788` | Туніський динар |
| `TRY` | `949` | Турецька ліра |
| `USD` | `840` | Долар США |
| `VND` | `704` | Донг |
| `XAG` | `961` | Срібло |
| `XAU` | `959` | Золото |
| `XDR` | `960` | СПЗ (спеціальні права запозичення) |
| `XPD` | `964` | Паладій |
| `XPT` | `962` | Платина |
| `ZAR` | `710` | Ренд |

## License & Legal Notice / Ліцензія та правова інформація

- **Code License:** [Apache-2.0 License](./LICENSE) (see [NOTICE](./NOTICE) for required attribution to Ivan Dmytrenko and this repository).
- **Data Source:** Live official exchange rates from [National Bank of Ukraine Open Data](https://bank.gov.ua/en/about/open-data) (`bank.gov.ua`).

## Related Projects

- [nbu-fx-rates](https://github.com/dmitrenkoivan/nbu-fx-rates) — Python CLI & CSV/JSON exporter for NBU official exchange rates
- [nbu-fx-rates-php](https://github.com/dmitrenkoivan/nbu-fx-rates-php) — PHP (5.0 – 8.4) CLI & Web importer for NBU official exchange rates
- [ua-bank-lookup](https://github.com/dmitrenkoivan/ua-bank-lookup) — Live Ukrainian bank lookup via NBU (`bank.gov.ua`)
- [iban-bank-lookup](https://github.com/dmitrenkoivan/iban-bank-lookup) — Multi-country live IBAN bank lookup (OpenIBAN + NBU)
