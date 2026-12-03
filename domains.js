/* THE register of fleet domains (founder 2026-12-03): the only place where a domain's name, colour and robot types are written.
   Readers: the Fleet Manager (fleet-platform/index.html: buttons, tags, scope line, map colours, users), the Robots tab
   (robot-catalog/catalog.py) and the Domains page (rubiqos-site-src/build_site.py). Change a row here, rebuild, and all three change.
   Rules, checked by the build: every robot type of the Fleet Manager (MODELS) stands in exactly one domain; an unknown type or id stops the build.
   Format: the array is strict JSON (double quotes, no trailing comma), because the Python build reads it too. */
const DOMAIN_REGISTER = [
  {"id": "mobility",  "name": "Mobility",  "color": "#3b8fd0", "does": "Moves guests and staff on the roads",            "types": ["pod", "shuttle"]},
  {"id": "logistics", "name": "Logistics", "color": "#e8913a", "does": "Moves goods and runs maintenance work orders",   "types": ["drobot", "truck", "cart"]},
  {"id": "marine",    "name": "Marine",    "color": "#1f9a9a", "does": "Works on the water and at the berths",           "types": ["sboat", "hullbot"]},
  {"id": "grounds",   "name": "Grounds",   "color": "#4f9d58", "does": "Keeps lawns, beaches and footpaths",             "types": ["mower", "bclean", "sweep"]},
  {"id": "aerial",    "name": "Aerial",    "color": "#d0506a", "does": "Flies patrols over the shore",                   "types": ["drone"]}
];
