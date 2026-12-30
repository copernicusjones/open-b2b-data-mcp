const APIFY_TOKEN = process.env.APIFY_TOKEN || 'YOUR_APIFY_TOKEN';

export const ACTORS = {
  multiAtsJobs: 'cherished_denizen~multi-ats-jobs-scraper',
  enterpriseAtsJobs: 'cherished_denizen~enterprise-ats-jobs-scraper',
  remoteTechJobs: 'cherished_denizen~remote-tech-jobs-aggregator',
  usDataBreaches: 'cherished_denizen~us-data-breach-intel-domain-resolver',
  preopeningHospitality: 'cherished_denizen~preopening-hospitality-liquor-leads',
};

export async function runActorSync(actorKey, payload = {}) {
  const actorId = ACTORS[actorKey];
  const url = `https://api.apify.com/v2/acts/${actorId}/run-sync-get-dataset-items?token=${APIFY_TOKEN}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Apify API error ${res.status}: ${await res.text()}`);
  return res.json();
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const items = await runActorSync('remoteTechJobs', { maxItems: 5 });
  console.log(`Fetched ${items.length} records`, items.slice(0, 2));
}
