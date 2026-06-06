# Public APIs Integration Skill

> Reference guide for every API in the public-apis index. Covers auth setup, install steps, and integration patterns for Claude API projects and React/TypeScript apps.

---

## How to Use This Skill

When a user asks to integrate a specific API:
1. Find it in the category below and note its **Auth** method
2. Follow the **General Integration Patterns** section for that auth type
3. Apply the category-specific notes where present
4. For Claude API (tool-use) integration, follow the **Claude Tool-Use Pattern** at the bottom

---

## Auth Type Key

| Symbol | Meaning | Setup |
|--------|---------|-------|
| `apiKey` | Static API key in header/query | Register on provider site, store in `.env` |
| `OAuth` | OAuth 2.0 flow | Register app, implement redirect flow or use library |
| `No` | Completely free, no auth needed | Call endpoint directly |
| `X-Mashape-Key` | RapidAPI key | Sign up at rapidapi.com |

---

## General Integration Patterns

### apiKey — Environment Variable Pattern
```bash
# .env
API_KEY=your_key_here
```
```typescript
const res = await fetch(`https://api.example.com/endpoint`, {
  headers: { 'Authorization': `Bearer ${process.env.API_KEY}` }
  // or: { 'X-API-Key': process.env.API_KEY }
  // or append: ?apiKey=${process.env.API_KEY}
});
const data = await res.json();
```

### OAuth — PKCE Flow (React)
```bash
npm install @auth0/auth0-react  # or provider-specific SDK
```
```typescript
// Wrap app in provider, then:
const { getAccessTokenSilently } = useAuth0();
const token = await getAccessTokenSilently();
const res = await fetch('https://api.example.com/me', {
  headers: { Authorization: `Bearer ${token}` }
});
```

### No Auth — Direct Fetch
```typescript
const res = await fetch('https://api.example.com/endpoint');
const data = await res.json();
```

---

## Claude API / Tool-Use Integration Pattern

Use this to expose any API as a Claude tool:

```typescript
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic(); // uses ANTHROPIC_API_KEY env var

const tools: Anthropic.Tool[] = [
  {
    name: 'call_api',
    description: 'Call an external API and return the result',
    input_schema: {
      type: 'object' as const,
      properties: {
        endpoint: { type: 'string', description: 'The full API URL' },
        params: { type: 'object', description: 'Query parameters' }
      },
      required: ['endpoint']
    }
  }
];

async function handleToolCall(name: string, input: { endpoint: string; params?: Record<string, string> }) {
  const url = new URL(input.endpoint);
  if (input.params) {
    Object.entries(input.params).forEach(([k, v]) => url.searchParams.set(k, v));
  }
  const res = await fetch(url.toString(), {
    headers: { 'X-API-Key': process.env.API_KEY ?? '' }
  });
  return res.json();
}

