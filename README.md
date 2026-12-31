# open-b2b-data-mcp

Lightweight, MIT-licensed MCP integration kit and client templates for production B2B intelligence data sources powered by Apify (with upcoming x402 pay-per-request gateway support).

---

## English

### Included Data Tools
1. **Multi-ATS Jobs Scraper** (`cherished_denizen~multi-ats-jobs-scraper`) — Greenhouse, Lever & Ashby job boards.
2. **Enterprise ATS Jobs Scraper** (`cherished_denizen~enterprise-ats-jobs-scraper`) — SmartRecruiters, Recruitee & Workable boards.
3. **Remote Tech Jobs Aggregator** (`cherished_denizen~remote-tech-jobs-aggregator`) — 5 public remote tech APIs.
4. **US Data Breach Intel + Domain Resolver** (`cherished_denizen~us-data-breach-intel-domain-resolver`) — CA, TX, WA, OR breach filings with resolved domains.
5. **Pre-Opening Hospitality & Liquor License Leads** (`cherished_denizen~preopening-hospitality-liquor-leads`) — 5 US municipal/state portals.

### Quick Start (Claude Desktop / Cursor)
Copy `mcp.json` into your MCP config and replace `YOUR_APIFY_TOKEN` locally with an existing Apify API token. Do not paste tokens into chats or commit them. The client code itself is free; running hosted Actors may incur usage charges under your Apify plan. Review current item pricing and caps before invoking a run.

**First-run examples, using actual Actor input schema field names:**

- Breach disclosures: `{"states":["CA"],"maxRecords":5,"resolveDomains":false}` — currently listed $0.006 per emitted item ($0.03 for 5, excluding other platform charges).
- Remote job listings: `{"sources":["himalayas"],"maxJobsPerSource":5}` — currently $0.002 per emitted item ($0.01 for 5, excluding other platform charges).
- Hospitality records: `{"jurisdictions":["TX"],"maxLeadsPerJurisdiction":5,"maxTotalLeads":5}` — currently $0.005 per emitted item ($0.025 for 5, excluding other platform charges).

Check the Store input schema for additional options. `maxItems` is not a supported input for these three Actors. The examples are input demonstrations, not verified live execution or promises of exact record counts. Use the public records for research and monitoring, not unsolicited outreach.

### Templates Included
- `mcp.json` — Ready-to-paste config for Claude Desktop and Cursor
- `examples/python_client.py` — Minimal Python client
- `examples/node_client.mjs` — Minimal Node.js client (zero dependencies)
- `examples/n8n_workflow.json` — Importable n8n HTTP Request workflow
- `SUBMISSIONS.md` — Copy-paste listing descriptions for mcp.so, smithery.ai, glama.ai, and awesome-mcp-servers

---

## Español

Kit ligero de integración MCP bajo licencia MIT con plantillas listas para usar conectadas a fuentes de datos B2B en producción sobre Apify (y soporte próximo para pasarela x402).

### Herramientas de Datos Incluidas
1. **Multi-ATS Jobs Scraper** — Ofertas de Greenhouse, Lever y Ashby.
2. **Enterprise ATS Jobs Scraper** — Ofertas de SmartRecruiters, Recruitee y Workable.
3. **Remote Tech Jobs Aggregator** — 5 APIs públicas de empleo remoto tech.
4. **US Data Breach Intel + Domain Resolver** — Filtraciones de datos en CA, TX, WA y OR con dominio resuelto.
5. **Pre-Opening Hospitality & Liquor License Leads** — Leads de apertura de restaurantes/hoteles y licencias de licor en 5 portales de EE. UU.

### Inicio Rápido (Claude Desktop / Cursor)
Copia `mcp.json` en tu configuración MCP y reemplaza `YOUR_APIFY_TOKEN` localmente con tu token de Apify. No compartas el token. El código cliente es libre; la ejecución de los Actors puede generar cargos. Consulta los límites y precios en Apify antes de ejecutar.

## License
MIT
