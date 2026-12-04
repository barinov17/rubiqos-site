/* THE register of fleet domains (founder 2026-12-03): the only place where a domain's name, colour and robot types are written.
   Readers: the Fleet Manager (fleet-platform/index.html: buttons, tags, scope line, robot colours, users), the Fleet tab
   (robot-catalog/catalog.py) and the register checks (rubiqos-site-src/build_site.py). Change a row here, rebuild, and all three change.
   Rules, checked by the build: every robot type of the Fleet Manager (MODELS) stands in exactly one domain; an unknown type or id stops the build.
   Seven domains and the exclusion rule: vault note "5. Research/Fleet Domains Decision 2026-12-03". No domain for guest services, spa treatments,
   F&B, cleaning inside rooms and villas, medical, water rescue and fire crew, security response: people do that work.
   Format: the array is strict JSON (double quotes, no trailing comma), because the Python build reads it too. */
const DOMAIN_REGISTER = [
  {"id": "mobility",    "name": "Mobility",    "color": "#3b8fd0", "does": "Moves guests and staff on the roads",                  "types": ["pod", "shuttle"]},
  {"id": "logistics",   "name": "Logistics",   "color": "#e8913a", "does": "Brings goods in and takes linen and waste out",        "types": ["drobot", "truck", "indoor", "linen"]},
  {"id": "cleaning",    "name": "Cleaning",    "color": "#8a6fd1", "does": "Cleans floors and glass in the shared areas",          "types": ["scrubber"]},
  {"id": "grounds",     "name": "Grounds",     "color": "#4f9d58", "does": "Keeps lawns, beaches, footpaths and pools",            "types": ["mower", "bclean", "sweep", "poolbot"]},
  {"id": "marina",      "name": "Marina",      "color": "#1f9a9a", "does": "Works on the water and at the berths",                 "types": ["sboat", "hullbot", "skimmer"]},
  {"id": "security",    "name": "Security",    "color": "#d0506a", "does": "Patrols and reports; people respond",                  "types": ["drone"]},
  {"id": "engineering", "name": "Engineering", "color": "#7a8796", "does": "Inspects the plants and runs maintenance work orders", "types": ["cart", "inspect"]}
];