const response = await client.messages.create({
  model: 'claude-opus-4-8',
  max_tokens: 4096,
  tools,
  messages: [{ role: 'user', content: 'Use the API to get me data.' }]
});
```

---

## API Directory by Category

---

### Animals (26 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| AdoptAPet | Pet adoption resource | apiKey | Yes | Yes |
| Axolotl | Axolotl pictures and facts | No | Yes | No |
| Cat Facts | Daily cat facts | No | Yes | No |
| Cataas | Cat pictures and GIFs | No | Yes | No |
| Cats (Tumblr) | Cat images from Tumblr | apiKey | Yes | No |
| Dog Facts | Random dog facts | No | Yes | Yes |
| Dogs (Stanford) | Stanford Dogs Dataset | No | Yes | Yes |
| eBird | Regional birding observations | apiKey | Yes | No |
| FishWatch | Fish species information | No | Yes | Yes |
| HTTP Cat | HTTP status cats | No | Yes | Yes |
| HTTP Dog | HTTP status dogs | No | Yes | Yes |
| IUCN | Red List threatened species | apiKey | No | No |
| MeowFacts | Random cat facts | No | Yes | No |
| Movebank | Animal movement data | No | Yes | Yes |
| Petfinder | Pet adoption resource | apiKey | Yes | Yes |
| PlaceBear | Placeholder bear images | No | Yes | Yes |
| PlaceDog | Placeholder dog images | No | Yes | Yes |
| PlaceKitten | Placeholder kitten images | No | Yes | Yes |
| RandomDog | Random dog pictures | No | Yes | Yes |
| RandomDuck | Random duck pictures | No | Yes | No |
| RandomFox | Random fox pictures | No | Yes | No |
| RescueGroups | Pet adoption data | No | Yes | Unknown |
| Shibe.Online | Random animal pictures | No | Yes | Yes |
| The Dog | Canine information API | apiKey | Yes | No |
| xeno-canto | Bird sound recordings | No | Yes | Unknown |

**Install:** No npm package needed. Direct fetch. For AdoptAPet/Petfinder use their SDKs.

**Quick start (Random Dog):**
```typescript
const res = await fetch('https://random.dog/woof.json');
const { url } = await res.json(); // url = dog image URL
```

---

### Anime (20 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| AniAPI | Anime discovery and tracking | OAuth | Yes | Yes |
| AniDB | Anime database | apiKey | No | Unknown |
| AniList | Anime discovery (GraphQL) | OAuth | Yes | Unknown |
| AnimeChan | Anime quotes | No | Yes | No |
| AnimeFacts | Anime facts database | No | Yes | Yes |
| AnimeNewsNetwork | Industry news | No | Yes | Yes |
| Catboy | Neko images and GIFs | No | Yes | Yes |
| Danbooru | Anime art database | apiKey | Yes | Yes |
| Jikan | MyAnimeList unofficial API | No | Yes | Yes |
| Kitsu | Anime discovery platform | OAuth | Yes | Yes |
| MangaDex | Manga database | apiKey | Yes | Unknown |
| MyAnimeList | Anime and manga database | OAuth | Yes | Unknown |
| NekosBest | Neko images and roleplay GIFs | No | Yes | Yes |
| Shikimori | Anime discovery and forum | OAuth | Yes | Unknown |
| Studio Ghibli | Ghibli film resources | No | Yes | Yes |
| Trace Moe | Anime screenshot ID | No | Yes | Yes |
| Waifu.im | Waifu picture archive | No | Yes | Yes |
| Waifu.pics | Anime image sharing | No | Yes | No |

**Quick start (Jikan — no auth):**
```typescript
const res = await fetch('https://api.jikan.moe/v4/anime?q=naruto&limit=5');
const { data } = await res.json();
```

---

### Anti-Malware (15 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| AbuseIPDB | IP/domain/URL reputation | apiKey | Yes | Unknown |
| AlienVault OTX | Threat intelligence | apiKey | Yes | Unknown |
| CAPEsandbox | Malware analysis | apiKey | Yes | Unknown |
| Google Safe Browsing | Link/domain flagging | apiKey | Yes | Unknown |
| MalDatabase | Malware datasets | apiKey | Yes | Unknown |
| MalShare | Malware archive | apiKey | Yes | No |
| MalwareBazaar | Malware samples | apiKey | Yes | Unknown |
| Metacert | Link flagging | apiKey | Yes | Unknown |
| NoPhishy | Phishing detection | apiKey | Yes | Yes |
| Phisherman | IP/domain reputation | apiKey | Yes | Unknown |
| Scanii | Document threat scanning | apiKey | Yes | Yes |
| URLhaus | Malware bulk queries | No | Yes | Yes |
| URLScan.io | URL scanning | apiKey | Yes | Unknown |
| VirusTotal | File/URL analysis | apiKey | Yes | Unknown |
| Web of Trust | Domain reputation | apiKey | Yes | Unknown |

**Quick start (AbuseIPDB):**
```typescript
const res = await fetch('https://api.abuseipdb.com/api/v2/check?ipAddress=118.25.6.39', {
  headers: { 'Key': process.env.ABUSEIPDB_KEY!, 'Accept': 'application/json' }
});
```

---

### Art & Design (21 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Améthyste | Image generation for Discord | apiKey | Yes | Unknown |
| Art Institute of Chicago | Art database | No | Yes | Yes |
| Colormind | Color scheme generation | No | No | Unknown |
| ColourLovers | Patterns and palettes | No | No | Unknown |
| Cooper Hewitt | Smithsonian design museum | apiKey | Yes | Unknown |
| Dribbble | Designer showcase | OAuth | Yes | Unknown |
| DummyImage | Custom placeholder images | No | Yes | Unknown |
| EmojiHub | Emoji by category | No | Yes | Yes |
| Europeana | European museum content | apiKey | Yes | Unknown |
| Harvard Art Museums | Museum data | apiKey | No | Unknown |
| Icon Horse | Website favicons | No | Yes | Yes |
| Iconfinder | Icon database | apiKey | Yes | Unknown |
| Icons8 | Icon search | No | Yes | Unknown |
| Lordicon | Animated icons | No | Yes | Yes |
| Metropolitan Museum of Art | Met collections | No | Yes | No |
| Noun Project | Icon database | OAuth | No | Unknown |
| PHP-Noise | Noise background generator | No | Yes | Yes |
| Pixel Encounter | SVG icon generation | No | Yes | No |
| Rijksmuseum | Dutch museum data | apiKey | Yes | Unknown |
| Word Cloud | Word cloud creation | apiKey | Yes | Unknown |
| xColors | Color generation/conversion | No | Yes | Yes |

**Quick start (Art Institute of Chicago — no auth):**
```typescript
const res = await fetch('https://api.artic.edu/api/v1/artworks?limit=5');
const { data } = await res.json();
```

---

### Authentication & Authorization (7 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Auth0 | Authentication platform | apiKey | Yes | Yes |
| GetOTP | OTP flow implementation | apiKey | Yes | No |
| Micro User Service | User management | apiKey | Yes | No |
| MojoAuth | Passwordless auth | apiKey | Yes | Yes |
| SAWO Labs | Passwordless auth | apiKey | Yes | Yes |
| Stytch | User infrastructure | apiKey | Yes | No |
| Warrant | Authorization/access control | apiKey | Yes | Yes |

**Install (Auth0):**
```bash
npm install @auth0/auth0-react    # React
npm install @auth0/auth0-spa-js   # Vanilla JS
```

---

### Blockchain (12 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Bitquery | Onchain GraphQL and DEX APIs | apiKey | Yes | Yes |
| Blockscout | Multichain block explorer | apiKey | Yes | No |
| Chainlink | Smart contract resources | No | Yes | Unknown |
| Chainpoint | Bitcoin blockchain anchoring | No | Yes | Unknown |
| Covalent | Multi-blockchain data | apiKey | Yes | Unknown |
| Etherscan | Ethereum explorer | apiKey | Yes | Yes |
| Helium | Hotspot network data | No | Yes | Unknown |
| Nownodes | Blockchain-as-a-service | apiKey | Yes | Unknown |
| Steem | Blockchain blogging | No | No | No |
| The Graph | Network indexing protocol | apiKey | Yes | Unknown |
| Walltime | Market info retrieval | No | Yes | Unknown |
| Watchdata | Ethereum blockchain | apiKey | Yes | Unknown |

**Quick start (Etherscan):**
```typescript
const res = await fetch(
  `https://api.etherscan.io/api?module=account&action=balance&address=0x...&apikey=${process.env.ETHERSCAN_KEY}`
);
```

---

### Books (27 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| A Bíblia Digital | Bible versions | apiKey | Yes | No |
| Amanah Sunnah | Quran/Hadith search | apiKey | Yes | Yes |
| Bhagavad Gita | Sanskrit texts | apiKey | Yes | Yes |
| Bible-api | Multilingual Bible | No | Yes | Yes |
| British National Bibliography | Book metadata | No | No | Unknown |
| Crossref Metadata Search | Articles metadata | No | Yes | Unknown |
| Ganjoor | Persian poetry | OAuth | Yes | Yes |
| Google Books | Books database | OAuth | Yes | Unknown |
| Gutendex | Project Gutenberg | No | Yes | Unknown |
| Open Library | Books and covers | No | Yes | No |
| Penguin Publishing | Books and covers | No | Yes | Yes |
| PoetryDB | Poetry collection | No | Yes | Yes |
| Quran | RESTful Quran | No | Yes | Yes |
| Quran Cloud | Comprehensive Quran | No | Yes | Yes |
| Wizard World | Harry Potter universe | No | Yes | Yes |
| Wolne Lektury | Polish e-books | No | Yes | Unknown |

**Quick start (Open Library — no auth):**
```typescript
const res = await fetch('https://openlibrary.org/search.json?q=the+lord+of+the+rings');
const { docs } = await res.json();
```

---

### Business (25 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Apache Superset | BI dashboard management | apiKey | Yes | Yes |
| Charity Search | Non-profit charity data | apiKey | No | Unknown |
| Clearbit Logo | Company logo search | apiKey | Yes | Unknown |
| Domainsdb.info | Domain name search | No | Yes | No |
| Freelancer | Freelance hiring | OAuth | Yes | Unknown |
| Gmail | Email inbox access | OAuth | Yes | Unknown |
| Google Analytics | Data collection | OAuth | Yes | Unknown |
| Instatus | Status page updates | apiKey | Yes | Unknown |
| Mailchimp | Marketing email | apiKey | Yes | Unknown |
| mailjet | Email service | apiKey | Yes | Unknown |
| ORB Intelligence | Company lookup | apiKey | Yes | Unknown |
| Redash | Query and dashboard | apiKey | Yes | Yes |
| Smartsheet | Data/account access | OAuth | Yes | No |
| Square | Payment management | OAuth | Yes | Unknown |
| Tomba email finder | B2B email finder | apiKey | Yes | Yes |
| Trello | Board/project management | OAuth | Yes | Unknown |

**Install (Trello):**
```bash
npm install trello
```

---

### Calendar (18 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| caldays | Global holidays 195+ countries | No | Yes | Yes |
| Calendarific | Worldwide holidays | apiKey | Yes | Unknown |
| Checkiday | National holiday data | apiKey | Yes | Unknown |
| Church Calendar | Catholic liturgical | No | No | Unknown |
| Festivo Public Holidays | Advanced holiday service | apiKey | Yes | Yes |
| Google Calendar | Calendar events | OAuth | Yes | Unknown |
| Hebrew Calendar | Calendar conversion | No | No | Unknown |
| Holidays | Historical holiday data | apiKey | Yes | Unknown |
| Nager.Date | Holiday data 90+ countries | No | Yes | No |
| Namedays Calendar | Nameday lookups | No | Yes | Yes |
| Non-Working Days (isdayoff) | Working day checker | No | Yes | Yes |
| Public Holidays | National holidays | apiKey | Yes | Yes |
| Russian Calendar | Russian holiday checker | No | Yes | No |
| The Calendar | Holiday/sports calendars | No | Yes | Yes |
| UK Bank Holidays | Bank holidays | No | Yes | Unknown |

**Quick start (Nager.Date — no auth):**
```typescript
const res = await fetch('https://date.nager.at/api/v3/PublicHolidays/2025/US');
const holidays = await res.json();
```

---

### Cloud Storage & File Sharing (18 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Box | File sharing/storage | OAuth | Yes | Unknown |
| Dropbox | File sharing/storage | OAuth | Yes | Unknown |
| File.io | Anonymous file sharing | No | Yes | Unknown |
| Filestack | File uploader | apiKey | Yes | Unknown |
| GoFile | Unlimited file uploads | apiKey | Yes | Unknown |
| Google Drive | File sharing/storage | OAuth | Yes | Unknown |
| Gyazo | Screen capture sharing | apiKey | Yes | Unknown |
| Imgbb | Private image sharing | apiKey | Yes | Unknown |
| OneDrive | File sharing/storage | OAuth | Yes | Unknown |
| Pantry | JSON storage service | No | Yes | Yes |
| Pastebin | Plain text storage | apiKey | Yes | Unknown |
| Pinata | IPFS pinning service | apiKey | Yes | Unknown |
| Quip | File sharing for groups | apiKey | Yes | Yes |
| Storj | Decentralized storage | apiKey | Yes | Unknown |
| The Null Pointer | File hosting/URL shortener | No | Yes | Unknown |
| Web3 Storage | IPFS file storage | apiKey | Yes | Yes |

**Install (Dropbox):**
```bash
npm install dropbox
```

**Install (Box):**
```bash
npm install box-node-sdk
```

---

### Continuous Integration (6 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Azure DevOps Health | Resource health diagnostics | apiKey | No | No |
| Bitrise | Build and process integration | apiKey | Yes | Unknown |
| Buddy | CI/CD platform | OAuth | Yes | Unknown |
| CircleCI | Continuous integration | apiKey | Yes | Unknown |
| Codeship | Cloud CI platform | apiKey | Yes | Unknown |
| Travis CI | GitHub project testing | apiKey | Yes | Unknown |

---

### Cryptocurrency (69 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| 0x | Token/pool stats API | No | Yes | Yes |
| 1inch | Decentralized exchange | No | Yes | Unknown |
| Alchemy Ethereum | Ethereum node service | apiKey | Yes | Yes |
| Binance | Crypto exchange | apiKey | Yes | Unknown |
| BitcoinAverage | Digital asset pricing | apiKey | Yes | Unknown |
| BitcoinCharts | Bitcoin network data | No | Yes | Unknown |
| Bitfinex | Crypto trading | apiKey | Yes | Unknown |
| Bitmex | Crypto derivatives | apiKey | Yes | Unknown |
| Bittrex | Crypto trading | apiKey | Yes | Unknown |
| Blockchain | Bitcoin transaction data | apiKey | Yes | Unknown |
| blockfrost Cardano | Cardano blockchain | apiKey | Yes | Unknown |
| BtcTurk | Cryptocurrency data | apiKey | Yes | Yes |
| Bybit | Crypto data/trading | apiKey | Yes | Unknown |
| CoinAPI | Currency exchange | apiKey | Yes | No |
| Coinbase | Cryptocurrency prices | apiKey | Yes | Unknown |
| CoinCap | Real-time crypto prices | No | Yes | Unknown |
| CoinDesk | Bitcoin price index | No | Yes | Unknown |
| CoinGecko | Crypto prices and data | No | Yes | Yes |
| Coinlore | Cryptocurrencies data | No | Yes | Unknown |
| CoinMarketCap | Cryptocurrency prices | apiKey | Yes | Unknown |
| Coinpaprika | Crypto prices/volume | No | Yes | Yes |
| CoinRanking | Live crypto data | apiKey | Yes | Unknown |
| CryptAPI | Crypto payment processor | No | Yes | Unknown |
| CryptoCompare | Crypto comparison | No | Yes | Unknown |
| Ethplorer | Ethereum tokens | apiKey | Yes | Unknown |
| Gemini | Cryptocurrency exchange | No | Yes | Unknown |
| Huobi | Crypto exchange | apiKey | Yes | Unknown |
| INFURA Ethereum | Ethereum interaction | apiKey | Yes | Yes |
| Kraken | Cryptocurrency exchange | apiKey | Yes | Unknown |
| KuCoin | Cryptocurrency platform | apiKey | Yes | Unknown |
| Localbitcoins | P2P Bitcoin exchange | No | Yes | Unknown |
| Mempool | Bitcoin transaction API | No | Yes | No |
| MercadoBitcoin | Brazilian crypto info | No | Yes | Unknown |
| Messari | Crypto asset data | No | Yes | Unknown |
| Nomics | Crypto prices and data | apiKey | Yes | Yes |
| OKEx | Crypto exchange | apiKey | Yes | Unknown |
| Poloniex | Digital asset exchange | apiKey | Yes | Unknown |
| Solana JSON RPC | Solana blockchain | No | Yes | Unknown |
| Technical Analysis | Crypto prices/analysis | apiKey | Yes | No |
| WorldCoinIndex | Cryptocurrency prices | apiKey | Yes | Unknown |

**Quick start (CoinGecko — no auth):**
```typescript
const res = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd');
const { bitcoin } = await res.json(); // { usd: 45000 }
```

---

### Currency Exchange (18 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| 1Forge | Forex market data | apiKey | Yes | Unknown |
| Amdoren | Currency API | apiKey | Yes | Unknown |
| Bank of Russia | Exchange rates | No | Yes | Unknown |
| Currency-api | Free currency rates | No | Yes | Yes |
| CurrencyFreaks | Currency rates | apiKey | Yes | Yes |
| CurrencyScoop | Real-time rates | apiKey | Yes | Yes |
| Currencylayer | Exchange rates conversion | apiKey | Yes | Unknown |
| Czech National Bank | Exchange rates | No | Yes | Unknown |
| Economia.Awesome | Currency conversion | No | Yes | Unknown |
| ExchangeRate-API | Free currency conversion | apiKey | Yes | Yes |
| Exchangerate.host | Foreign exchange rates | No | Yes | Unknown |
| Exchangeratesapi.io | Exchange rates | apiKey | Yes | Yes |
| Fixer | Exchange rates | apiKey | No | Unknown |
| Frankfurter | Exchange rates | No | Yes | Yes |
| FreeForexAPI | Forex rates | No | Yes | No |
| National Bank of Poland | Currency rates | No | Yes | Yes |
| paralelo.bo | Bolivian rates | No | Yes | Yes |
| VATComply.com | Exchange rates/VAT | No | Yes | Yes |

**Quick start (Frankfurter — no auth):**
```typescript
const res = await fetch('https://api.frankfurter.app/latest?from=USD&to=EUR,GBP');
const data = await res.json(); // { rates: { EUR: 0.91, GBP: 0.79 } }
```

---

### Data Validation (7 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| VATlayer | VAT number validation | apiKey | Yes | Unknown |
| Lob.com | US address verification | apiKey | Yes | Unknown |
| Postman Echo | HTTP method testing | No | Yes | Unknown |
| PurgoMalum | Profanity validator | No | No | Unknown |
| US Autocomplete | Address suggestion | apiKey | Yes | Yes |
| US Extract | Postal address extraction | apiKey | Yes | Yes |
| US Street Address | Address validation | apiKey | Yes | Yes |

---

### Development (120+ APIs — selected highlights)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Agify.io | Age estimation from name | No | Yes | Yes |
| APIs.guru | API specification repo | No | Yes | Unknown |
| Azure DevOps | REST API components | apiKey | Yes | Unknown |
| Beeceptor | Mock REST API | No | Yes | Yes |
| Bitbucket | Git repository API | OAuth | Yes | Unknown |
| Bored | Random activity generator | No | Yes | Unknown |
| CDNJS | Library information | No | Yes | Unknown |
| Cloudflare Trace | IP and user agent info | No | Yes | Yes |
| CountAPI | Simple counting service | No | Yes | Yes |
| Docker Hub | Docker container API | apiKey | Yes | Yes |
| ExtendsClass JSON Storage | JSON storage | No | Yes | Yes |
| Genderize.io | Gender estimation | No | Yes | Yes |
| Ghost | Content publishing | apiKey | Yes | Yes |
| GitHub | Repository API | OAuth | Yes | Yes |
| Gitlab | GitLab API | OAuth | Yes | Unknown |
| Google Firebase | Mobile dev platform | apiKey | Yes | Yes |
| Google Fonts | Font metadata | apiKey | Yes | Unknown |
| Hasura | GraphQL API engine | apiKey | Yes | Yes |
| Heroku | App management API | OAuth | Yes | Yes |
| Host.io | Domain data API | apiKey | Yes | Yes |
| Hunter | Email finder | apiKey | Yes | Unknown |
| IBM Text to Speech | Text conversion | apiKey | Yes | Yes |
| IPify | IP address API | No | Yes | Unknown |
| IPinfo | IP address info | No | Yes | Unknown |
| JSONbin.io | JSON storage | apiKey | Yes | Yes |
| JSONPlaceholder | Fake REST API | No | Yes | Yes |
| jsDelivr | CDN package info | No | Yes | Yes |
| Kroki | Diagram creation | No | Yes | Yes |
| MAC address vendor | MAC info lookup | apiKey | Yes | Yes |
| Mocky | Mock JSON endpoint | No | Yes | Yes |
| Nationalize.io | Nationality estimation | No | Yes | Yes |
| Netlify | Web hosting API | OAuth | Yes | Unknown |
| npm Registry | Node.js library info | No | Yes | Unknown |
| Open Page Rank | Page rank API | apiKey | Yes | Unknown |
| Postman | API testing tool | apiKey | Yes | Unknown |
| QuickChart | Chart generation | No | Yes | Yes |
| ReqRes | Hosted REST API | No | Yes | Unknown |
| SonarQube | Code quality API | OAuth | Yes | Unknown |
| StackExchange | Q&A forum API | OAuth | Yes | Unknown |
| Statically | Free CDN | No | Yes | Yes |
| Tyk | API management | apiKey | Yes | Yes |
| Wandbox | Code compiler | No | Yes | Unknown |

**Quick start (JSONPlaceholder — no auth):**
```typescript
const res = await fetch('https://jsonplaceholder.typicode.com/posts/1');
const post = await res.json();
```

**Quick start (GitHub API):**
```bash
npm install @octokit/rest
```
```typescript
import { Octokit } from '@octokit/rest';
const octokit = new Octokit({ auth: process.env.GITHUB_TOKEN });
const { data } = await octokit.repos.get({ owner: 'octocat', repo: 'hello-world' });
```

---

### Dictionaries (13 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Collins | Bilingual dictionary | apiKey | Yes | Unknown |
| Free Dictionary | Word definitions | No | Yes | Unknown |
| Lingua Robot | Definitions/synonyms | apiKey | Yes | Yes |
| Merriam-Webster | Dictionary/thesaurus | apiKey | Yes | Unknown |
| OwlBot | Definitions with examples | apiKey | Yes | Yes |
| Oxford | Dictionary data | apiKey | Yes | No |
| Synonyms | Synonyms/antonyms | apiKey | Yes | Unknown |
| Wiktionary | Collaborative dictionary | No | Yes | Yes |
| Wordnik | Dictionary data | apiKey | Yes | Unknown |
| Words | Definitions/synonyms | apiKey | Yes | Unknown |

**Quick start (Free Dictionary — no auth):**
```typescript
const res = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/hello');
const [entry] = await res.json();
```

---

### Documents & Productivity (32 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Airtable | Data integration | apiKey | Yes | Unknown |
| Api2Convert | File conversion | apiKey | Yes | Unknown |
| Asana | Project management | apiKey | Yes | Yes |
| ClickUp | Project management | OAuth | Yes | Unknown |
| Clockify | Time tracking | apiKey | Yes | Unknown |
| CloudConvert | File format conversion | apiKey | Yes | Unknown |
| Google Docs | Document read/write | OAuth | Yes | Unknown |
| Google Sheets | Spreadsheet management | OAuth | Yes | Unknown |
| Google Slides | Presentation API | OAuth | Yes | Unknown |
| iLovePDF | PDF manipulation | apiKey | Yes | Yes |
| JIRA | Issue tracking | OAuth | Yes | Unknown |
| Mattermost | Developer collaboration | OAuth | Yes | Unknown |
| Monday | Data management | apiKey | Yes | Unknown |
| Notion | Data integration | OAuth | Yes | Unknown |
| PandaDoc | DocGen/eSignatures | apiKey | Yes | No |
| Pocket | Bookmarking service | OAuth | Yes | Unknown |
| Todoist | Todo list management | OAuth | Yes | Unknown |
| WakaTime | Automated time tracking | No | Yes | Unknown |

**Install (Notion):**
```bash
npm install @notionhq/client
```
```typescript
import { Client } from '@notionhq/client';
const notion = new Client({ auth: process.env.NOTION_KEY });
const page = await notion.pages.retrieve({ page_id: 'page-id' });
```

**Install (Airtable):**
```bash
npm install airtable
```

---

### Email (21 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Cloudmersive Validate | Email/phone validation | apiKey | Yes | Yes |
| Disify | Disposable email detection | No | Yes | Yes |
| DropMail | Ephemeral email inboxes | No | Yes | Unknown |
| EmailJS | Client-side email sending | apiKey | Yes | Yes |
| EVA | Email address validation | No | Yes | Yes |
| Guerrilla Mail | Temporary email | No | Yes | Unknown |
| ImprovMX | Email forwarding | apiKey | Yes | Unknown |
| Kickbox | Email verification | No | Yes | Yes |
| mail.gw | Temporary email | No | Yes | Yes |
| MailboxValidator | Delivery validation | apiKey | Yes | Unknown |
| Mailtrap | Email testing | apiKey | Yes | Unknown |
| mailboxlayer | Address validation | apiKey | Yes | Unknown |
| Sendgrid | SMTP and email | apiKey | Yes | Unknown |
| Sendinblue | Marketing email | apiKey | Yes | Unknown |

**Install (SendGrid):**
```bash
npm install @sendgrid/mail
```
```typescript
import sgMail from '@sendgrid/mail';
sgMail.setApiKey(process.env.SENDGRID_API_KEY!);
await sgMail.send({ to: 'user@example.com', from: 'you@example.com', subject: 'Hello', text: 'World' });
```

---

### Entertainment (16 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| chucknorris.io | Chuck Norris jokes | No | Yes | Unknown |
| Corporate Buzz Words | Corporate jargon | No | Yes | Yes |
| Excuser | Random excuses | No | Yes | Unknown |
| Fun Fact | Random facts | No | Yes | Yes |
| Imgflip | Popular memes | No | Yes | Unknown |
| JokeAPI | Programmable jokes | No | Yes | Yes |
| Meme Maker | Custom memes | No | Yes | Unknown |
| PotterDB | Harry Potter universe | No | Yes | Yes |
| Random Useless Facts | True useless facts | No | Yes | Unknown |
| TasteDive | Content recommendations | apiKey | Yes | No |
| Tronald Dump | Trump quotes | No | Yes | Unknown |
| Yo Momma Jokes | Joke API | No | Yes | Unknown |

**Quick start (JokeAPI — no auth):**
```typescript
const res = await fetch('https://v2.jokeapi.dev/joke/Programming?type=single');
const { joke } = await res.json();
```

---

### Environment (17 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| BreezoMeter Pollen | Pollen forecast | apiKey | Yes | Unknown |
| Carbon Interface | Carbon emissions calc | apiKey | Yes | Yes |
| Climatiq | Environmental footprint | apiKey | Yes | Yes |
| CO2 Offset | Carbon footprint | No | Yes | Unknown |
| Danish Energi | Energy data | No | Yes | Unknown |
| IQAir | Air quality/weather | apiKey | Yes | Unknown |
| Luchtmeetnet | Air quality predictions | No | Yes | Unknown |
| National Grid ESO | GB energy data | No | Yes | Unknown |
| OpenAQ | Air quality data | apiKey | Yes | Unknown |
| PM2.5 Open Data | PM2.5 sensor data | No | Yes | Unknown |
| PVWatts | PV energy systems | apiKey | Yes | Unknown |
| UK Carbon Intensity | Carbon intensity | No | Yes | Unknown |
| Website Carbon | Website footprint | No | Yes | Unknown |

---

### Events (3 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Eventbrite | Event search | OAuth | Yes | Unknown |
| SeatGeek | Event/venue search | apiKey | Yes | Unknown |
| Ticketmaster | Event/attraction search | apiKey | Yes | Unknown |

---

### Finance (50+ APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Aletheia | Insider trading data | apiKey | Yes | Yes |
| Alpaca | Market data API | apiKey | Yes | Yes |
| Alpha Vantage | Stock data | apiKey | Yes | Unknown |
| Banco do Brasil | Financial transactions | OAuth | Yes | Yes |
| Binlist | IIN/BIN database | No | Yes | Unknown |
| CongressInvests | Congressional stock trades | apiKey | Yes | Yes |
| Econdb | Macroeconomic data | No | Yes | Yes |
| EconPulse | Economic indicators | apiKey | Yes | Yes |
| Fed Treasury | US Treasury data | No | Yes | Unknown |
| Finage | Crypto/stocks data | apiKey | Yes | Unknown |
| Financial Modeling Prep | Stock data | apiKey | Yes | Unknown |
| Finnhub | Real-time financial data | apiKey | Yes | Unknown |
| FRED | Economic data | apiKey | Yes | Yes |
| IEX Cloud | Stock/market data | apiKey | Yes | Yes |
| Indian Mutual Fund | Mutual fund data | No | Yes | Unknown |
| Intrinio | Financial data feeds | apiKey | Yes | Unknown |
| Klarna | Payment service | apiKey | Yes | Unknown |
| Marketstack | Real-time market data | apiKey | Yes | Unknown |
| MercadoPago | Payment API | apiKey | Yes | Unknown |
| Mono | Bank account access | apiKey | Yes | Unknown |
| Moov | Money transfer | apiKey | Yes | Unknown |
| Nordigen | Bank API access | apiKey | Yes | Unknown |
| OpenFIGI | Symbol/ID data | apiKey | Yes | Yes |
| Plaid | Bank connection | apiKey | Yes | Unknown |
| Polygon | Stock market data | apiKey | Yes | Unknown |
| Portfolio Optimizer | Portfolio analysis | No | Yes | Yes |
| Razorpay IFSC | Bank code database | No | Yes | Unknown |
| SEC EDGAR Data | Company financial data | No | Yes | Yes |
| StockData | Market data | apiKey | Yes | Yes |
| Tradier | Equity market data | OAuth | Yes | Yes |
| Twelve Data | Market data | apiKey | Yes | Unknown |
| Yahoo Finance | Finance data | apiKey | Yes | Yes |
| YNAB | Budget management | OAuth | Yes | Yes |
| Zoho Books | Accounting software | OAuth | Yes | Unknown |

**Install (Plaid):**
```bash
npm install plaid
```
```typescript
import { PlaidApi, Configuration, PlaidEnvironments } from 'plaid';
const configuration = new Configuration({
  basePath: PlaidEnvironments.sandbox,
  baseOptions: { headers: { 'PLAID-CLIENT-ID': process.env.PLAID_CLIENT_ID, 'PLAID-SECRET': process.env.PLAID_SECRET } }
});
const plaidClient = new PlaidApi(configuration);
```

**Quick start (Alpha Vantage):**
```typescript
const res = await fetch(
  `https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=IBM&interval=5min&apikey=${process.env.ALPHAVANTAGE_KEY}`
);
```

---

### Food & Drink (25 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Chomp | Grocery product data | apiKey | Yes | Unknown |
| Coffee | Random coffee pictures | No | Yes | Unknown |
| Edamam nutrition | Nutrition analysis | apiKey | Yes | Unknown |
| Edamam recipes | Recipe search | apiKey | Yes | Unknown |
| Foodish | Random food pictures | No | Yes | Yes |
| Fruityvice | Fruit data | No | Yes | Unknown |
| Kroger | Supermarket data | apiKey | Yes | Unknown |
| Open Brewery DB | Brewery database | No | Yes | Yes |
| Open Food Facts | Food products database | No | Yes | Unknown |
| PunkAPI | Brewdog beer recipes | No | Yes | Unknown |
| Spoonacular | Recipes/meal planning | apiKey | Yes | Unknown |
| TacoFancy | Taco database | No | No | Unknown |
| Tasty | Recipe data | apiKey | Yes | Unknown |
| TheCocktailDB | Cocktail recipes | apiKey | Yes | Yes |
| TheMealDB | Meal recipes | apiKey | Yes | Yes |
| Untappd | Beer sharing | OAuth | Yes | Unknown |
| Zestful | Ingredient parsing | apiKey | Yes | Yes |

**Quick start (Open Brewery DB — no auth):**
```typescript
const res = await fetch('https://api.openbrewerydb.org/breweries?by_city=san_diego&per_page=5');
const breweries = await res.json();
```

**Quick start (TheMealDB — no auth test key):**
```typescript
const res = await fetch('https://www.themealdb.com/api/json/v1/1/random.php');
const { meals: [meal] } = await res.json();
```

---

### Games & Comics (92 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| AmiiboAPI | Nintendo Amiibo data | No | Yes | Yes |
| Animal Crossing API | ACNH game data | No | Yes | Unknown |
| Battle.net | Blizzard game data | OAuth | Yes | Yes |
| Board Game Geek | Board game database | No | Yes | No |
| Brawl Stars | Game information | apiKey | Yes | Unknown |
| CheapShark | Game prices and deals | No | Yes | Yes |
| Chess.com | Chess data | No | Yes | Unknown |
| Clash of Clans | Game information | apiKey | Yes | Unknown |
| Clash Royale | Game information | apiKey | Yes | Unknown |
| Comic Vine | Comics database | No | Yes | Unknown |
| Cross Universe | Card game data | No | Yes | Yes |
| Deck of Cards | Card deck API | No | No | Unknown |
| Destiny The Game | Bungie platform | apiKey | Yes | Unknown |
| Digimon Information | Digimon creatures | No | Yes | Unknown |
| Disney | Disney character data | No | Yes | Yes |
| Dota 2 | Player/match stats | apiKey | Yes | Unknown |
| Dungeons and Dragons | D&D reference | No | No | No |
| Dungeons and Dragons (Open5e) | Open5e API | No | Yes | Yes |
| Eve Online | Game documentation | OAuth | Yes | Unknown |
| Final Fantasy XIV | Game data | No | Yes | Yes |
| Fortnite | Game stats | apiKey | Yes | Unknown |
| FreeToGame | Free games database | No | Yes | Yes |
| GamerPower | Game giveaways | No | Yes | Yes |
| Genshin Impact | Game data | No | Yes | Yes |
| Giant Bomb | Video games database | apiKey | Yes | Unknown |
| GraphQL Pokemon | Pokemon API | No | Yes | Yes |
| Guild Wars 2 | Game information | apiKey | Yes | Unknown |
| Halo | Game information | apiKey | Yes | Unknown |
| Hearthstone | Card information | X-Mashape-Key | Yes | Unknown |
| Hypixel | Player stats | apiKey | Yes | Unknown |
| Hyrule Compendium | Zelda BOTW data | No | Yes | Unknown |
| IGDB | Video game database | apiKey | Yes | Unknown |
| Jeopardy (jservice) | Jeopardy database | No | No | Unknown |
| Lichess | Chess platform | OAuth | Yes | Unknown |
| Magic The Gathering | Card game data | No | No | Unknown |
| Marvel | Marvel comics | apiKey | Yes | Unknown |
| Mojang | Minecraft API | apiKey | Yes | Unknown |
| Monster Hunter World | Game data | No | Yes | Yes |
| Open Trivia | Trivia questions | No | Yes | Unknown |
| PandaScore | E-sports data | apiKey | Yes | Unknown |
| Path of Exile | Game information | OAuth | Yes | Unknown |
| PlayerDB | Account lookup | No | Yes | Unknown |
| Pokéapi | Pokemon information | No | Yes | Unknown |
| Pokémon TCG | Card information | No | Yes | Unknown |
| PUBG | Game data | apiKey | Yes | Yes |
| RAWG | Game database | apiKey | Yes | Unknown |
| Rick and Morty | Series information | No | Yes | Yes |
| Riot Games | League of Legends | apiKey | Yes | Unknown |
| RuneScape | RPG information | No | Yes | No |
| Scryfall | Magic database | No | Yes | Yes |
| SpaceTradersAPI | Space trading game | OAuth | Yes | Yes |
| Steam | Steam Web API | apiKey | Yes | No |
| SuperHeroes | Superhero data | apiKey | Yes | Unknown |
| Universalis | FF14 market data | No | Yes | Yes |
| Valorant | In-game data | No | Yes | Unknown |
| Wargaming.net | Game info/stats | apiKey | Yes | No |
| xkcd | Comic JSON | No | Yes | No |
| Yu-Gi-Oh! | TCG information | No | Yes | Unknown |

**Quick start (PokéAPI — no auth):**
```typescript
const res = await fetch('https://pokeapi.co/api/v2/pokemon/ditto');
const pokemon = await res.json();
```

**Quick start (Rick and Morty — no auth):**
```typescript
const res = await fetch('https://rickandmortyapi.com/api/character/1');
const character = await res.json();
```

---

### Geocoding (30+ APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Actinia Grass GIS | Geographical data (GRASS GIS) | apiKey | Yes | Unknown |
| administrative-divisons-db | Country administrative divisions | No | Yes | Yes |
| ApogeoAPI | Countries, states, cities, IP geo | apiKey | Yes | Yes |
| adresse.data.gouv.fr | French address database | No | Yes | Unknown |
| Airtel IP | IP Geolocation | No | Yes | Unknown |
| Apiip | IP location lookup | apiKey | Yes | Yes |
| Battuta | Location cascade API | apiKey | No | Unknown |
| BdAPIs | Bangladesh divisions/districts | No | Yes | Unknown |
| BigDataCloud | IP geolocation with security | apiKey | Yes | Unknown |
| Bing Maps | Digital maps | apiKey | Yes | Unknown |
| bng2latlong | British coordinates to WGS84 | No | Yes | Yes |
| Cartes.io | Maps and markers creator | No | Yes | Unknown |
| IPstack | Visitor geolocation by IP | apiKey | Yes | Unknown |
| ipapi.com | Real-time geolocation | apiKey | Yes | Unknown |
| HERE Maps | Mapping and routing | apiKey | Yes | Unknown |
| ip-api | IP geolocation (free tier) | No | Yes | Unknown |
| OpenCageData | Geocoding/reverse geocoding | apiKey | Yes | Yes |
| OpenStreetMap Nominatim | Free geocoding | No | Yes | Yes |
| PositionStack | Forward/reverse geocoding | apiKey | Yes | Unknown |
| Radar | Location platform | apiKey | Yes | Yes |
| TomTom | Map and routing APIs | apiKey | Yes | Yes |

**Quick start (OpenStreetMap Nominatim — no auth):**
```typescript
const res = await fetch(
  'https://nominatim.openstreetmap.org/search?q=New+York&format=json',
  { headers: { 'User-Agent': 'MyApp/1.0' } }
);
const results = await res.json();
```

---

### Government (4 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Open Charge Map | EV charging stations | apiKey | Yes | Unknown |
| Represent by Open North | Canadian government data | No | Yes | Unknown |
| USAspending.gov | US federal spending data | No | Yes | Yes |
| UK Parliament | UK Parliament information | No | Yes | Unknown |

**Quick start (USAspending.gov — no auth):**
```typescript
const res = await fetch('https://api.usaspending.gov/api/v2/references/agency/456/');
const data = await res.json();
```

---

### Health (13 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| CERNER Smart Health IT | Healthcare data standards | No | Yes | Unknown |
| Clinicaltrials.gov | Clinical trial data | No | Yes | Unknown |
| FDA | Drug and device data | apiKey | Yes | Unknown |
| Healthcare.gov | US healthcare information | No | Yes | Unknown |
| Infermedica | Medical inference engine | apiKey | Yes | Unknown |
| Orphanet | Rare disease information | apiKey | Yes | Unknown |
| PharmGKB | Pharmacogenomics data | No | Yes | Unknown |
| PubMed Central | Biomedical literature | No | Yes | Unknown |
| SNOMED CT | Medical terminology | apiKey | Yes | Unknown |
| Wger | Workout and exercise data | No | Yes | Yes |

**Quick start (Clinicaltrials.gov — no auth):**
```typescript
const res = await fetch('https://clinicaltrials.gov/api/v2/studies?query.term=cancer&pageSize=5');
const data = await res.json();
```

---

### Jobs (11 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Arbeitnow | German job board | No | Yes | Yes |
| CareerOneStop | US DOL jobs | apiKey | Yes | Unknown |
| Indeed | Job search | apiKey | Yes | Unknown |
| Jooble | Job search aggregator | apiKey | Yes | Unknown |
| LinkedIn | Professional network jobs | OAuth | Yes | Unknown |
| Open Skills | Job skills data | No | Yes | Unknown |
| Reed | UK job board | apiKey | Yes | Unknown |
| TheUSAJobs | US government jobs | apiKey | Yes | Unknown |
| ZipRecruiter | Job search/posting | apiKey | Yes | Unknown |

**Quick start (Arbeitnow — no auth):**
```typescript
const res = await fetch('https://www.arbeitnow.com/api/job-board-api');
const { data } = await res.json();
```

---

### Machine Learning (7 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Clarifai | Computer vision/NLP models | apiKey | Yes | Unknown |
| Hugging Face | ML model inference | apiKey | Yes | Yes |
| IBM Watson | Cognitive computing | apiKey | Yes | Unknown |
| Microsoft Cognitive Services | AI and ML services | apiKey | Yes | Unknown |
| Replicate | ML model API | apiKey | Yes | Unknown |
| TensorFlow.js | JavaScript ML library | No | Yes | Yes |

**Install (Hugging Face):**
```bash
npm install @huggingface/inference
```
```typescript
import { HfInference } from '@huggingface/inference';
const hf = new HfInference(process.env.HF_TOKEN);
const result = await hf.textGeneration({ model: 'gpt2', inputs: 'Hello world' });
```

**Install (Replicate):**
```bash
npm install replicate
```
```typescript
import Replicate from 'replicate';
const replicate = new Replicate({ auth: process.env.REPLICATE_API_TOKEN });
const output = await replicate.run('stability-ai/stable-diffusion:...', { input: { prompt: 'a dog' } });
```

---

### Music (9 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Deezer | Stream music/libraries | OAuth | Yes | Unknown |
| Genius | Song lyrics/metadata | OAuth | Yes | Unknown |
| iTunes Search | Music search | No | Yes | Unknown |
| LastFM | Music metadata/history | apiKey | Yes | Unknown |
| Lyrics.ovh | Song lyrics | No | Yes | Yes |
| MusixMatch | Lyrics and metadata | apiKey | Yes | Unknown |
| Spotify | Streaming service data | OAuth | Yes | Yes |

**Install (Spotify):**
```bash
npm install spotify-web-api-node
```
```typescript
import SpotifyWebApi from 'spotify-web-api-node';
const spotifyApi = new SpotifyWebApi({ clientId: process.env.SPOTIFY_ID, clientSecret: process.env.SPOTIFY_SECRET });
await spotifyApi.clientCredentialsGrant().then(data => spotifyApi.setAccessToken(data.body.access_token));
const res = await spotifyApi.searchTracks('Bohemian Rhapsody');
```

**Quick start (iTunes Search — no auth):**
```typescript
const res = await fetch('https://itunes.apple.com/search?term=jack+johnson&limit=5');
const { results } = await res.json();
```

---

### News (14 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Currents | Latest news/headlines | apiKey | Yes | Yes |
| Feedbin | Feed reading/aggregation | OAuth | Yes | Unknown |
| GNews | News via search indexing | apiKey | Yes | Unknown |
| Guardian | Guardian newspaper content | apiKey | Yes | Unknown |
| Hacker News | Tech community news | No | Yes | Yes |
| MediaStack | Real-time news | apiKey | Yes | Unknown |
| NewsAPI | Worldwide publications | apiKey | Yes | Unknown |
| NewsData.io | 1000+ source aggregator | apiKey | Yes | Unknown |
| Newscatcher | Worldwide news articles | apiKey | Yes | Unknown |
| New York Times | NYT archives | apiKey | Yes | Unknown |
| NPR | Public radio content | apiKey | Yes | Unknown |
| RSS feed to JSON | RSS to JSON converter | No | Yes | Yes |

**Quick start (Hacker News — no auth):**
```typescript
const res = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json');
const topIds = await res.json(); // array of story IDs
const story = await fetch(`https://hacker-news.firebaseio.com/v0/item/${topIds[0]}.json`).then(r => r.json());
```

---

### Open Data (34 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| API Ninjas | Multiple public data APIs | apiKey | Yes | Yes |
| Archive.org | Wayback Machine/digital library | No | Yes | Unknown |
| City Bikes | Bike sharing worldwide | No | Yes | Unknown |
| DBpedia | Knowledge from Wikipedia | No | Yes | Unknown |
| European Commission | EU official data | No | Yes | Unknown |
| FRED | Economic/statistical data | apiKey | Yes | Yes |
| Geo DB Cities | City/geographical data | apiKey | Yes | Yes |
| Global Trade | International trade data | No | Yes | Unknown |
| IATI | International aid data | No | Yes | Unknown |
| Nager.Date | Public holidays 90+ countries | No | Yes | No |
| Open Corporates | Global corporate registry | apiKey | Yes | Unknown |
| OpenLibrary | Book metadata/digital library | No | Yes | No |
| openrouteservice | Mapping and routing | apiKey | Yes | Yes |
| Open Street Map | Collaborative geographic data | No | Yes | Unknown |
| ORCID | Research contributor IDs | No | Yes | Unknown |
| Overpass API | OpenStreetMap queries | No | Yes | Unknown |
| Quandl | Alternative/financial data | apiKey | Yes | Unknown |
| Socrata | Open data platform | No | Yes | Unknown |
| UN DataStore | UN development data | No | Yes | Unknown |
| Wikidata | Structured knowledge base | No | Yes | Yes |
| Zenodo | Research data repository | apiKey | Yes | Unknown |

**Quick start (Wikidata — no auth):**
```typescript
const res = await fetch(
  'https://www.wikidata.org/w/api.php?action=wbgetentities&ids=Q42&format=json&origin=*'
);
const { entities } = await res.json();
```

---

### Open Source Projects (7 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Cachet | Status page system | apiKey | Yes | Unknown |
| Gitea | Self-hosted git repos | apiKey | Yes | Unknown |
| Libraries.io | Library/package tracking | apiKey | Yes | Yes |
| Open Food Facts | Food product database | No | Yes | Unknown |
| Open Trivia DB | Trivia questions | No | Yes | Unknown |
| Openverse | CC-licensed creative media | apiKey | Yes | Yes |

---

### Patent (5 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| EPO | European patent search | No | Yes | Unknown |
| Google Patents | Patent search/analytics | No | Yes | Unknown |
| Justia Patents | US patent data | apiKey | Yes | Unknown |
| PatentsView | US patent research | No | Yes | Unknown |
| USPTO | US patent/trademark data | No | Yes | Unknown |

---

### Personality (11 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Advice Slip | Random advice/wisdom | No | Yes | Unknown |
| Affirmations | Daily positive affirmations | No | Yes | Yes |
| Forismatic | Random motivational quotes | No | No | Unknown |
| Inspiration | Inspirational quotes | No | Yes | Unknown |
| Kanye Rest | Kanye West quotes | No | Yes | Unknown |
| Programming Quotes | Programming quotes | No | Yes | Yes |
| Quotable | Famous quotations | No | Yes | Yes |
| Quote Garden | Random quotes/authors | No | Yes | Yes |
| Zen Quotes | Philosophical quotes | No | Yes | Yes |

**Quick start (Kanye Rest — no auth):**
```typescript
const res = await fetch('https://api.kanye.rest/');
const { quote } = await res.json();
```

---

### Phone (6 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Numverify | Global phone validation | apiKey | Yes | Unknown |
| CloudMersive Validate | Phone validation | apiKey | Yes | Yes |
| Phone Validation (AbstractAPI) | Verify/format phones | apiKey | Yes | Yes |
| Twilio | SMS/communication | apiKey | Yes | Unknown |
| veriPhone | Phone format checking | apiKey | Yes | Unknown |

**Install (Twilio):**
```bash
npm install twilio
```
```typescript
import twilio from 'twilio';
const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);
await client.messages.create({ body: 'Hello', from: '+1234567890', to: '+0987654321' });
```

---

### Photography (9 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Cloudinary | Image/video processing | apiKey | Yes | Yes |
| Flickr | Photo hosting/sharing | OAuth | Yes | Unknown |
| ImgBB | Image hosting | apiKey | Yes | Unknown |
| Imgur | Image sharing/storage | OAuth | Yes | Unknown |
| Pexels | Free stock photography | apiKey | Yes | Yes |
| Pixabay | Free stock images/videos | apiKey | Yes | Unknown |
| SmugMug | Photo hosting | OAuth | Yes | Unknown |
| Unsplash | Free stock photos | apiKey | Yes | Yes |
| Zenfolio | Photography portfolio | apiKey | Yes | Unknown |

**Install (Cloudinary):**
```bash
npm install cloudinary
```
```typescript
import { v2 as cloudinary } from 'cloudinary';
cloudinary.config({ cloud_name: process.env.CLOUD_NAME, api_key: process.env.CLOUDINARY_KEY, api_secret: process.env.CLOUDINARY_SECRET });
const result = await cloudinary.uploader.upload('local/path/to/file.jpg');
```

**Quick start (Unsplash):**
```typescript
const res = await fetch('https://api.unsplash.com/photos/random?query=nature', {
  headers: { Authorization: `Client-ID ${process.env.UNSPLASH_KEY}` }
});
```

---

### Science & Math (20 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| CORE | Open access research papers | apiKey | Yes | Unknown |
| GBIF | Global Biodiversity data | No | Yes | Yes |
| Math.js | Math expression evaluator | No | Yes | Yes |
| Newton | Symbolic math solver | No | Yes | Yes |
| NOAA Weather Forecast | US weather data | No | Yes | Unknown |
| Open Charge Map | EV charging locations | apiKey | Yes | Yes |
| Open Elevation | Elevation for coordinates | No | Yes | Yes |
| Open Notify | ISS location/astronauts | No | Yes | No |
| OpenAIRE | Open access research metadata | No | Yes | Unknown |
| Periodic Table | Chemical elements data | No | Yes | Yes |
| Planets | Planets and moons data | No | Yes | Yes |
| Sunrise and Sunset | Sun times by coordinates | No | Yes | Yes |
| USGS Earthquake Hazards | Earthquake monitoring | No | Yes | Yes |
| USGS Water Services | US water resource data | No | Yes | Yes |
| World Bank Open Data | Global development indicators | No | Yes | Yes |

**Quick start (Newton — symbolic math, no auth):**
```typescript
const res = await fetch('https://newton.vercel.app/api/v2/simplify/2%5Ex%2B3%5Ex');
const { result } = await res.json();
```

**Quick start (Open Notify ISS — no auth):**
```typescript
const res = await fetch('http://api.open-notify.org/iss-now.json');
const { iss_position } = await res.json(); // { latitude, longitude }
```

---

### Security (15 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Censys | Internet-connected device search | apiKey | Yes | Unknown |
| Certificate Transparency | Public certificate logs | No | Yes | Unknown |
| Crtsh | Certificate transparency search | No | Yes | Unknown |
| HackerOne | Vulnerability disclosure | apiKey | Yes | Unknown |
| Have I Been Pwned | Data breach notification | apiKey | Yes | Unknown |
| Microsoft Security Update | Security updates | No | Yes | Unknown |
| National Vulnerability Database | CVE database | apiKey | Yes | Unknown |
| OpenPhish | Phishing intelligence | No | Yes | Unknown |
| Pulsedive | IOC data | apiKey | Yes | Yes |
| Shodan | Device search engine | apiKey | Yes | Unknown |
| Snyk | Vulnerability scanning | apiKey | Yes | Unknown |
| Vulners | Vulnerability database | apiKey | Yes | Unknown |

**Quick start (Have I Been Pwned):**
```typescript
const res = await fetch('https://haveibeenpwned.com/api/v3/breachedaccount/test@example.com', {
  headers: { 'hibp-api-key': process.env.HIBP_KEY!, 'User-Agent': 'MyApp' }
});
```

---

### Shopping (15 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Affiliate Window | Affiliate network | OAuth | Yes | Unknown |
| Amazon Product Advertising | Product search | apiKey | Yes | Unknown |
| Best Buy | Product search/pricing | apiKey | Yes | Unknown |
| Clothing API | Clothing products | apiKey | Yes | Unknown |
| Contentful Commerce | E-commerce content | apiKey | Yes | Yes |
| eBay | E-commerce marketplace | OAuth | Yes | Unknown |
| Etsy | Handmade marketplace | apiKey | Yes | Unknown |
| Kroger | Supermarket products | apiKey | Yes | Unknown |
| Target | Product catalog/pricing | apiKey | Yes | Unknown |
| Tesco | UK supermarket products | apiKey | Yes | Unknown |
| Walmarts | Retail marketplace | apiKey | Yes | Yes |

---

### Social (27 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Bluesky | Decentralized social | No | Yes | Unknown |
| Discord | Community/chat platform | OAuth | Yes | Unknown |
| Disqus | Comment hosting | OAuth | Yes | Unknown |
| Facebook | Social media | OAuth | Yes | Unknown |
| Foursquare | Location-based social | OAuth | Yes | Unknown |
| GitHub | Code/collaboration | OAuth | Yes | Yes |
| Imgur | Image sharing | OAuth | Yes | Unknown |
| Instagram | Photo/video sharing | OAuth | Yes | Unknown |
| LinkedIn | Professional network | OAuth | Yes | Unknown |
| Mastodon | Open source social | OAuth | Yes | Unknown |
| Medium | Blogging platform | apiKey | Yes | Unknown |
| Meetup | Event organization | OAuth | Yes | Unknown |
| ProductHunt | Product discovery | apiKey | Yes | Unknown |
| Reddit | Discussion/sharing | OAuth | Yes | Unknown |
| Snapchat | Photo/video messaging | OAuth | Yes | Unknown |
| Tumblr | Microblogging | OAuth | Yes | Unknown |
| Twitch | Live streaming | OAuth | Yes | Unknown |
| Twitter/X | Social media | OAuth | Yes | Unknown |
| VK | Russian social network | OAuth | Yes | Unknown |
| Vimeo | Video hosting | OAuth | Yes | Unknown |
| YouTube | Video sharing | OAuth | Yes | Yes |

**Install (Discord):**
```bash
npm install discord.js
```
```typescript
import { Client, GatewayIntentBits } from 'discord.js';
const client = new Client({ intents: [GatewayIntentBits.Guilds] });
client.login(process.env.DISCORD_TOKEN);
```

**Install (Reddit — PRAW equivalent):**
```bash
npm install snoowrap
```

---

### Sports & Fitness (40+ APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| API-Football | Football/soccer data | apiKey | Yes | Unknown |
| API-Hockey | Hockey stats | apiKey | Yes | Unknown |
| Baseball (MLB) | MLB data | apiKey | Yes | Unknown |
| Basketball (NBA) | NBA stats/schedules | apiKey | Yes | Unknown |
| Cartola | Brazilian soccer fantasy | No | Yes | Unknown |
| Cricket | Match/player data | apiKey | Yes | Unknown |
| CricketData | Cricket statistics | No | Yes | Yes |
| ESPN | Sports news/scores | apiKey | Yes | Unknown |
| Fitbit | Fitness tracking | OAuth | Yes | Unknown |
| Football-Data | Football competitions | apiKey | Yes | Unknown |
| Golf | Tournament data | apiKey | Yes | Unknown |
| JCDecaux Bike | Bike sharing | apiKey | Yes | Unknown |
| Kick | Sports livestreaming | No | Yes | Unknown |
| NFL | National Football League | apiKey | Yes | Unknown |
| NHL | National Hockey League | apiKey | Yes | Unknown |
| Olympics | Olympic data/medals | apiKey | Yes | Unknown |
| PGA Tour | Golf tour statistics | apiKey | Yes | Unknown |
| Premier League | English football | apiKey | Yes | Unknown |
| Racingpost | Horse racing/odds | apiKey | Yes | Unknown |
| Sportsipy | Sports info aggregation | No | Yes | Yes |
| TheRunGame | Running race info | No | Yes | Yes |
| Ticketmaster Events | Sporting event tickets | apiKey | Yes | Unknown |
| Tipster | Sports predictions | apiKey | Yes | Unknown |
| UFC | UFC data | apiKey | Yes | Unknown |
| Worldfootball | Football stats | No | Yes | Unknown |

---

### Test Data (12 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Faker | Generate fake data | No | Yes | Unknown |
| FakerJS | JS fake data library | No | Yes | Unknown |
| GeneratorAPI | Random data generator | No | Yes | Yes |
| Ipify | IP address for testing | No | Yes | Unknown |
| JSONPlaceholder | Fake JSON API | No | Yes | Yes |
| Loripsum | Lorem ipsum text | No | Yes | Unknown |
| Mockaroo | Mock data generator | apiKey | Yes | Unknown |
| Nominatim | OSM geocoding test data | No | Yes | Unknown |
| RandomAPI | Random data | No | Yes | Unknown |
| UIfaces | Fake user profiles | No | Yes | Unknown |
| Unsplash | Stock photos for testing | apiKey | Yes | Yes |

**Install (Faker.js — local library):**
```bash
npm install @faker-js/faker
```
```typescript
import { faker } from '@faker-js/faker';
const user = { name: faker.person.fullName(), email: faker.internet.email() };
```

---

### Text Analysis (12 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Aylien | NLP and text analysis | apiKey | Yes | Unknown |
| Dandelion | NLP/entity recognition | apiKey | Yes | Unknown |
| DetoxifyAPI | Toxicity detection | No | Yes | Yes |
| Google Cloud Natural Language | Text analysis/NLP | apiKey | Yes | Yes |
| IBM Watson NLU | Natural language understanding | apiKey | Yes | Yes |
| Meaning Cloud | Text analytics/sentiment | apiKey | Yes | Unknown |
| MonkeyLearn | Text classification | apiKey | Yes | Unknown |
| ParallelDots | AI text analysis | apiKey | Yes | Unknown |
| Sentiment140 | Sentiment analysis | No | Yes | Unknown |
| Twinword | Keyword/text analysis | apiKey | Yes | Unknown |

**Install (Google Cloud NL):**
```bash
npm install @google-cloud/language
```
```typescript
import { LanguageServiceClient } from '@google-cloud/language';
const client = new LanguageServiceClient();
const [result] = await client.analyzeSentiment({ document: { content: 'I love coding!', type: 'PLAIN_TEXT' } });
```

---

### Tracking (8 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| AfterShip | Package/shipment tracking | apiKey | Yes | Unknown |
| Eventsource | Real-time event tracking | apiKey | Yes | Unknown |
| Geolocation | IP geolocation tracking | apiKey | Yes | Yes |
| Google Analytics | Website traffic analytics | apiKey | Yes | Unknown |
| Piwik | Web analytics/tracking | apiKey | Yes | Unknown |
| Segment | Customer data platform | apiKey | Yes | Unknown |
| TrackAPI | Shipment tracking aggregator | apiKey | Yes | Unknown |

**Install (Segment):**
```bash
npm install @segment/analytics-node
```
```typescript
import { Analytics } from '@segment/analytics-node';
const analytics = new Analytics({ writeKey: process.env.SEGMENT_KEY! });
analytics.track({ userId: 'user123', event: 'Signed Up' });
```

---

### Transportation (30+ APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Amadeus | Travel and flight data | apiKey | Yes | Unknown |
| BlaBlaCar | Ride-sharing | apiKey | Yes | Unknown |
| Citymapper | City transport directions | apiKey | Yes | Unknown |
| Deutsche Bahn | German railway | apiKey | Yes | Unknown |
| Edmunds | Car data/pricing | apiKey | Yes | Unknown |
| Grab | SE Asian ride-hailing | OAuth | Yes | Unknown |
| HERE Maps | Mapping/routing | apiKey | Yes | Unknown |
| Hypertrack | Real-time location | apiKey | Yes | Yes |
| Kiwi | Flight search/booking | apiKey | Yes | Unknown |
| Lyft | Ride-sharing | OAuth | Yes | Unknown |
| Mapbox | Mapping/navigation | apiKey | Yes | Unknown |
| Navitia | Public transport data | apiKey | Yes | Yes |
| Parkwhiz | Parking reservations | apiKey | Yes | Unknown |
| Rome2rio | Route planning | apiKey | Yes | Unknown |
| Skyscanner | Flight search | apiKey | Yes | Unknown |
| Tfl | London Transport | No | Yes | Unknown |
| Turo | Car sharing | apiKey | Yes | Unknown |
| Uber | Ride-sharing/logistics | OAuth | Yes | Unknown |
| Zipcar | Car sharing service | apiKey | Yes | Unknown |

**Install (Mapbox):**
```bash
npm install mapbox-gl  # for maps
npm install @mapbox/mapbox-sdk  # for APIs
```
```typescript
import mbxGeocoding from '@mapbox/mapbox-sdk/services/geocoding';
const geocodingClient = mbxGeocoding({ accessToken: process.env.MAPBOX_TOKEN! });
const res = await geocodingClient.forwardGeocode({ query: 'Paris, France', limit: 1 }).send();
```

---

### URL Shorteners (7 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Bitly | URL shortening/analytics | OAuth | Yes | Unknown |
| Branch | Deep links/analytics | apiKey | Yes | Unknown |
| Firebase Dynamic Links | Short links with analytics | apiKey | Yes | Unknown |
| Is.gd | Simple URL shortener | No | Yes | No |
| Rebrandly | Custom short links | apiKey | Yes | Unknown |
| TinyURL | Basic URL shortener | No | Yes | No |
| v.gd | URL shortener | No | Yes | No |

**Quick start (Is.gd — no auth):**
```typescript
const res = await fetch(`https://is.gd/create.php?format=json&url=${encodeURIComponent('https://example.com/very/long/url')}`);
const { shorturl } = await res.json();
```

---

### Vehicle (9 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Brazilian Vehicles | Brazilian vehicle registration | No | Yes | Unknown |
| Carsxe | Vehicle data/specs | apiKey | Yes | Unknown |
| FIPE | Brazilian vehicle prices | No | Yes | Unknown |
| Kelly Blue Book | Car valuation/pricing | apiKey | Yes | Unknown |
| NHTSA | US vehicle safety/recall | No | Yes | Unknown |
| SORN | UK vehicle registration | apiKey | Yes | Unknown |
| Vincario | Vehicle history reports | apiKey | Yes | Unknown |

**Quick start (NHTSA — no auth):**
```typescript
const res = await fetch('https://vpic.nhtsa.dot.gov/api/vehicles/decodevin/5UXWX7C5*BA?format=json');
const { Results } = await res.json();
```

---

### Video (6 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| Dailymotion | Video sharing platform | apiKey | Yes | Unknown |
| Mux | Video infrastructure | apiKey | Yes | Yes |
| Twitch | Live streaming data | OAuth | Yes | Unknown |
| Vimeo | Video hosting/API | apiKey | Yes | Yes |
| YouTube | Video platform/data | OAuth | Yes | Yes |

**Install (YouTube Data API):**
```bash
npm install googleapis
```
```typescript
import { google } from 'googleapis';
const youtube = google.youtube({ version: 'v3', auth: process.env.YOUTUBE_KEY });
const res = await youtube.search.list({ part: ['snippet'], q: 'coding tutorials', maxResults: 5 });
```

---

### Weather (9 APIs)

| API | Description | Auth | HTTPS | CORS |
|-----|-------------|------|-------|------|
| NOAA NWS | US weather forecasts/alerts | No | Yes | Unknown |
| Open-Meteo | Free weather data | No | Yes | Yes |
| Visual Crossing | Historical/forecast data | apiKey | Yes | Yes |
| Weather.gov | US National Weather Service | No | Yes | Unknown |
| Weatherstack | Instant accurate weather | apiKey | Yes | Unknown |
| WeatherAPI | Weather data/forecasts | apiKey | Yes | Yes |
| WeatherUnlocked | Global weather data | apiKey | Yes | Unknown |
| Wunderground | Weather underground data | apiKey | Yes | Unknown |

**Quick start (Open-Meteo — no auth):**
```typescript
const res = await fetch(
  'https://api.open-meteo.com/v1/forecast?latitude=40.71&longitude=-74.00&current_weather=true'
);
const { current_weather } = await res.json();
```

**Quick start (OpenWeatherMap — apiKey):**
```typescript
const res = await fetch(
  `https://api.openweathermap.org/data/2.5/weather?q=London&appid=${process.env.OWM_KEY}&units=metric`
);
const weather = await res.json();
```

---

## Integrating Any API as a Claude Tool

This pattern wraps any API into a Claude tool for use in an agent:

```typescript
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic(); // ANTHROPIC_API_KEY from env

