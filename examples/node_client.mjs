const APIFY_TOKEN = process.env.APIFY_TOKEN;

export const ACTORS = {
  multiAtsJobs: 'cherished_denizen~multi-ats-jobs-scraper',
  enterpriseAtsJobs: 'cherished_denizen~enterprise-ats-jobs-scraper',
  remoteTechJobs: 'cherished_denizen~remote-tech-jobs-aggregator',
  usDataBreaches: 'cherished_denizen~us-data-breach-intel-domain-resolver',
  preopeningHospitality: 'cherished_denizen~preopening-hospitality-liquor-leads',
};

export async function runActorSync(actorKey, payload = {}) {
  if (!APIFY_TOKEN) throw new Error('Set APIFY_TOKEN locally before running an Actor.');
  const actorId = ACTORS[actorKey];
  const url = `https://api.apify.com/v2/acts/${actorId}/run-sync-get-dataset-items`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${APIFY_TOKEN}` },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Apify API error ${res.status}: ${await res.text()}`);
  return res.json();
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const items = await runActorSync('remoteTechJobs', { sources: ['himalayas'], maxJobsPerSource: 5 });
  console.log(`Fetched ${items.length} records`, items.slice(0, 2));
}