// 1. Define the tool schema
const weatherTool: Anthropic.Tool = {
  name: 'get_weather',
  description: 'Get current weather for a city',
  input_schema: {
    type: 'object' as const,
    properties: {
      city: { type: 'string', description: 'City name' },
      units: { type: 'string', enum: ['metric', 'imperial'], description: 'Temperature units' }
    },
    required: ['city']
  }
};

// 2. Execute the tool when Claude calls it
async function executeWeatherTool(input: { city: string; units?: string }) {
  const units = input.units ?? 'metric';
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${input.city}&appid=${process.env.OWM_KEY}&units=${units}`
  );
  return res.json();
}

// 3. Agentic loop
async function runAgent(userMessage: string) {
  const messages: Anthropic.MessageParam[] = [{ role: 'user', content: userMessage }];

  while (true) {
    const response = await client.messages.create({
      model: 'claude-opus-4-8',
      max_tokens: 4096,
      tools: [weatherTool],
      messages
    });

    if (response.stop_reason === 'end_turn') {
      return response.content.find(b => b.type === 'text')?.text;
    }

    const toolUses = response.content.filter(b => b.type === 'tool_use');
    const toolResults: Anthropic.ToolResultBlockParam[] = [];

    for (const toolUse of toolUses) {
      if (toolUse.type !== 'tool_use') continue;
      const result = await executeWeatherTool(toolUse.input as { city: string; units?: string });
      toolResults.push({ type: 'tool_result', tool_use_id: toolUse.id, content: JSON.stringify(result) });
    }

    messages.push({ role: 'assistant', content: response.content });
    messages.push({ role: 'user', content: toolResults });
  }
}
```

---

## React Integration Pattern (for iris-gallery and similar apps)

```typescript
// hooks/useApi.ts
import { useState, useCallback } from 'react';

export function useApi<T>(fetcher: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await fetcher());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [fetcher]);

  return { data, loading, error, execute };
}

// Usage example:
// const { data, loading, execute } = useApi(() =>
//   fetch('https://api.open-meteo.com/v1/forecast?latitude=40&longitude=-74&current_weather=true').then(r => r.json())
// );
```

---

## Environment Variable Checklist

Add these to `.env` as needed:

```bash
# AI / Claude
ANTHROPIC_API_KEY=

# Weather
OWM_KEY=               # OpenWeatherMap
WEATHERAPI_KEY=        # WeatherAPI.com

# Finance & Crypto
ALPHAVANTAGE_KEY=      # Alpha Vantage stocks
FINNHUB_KEY=           # Finnhub
COINMARKETCAP_KEY=     # CoinMarketCap
ETHERSCAN_KEY=         # Etherscan

# Media & Photos
UNSPLASH_KEY=          # Unsplash
CLOUDINARY_KEY=        # Cloudinary
CLOUDINARY_SECRET=     # Cloudinary
CLOUD_NAME=            # Cloudinary

# Music & Entertainment
SPOTIFY_ID=            # Spotify
SPOTIFY_SECRET=        # Spotify
LASTFM_KEY=            # Last.fm

# Social
DISCORD_TOKEN=         # Discord bot
TWITTER_BEARER=        # Twitter v2
GITHUB_TOKEN=          # GitHub

# Communication
SENDGRID_API_KEY=      # SendGrid email
TWILIO_SID=            # Twilio
TWILIO_TOKEN=          # Twilio

# Maps & Location
MAPBOX_TOKEN=          # Mapbox
GOOGLE_MAPS_KEY=       # Google Maps

# Payments
STRIPE_SECRET=         # Stripe
PLAID_CLIENT_ID=       # Plaid
PLAID_SECRET=          # Plaid

# Security
HIBP_KEY=              # Have I Been Pwned
VIRUSTOTAL_KEY=        # VirusTotal
ABUSEIPDB_KEY=         # AbuseIPDB

# Storage
PINATA_KEY=            # Pinata IPFS
IMGBB_KEY=             # ImgBB

# Misc
HF_TOKEN=              # Hugging Face
REPLICATE_API_TOKEN=   # Replicate
NOTION_KEY=            # Notion
AIRTABLE_KEY=          # Airtable
```

---

## Source

Full up-to-date list: https://github.com/public-apis/public-apis
