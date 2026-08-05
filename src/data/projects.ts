/* ------------------------------------------------------------------
   Project + case-study content model
------------------------------------------------------------------ */

export type Tone = 'accent' | 'alt' | 'neutral' | 'warn'

export interface DiagramNode {
  label: string
  sub?: string
  tone?: Tone
}

export interface DiagramLayer {
  title: string
  nodes: DiagramNode[]
}

export interface DiagramSpec {
  title: string
  caption: string
  layers: DiagramLayer[]
  flow: string[]
}

export interface ProblemSolution {
  title: string
  problem: string
  solution: string[]
  result: string
}

export interface Metric {
  value: string
  label: string
}

export interface Project {
  slug: string
  title: string
  subtitle: string
  company: string
  period: string
  role: string
  category: string
  kind: 'Platform' | 'Mobile App' | 'AI Platform' | 'Microservice' | 'Web Portal' | 'Data Tool'
  icon: string
  accent: [string, string]
  featured: boolean
  cardSummary: string
  tags: string[]
  overview: string[]
  scale: Metric[]
  responsibilities: string[]
  features: { title: string; body: string }[]
  problems: ProblemSolution[]
  impact: string[]
  stack: { group: string; items: string[] }[]
  diagram: DiagramSpec
}

export const projects: Project[] = [
  /* ================================================================
     1 — Waste pickup operations platform
  ================================================================ */
  {
    slug: 'waste-pickup-operations-platform',
    title: 'Waste-Pickup Operations Platform',
    subtitle: 'Route optimisation, geographic zoning and fleet control for daily field operations',
    company: 'TCI',
    period: '2025 — Present',
    role: 'Full-Stack Engineer — backend, admin web, algorithms',
    category: 'Full-Stack Platform',
    kind: 'Platform',
    icon: 'Route',
    accent: ['#34d399', '#0e8f6b'],
    featured: true,
    cardSummary:
      'A production operations platform that turns raw customer signups into optimised multi-stop routes: DBSCAN/KMeans geographic clustering, Google OR-Tools vehicle routing, page-level RBAC and live fleet maps — run daily across Delhi–Gurugram.',
    tags: ['Flask', 'MySQL', 'Redis', 'OR-Tools', 'scikit-learn', 'React 19'],
    overview: [
      'Apartment-level waste collection sounds simple until you run it at city scale: hundreds of households, a limited fleet, geography that changes weekly, and four different internal teams who each need a different slice of the same data.',
      'Before this platform, route planning happened in spreadsheets and WhatsApp. I built the system that replaced it — a single pipeline that runs **customer → zone → optimised route → driver app → live map → history and reports**, with every step owned by the team that is actually accountable for it.',
      'The interesting engineering is in the middle layer: clustering customers geographically before the solver runs, keeping the constraint solver inside a request budget, and making sure a thousand concurrent driver requests cannot exhaust the database that the whole company shares.',
    ],
    scale: [
      { value: '1,000+', label: 'Concurrent driver requests targeted in pool design' },
      { value: '4', label: 'Internal role groups with least-privilege access' },
      { value: '2', label: 'Cities in daily operation (Delhi · Gurugram)' },
      { value: '10+', label: 'Ops modules from approval to scheduled reporting' },
    ],
    responsibilities: [
      'Architected the Flask REST API surface and the MySQL data model shared by admin, driver and customer clients.',
      'Integrated Google OR-Tools into the allocation flow and built the admin UI to run, review and export optimised routes.',
      'Implemented scikit-learn (DBSCAN / KMeans) geographic clustering to group customers before routing.',
      'Designed page-based RBAC — employee sessions, `page_master` / `page_access` tables and a global `before_request` API guard.',
      'Built the React 19 + Vite admin SPA: approvals, area/zone/cluster management, allocation UI, fleet and vendor workflows, live maps, history and Excel export.',
      'Added adaptive MySQL connection pooling with retries, unique constraints on route assignments, and APScheduler jobs for recurring reports.',
    ],
    features: [
      {
        title: 'Customer approval & area assignment',
        body: 'Pending apartment signups are vetted by the communication team, assigned to an area, and only then enter the routing pipeline.',
      },
      {
        title: 'Area → sub-area → apartment → zone',
        body: 'A four-level geographic hierarchy that lets ops reshape coverage without touching code or re-importing data.',
      },
      {
        title: 'Pickup allocation with OR-Tools',
        body: 'Select a customer set, run the solver, review the resulting multi-stop routes on a map, then export or assign them to the fleet.',
      },
      {
        title: 'Fleet & vendor workflows',
        body: 'Vehicle limits, sub-area selection, driver–vehicle–subarea binding, asset activation and a final day-plan submit step.',
      },
      {
        title: 'Live tracking & idle alerts',
        body: 'Leaflet/Google map view of the fleet with ETA to the next customer and Redis-deduplicated alerts when a vehicle sits still too long.',
      },
      {
        title: 'History, exports & scheduled reports',
        body: 'Pickup history with filters, XLSX export, and APScheduler jobs so managers stop asking someone to pull a spreadsheet every morning.',
      },
    ],
    problems: [
      {
        title: 'Manual route planning did not scale',
        problem:
          'Planning multi-stop pickup routes for a growing apartment customer base across Delhi–Gurugram was done by hand — slow, inconsistent between planners, and impossible to scale.',
        solution: [
          'Integrated **Google OR-Tools** (CP-SAT / routing solver) into the allocation flow with vehicle and stop constraints.',
          'Pre-grouped customers geographically with **DBSCAN / KMeans** so the solver works on tractable clusters instead of the entire city.',
          'Built an admin allocation UI: pick customers, run optimisation, inspect the route on a map, export or assign.',
        ],
        result:
          'Ops generate optimised routes from the panel in place of ad-hoc planning — faster allocation and consistent daily coverage.',
      },
      {
        title: 'MySQL connection exhaustion under driver load',
        problem:
          'During peak pickup windows every driver device hits the API simultaneously. Unbounded connections risked exhausting MySQL — for a database shared by ops, drivers and customers.',
        solution: [
          'Introduced a **MySQL connection pool with retry logic** in front of every query path.',
          'Added **adaptive pool sizing** that backs off when the server signals connection limits instead of failing the request.',
          'Tuned pool parameters against a 1,000+ concurrent driver target.',
        ],
        result: 'Stable API behaviour under peak load, with connections recycled rather than endlessly opened.',
      },
      {
        title: 'Flat access for four very different teams',
        problem:
          'Communication, fleet, vendor and founder teams need different screens and endpoints. A single “logged-in admin” model would have exposed operational data to everyone.',
        solution: [
          'Employee login with hashed passwords, failed-attempt tracking and lockout.',
          'A `page_master` + `page_access` permission model keyed to employee identity.',
          'A global Flask `before_request` guard that maps every route to its required page permission — so the API is authoritative, not the UI.',
          'React `ProtectedRoute` + auth context so navigation mirrors backend permissions exactly.',
        ],
        result: 'True least-privilege: approvals, allocation, vendor activation and founder dashboards are genuinely separated.',
      },
      {
        title: 'Blind fleet operations',
        problem:
          'Without live location and idle detection, ops could not tell a stuck vehicle from a slow one, and had no defensible ETA to give a customer.',
        solution: [
          'Built GPS ingest and fleet-location APIs across the main app and the vehicle microservice.',
          'Calculated ETA via **Google Distance Matrix** with caching and a Haversine fallback when the quota or network fails.',
          'Implemented **Redis-backed idle alerts** with dedupe keys so one idle period raises one alert, not fifty.',
        ],
        result: 'Fleet managers monitor vehicles in near real time with ETA and actionable idle alerts.',
      },
      {
        title: 'Duplicate route assignments under concurrency',
        problem:
          'Concurrent allocation runs and client retries could create duplicate route assignments and stop rows — which corrupts driver queues and every downstream report.',
        solution: [
          'Added database **unique-constraint initialisation helpers** for route assignments and route stops.',
          'Hardened allocation write paths to be idempotent and to respect those constraints.',
        ],
        result: 'No more “ghost” duplicate stops in driver or admin views; reporting numbers reconcile.',
      },
      {
        title: 'Error-prone vehicle master data',
        problem:
          'RC, insurance and vehicle metadata were typed by hand, producing bad fleet records and slow vehicle onboarding.',
        solution: [
          'Integrated **TCIL authentication + VAHAN vehicle lookup** to auto-populate registry data.',
          'Normalised VAHAN date formats and fuel / type / status enums into the MySQL schema.',
          'Exposed search-and-add flows in admin vehicle management.',
        ],
        result: 'Vehicle onboarding is faster and sourced from official registry data instead of memory.',
      },
    ],
    impact: [
      'Replaced spreadsheet-and-WhatsApp planning with one auditable digital pipeline from signup to completed pickup.',
      'Cut manual route planning out of the daily loop via OR-Tools allocation and geographic clustering.',
      'Gave fleet managers live maps, ETA and idle alerts instead of phone calls.',
      'Established least-privilege access boundaries for four internal teams on a single platform.',
    ],
    stack: [
      { group: 'Backend', items: ['Python', 'Flask', 'MySQL (pooled)', 'Redis', 'APScheduler', 'flask-limiter'] },
      { group: 'Algorithms', items: ['Google OR-Tools', 'scikit-learn (DBSCAN, KMeans)', 'Haversine / geospatial'] },
      { group: 'Frontend', items: ['React 19', 'Vite 7', 'React Router', 'Tailwind CSS', 'Framer Motion', 'Leaflet', 'SheetJS'] },
      { group: 'Integrations', items: ['Google Maps', 'Distance Matrix', 'TomTom Geocoding', 'TCIL / VAHAN'] },
    ],
    diagram: {
      title: 'Operations platform architecture',
      caption:
        'One Flask core serves four client surfaces. Clustering narrows the search space before the OR-Tools solver runs; Redis absorbs anything that would otherwise poll MySQL.',
      layers: [
        {
          title: 'Client surfaces',
          nodes: [
            { label: 'Admin SPA', sub: 'React 19 · Vite · Tailwind', tone: 'accent' },
            { label: 'Fleet & vendor consoles', sub: 'Role-scoped pages' },
            { label: 'Driver app', sub: 'React Native', tone: 'alt' },
          ],
        },
        {
          title: 'API & authorization',
          nodes: [
            { label: 'Flask REST API', sub: 'Sessions · rate limits', tone: 'accent' },
            { label: 'before_request guard', sub: 'route → page permission', tone: 'warn' },
            { label: 'page_master / page_access', sub: 'RBAC model' },
          ],
        },
        {
          title: 'Intelligence layer',
          nodes: [
            { label: 'DBSCAN / KMeans', sub: 'Geographic clustering', tone: 'alt' },
            { label: 'OR-Tools VRP solver', sub: 'Multi-stop optimisation', tone: 'accent' },
            { label: 'APScheduler', sub: 'Reports & maintenance' },
          ],
        },
        {
          title: 'State & storage',
          nodes: [
            { label: 'MySQL', sub: 'Adaptive pool + retries', tone: 'accent' },
            { label: 'Redis', sub: 'GPS state · idle dedupe · cache', tone: 'alt' },
            { label: 'Unique constraints', sub: 'Assignment integrity', tone: 'warn' },
          ],
        },
        {
          title: 'External services',
          nodes: [
            { label: 'Google Maps / Distance Matrix', sub: 'ETA + navigation' },
            { label: 'TomTom Geocoding', sub: 'Address → lat/lng' },
            { label: 'TCIL / VAHAN', sub: 'Vehicle registry' },
          ],
        },
      ],
      flow: [
        'Communication team approves a signup and assigns it to an area, sub-area and zone.',
        'Approved customers are clustered geographically (DBSCAN / KMeans) into routable groups.',
        'Fleet selects a cluster and vehicle limits; OR-Tools returns optimised multi-stop routes.',
        'Routes are written with unique constraints and pushed to the driver app as ordered stops.',
        'Driver devices stream GPS; Redis holds the hot state and feeds ETA + idle alerts to the admin map.',
        'Completed stops flow into pickup history, Excel exports and scheduled reports.',
      ],
    },
  },

  /* ================================================================
     2 — Customer app
  ================================================================ */
  {
    slug: 'customer-impact-app',
    title: 'Customer App — Impact & Live Tracking',
    subtitle: 'A consumer mobile product built on top of an operations database',
    company: 'TCI',
    period: '2025 — Present',
    role: 'Mobile + Backend Engineer — end-to-end ownership',
    category: 'Cross-Platform Mobile',
    kind: 'Mobile App',
    icon: 'Smartphone',
    accent: ['#22d3ee', '#0e7490'],
    featured: true,
    cardSummary:
      'React Native app for Android and iOS: OTP auth gated on operational approval, a recycling-impact engine that converts collected weight into trees, energy, water and GHG, and Zomato-style live driver tracking designed Redis-first so it never touches MySQL on the hot path.',
    tags: ['React Native 0.80', 'React 19', 'Flask', 'Redis', 'Google Maps', 'MySQL'],
    overview: [
      'Internal tools can be ugly. A customer app cannot. This one had to be a consumer-grade product — onboarding, animation, empty states, FAQ — while being fed entirely by an operations database designed for route planning.',
      'The core product idea: every completed pickup already records `waste_kg`. That number is sitting in an ops table doing nothing. Turn it into something a resident actually cares about — **trees, kWh, litres of water, GHG avoided** — and the service stops being “a truck that came” and becomes measurable.',
      'The hard constraint was live tracking. Driver devices push GPS roughly every ten seconds. If every customer app polled MySQL for that, concurrent customers would exhaust the same connection pool that ops and drivers depend on. So the tracking path was designed Redis-first from day one.',
    ],
    scale: [
      { value: '45s', label: 'Customer poll interval on the Redis-only hot path' },
      { value: '0', label: 'MySQL queries on the live-tracking hot path' },
      { value: '2', label: 'Platforms served by one portable Flask backend' },
      { value: '4', label: 'Impact metrics derived from collected weight' },
    ],
    responsibilities: [
      'Owned the React Native 0.80 / React 19 app architecture and every major screen.',
      'Built the Flask customer backend and the MySQL migrations behind it (`b2c_impact`, customer-identity hardening).',
      'Designed and implemented the recycling-impact engine: aggregation, conversion factors, decimal-safe quantisation and period-scoped upserts.',
      'Designed the Redis-first live-location architecture and built the map UX — heading-aware truck marker, smooth interpolation, follow camera.',
      'Implemented OTP authentication with an approval gate, session restore, device-token registration and notifications.',
      'Translated HTML design prototypes into production React Native screens with custom Inter/InterDisplay typography and impact animations.',
    ],
    features: [
      {
        title: 'Onboarding & signup with real coordinates',
        body: 'Device GPS with a proper permission flow plus Google reverse-geocoding, so the address entering the routing pipeline has usable lat/lng.',
      },
      {
        title: 'OTP login gated on approval',
        body: 'Signup creates a PENDING customer. OTP generation is only allowed for APPROVED accounts — the app cannot let an unvetted address into field routes.',
      },
      {
        title: 'Your Impact dashboard',
        body: 'Animated seed-to-tree growth, progress bars and a month selector over trees, energy, water and GHG metrics computed from real pickups.',
      },
      {
        title: 'Pickup history',
        body: 'Past stops read straight from `b2c_route_stops` with weights and status, including a designed empty state for new customers.',
      },
      {
        title: 'Live driver tracking',
        body: 'Google Maps view of driver → customer with heading-aware marker rotation and interpolated motion, backed by Redis vehicle-location keys.',
      },
      {
        title: 'Notifications, profile & FAQ',
        body: 'Notifee device-token registration, in-app notification list, profile editing, approval notifications and self-serve FAQ.',
      },
    ],
    problems: [
      {
        title: 'Customers could not see the value of recycling',
        problem:
          'After a pickup, the resident saw nothing. The only evidence anything happened was `waste_kg` in an operations table they would never look at.',
        solution: [
          'Built `/api/dashboard/metrics` to aggregate completed pickups per customer with optional month/year filters.',
          'Applied fixed conversion factors (energy, water, trees, GHG per kg) with decimal-safe quantisation.',
          'Persisted results in **`b2c_impact`**, upserted by `customer_id` + period, so the API has one source of truth and repeat opens stay consistent.',
          'Designed an animated “Your Impact” dashboard — tree growth, progress bars, month selector — from the EcoLoop/recycled-impact design references.',
        ],
        result: 'Residents see tangible outcomes from their own behaviour, which is the entire retention story for the service.',
      },
      {
        title: 'Live tracking without killing the connection pool',
        problem:
          'Driver GPS updates every ~10s. A naive map polling MySQL every few seconds, multiplied by concurrent customers, would exhaust the pool shared with ops and drivers.',
        solution: [
          'Designed a **Redis-first** live-location architecture and documented it as a system-design doc before writing code.',
          'Reused the existing `vehicle_location:{vehicle_no}` keys already written by the vehicle service — no duplicate ingest path.',
          'Set the customer poll interval to **45s** on a Redis-only hot path; MySQL is touched only for session/identity and rare fallback.',
          'Built the map UX to hide the poll interval: interpolated marker movement and heading rotation make 45s data feel continuous.',
        ],
        result: 'Tracking that scales with customer count instead of amplifying database load — and still feels real-time.',
      },
      {
        title: 'Signup spam versus real service eligibility',
        problem:
          'Anyone can install an app and register. Ops must vet the apartment and address first, or unserviceable customers end up inside optimised routes.',
        solution: [
          'Signup creates the customer as **PENDING**; OTP generation is refused for non-approved accounts.',
          'Pending-approval session handling in the app plus a local notification when the profile is approved.',
          'Admin status update that also syncs approved customers into the geographic cluster tables used for routing.',
        ],
        result: 'A clean gate between marketing signup and operational readiness — field routes only ever contain approved customers.',
      },
      {
        title: 'Unreliable SMS OTP delivery',
        problem:
          'Indian SMS paths fail and lag. Blocking every login on a flaky gateway freezes QA, demos and real users alike — but a permanent password backdoor is not acceptable either.',
        solution: [
          'Implemented OTP generate/verify with expiry, single-use enforcement and explicit error states.',
          'Added a test OTP endpoint and debug-friendly responses for the case where the OTP generated but SMS delivery failed.',
          'Clear app-side UX for expired, already-used and invalid codes.',
        ],
        result: 'Reliable auth in development and production without weakening the production model.',
      },
      {
        title: 'Customer-facing numbers must match ops reality',
        problem:
          'If the app computed metrics from a different source than route completion, every mismatch becomes a “wrong kg” support ticket and the whole impact feature loses credibility.',
        solution: [
          'Sourced both metrics and history from **`b2c_route_stops`** — the exact rows drivers complete in the field.',
          'Normalised status checks on `COMPLETED`, quantised decimals and applied consistent period filters.',
          'Upserted into `b2c_impact` per period so a customer never sees two different totals for the same month.',
        ],
        result: 'Resident-facing numbers reconcile with field operations by construction, not by luck.',
      },
      {
        title: 'Fragile customer identity in a shared database',
        problem:
          'The production-like database is shared across customer and ops apps, with real risk of duplicate `customer_id` values and inconsistent primary-key assumptions — dangerous for impact upserts and history joins.',
        solution: [
          'Added an admin endpoint to detect duplicate customer IDs.',
          'Wrote migrations to harden the primary key and repair existing duplicates.',
          'Added defensive casting wherever customer id crosses table boundaries.',
        ],
        result: 'Safe identity semantics for metrics and profile APIs on a multi-app shared database.',
      },
      {
        title: 'One backend, two platforms, three networking realities',
        problem:
          'Android emulator, iOS simulator and physical devices each reach a development host differently (`10.0.2.2`, host IP, ADB reverse). A misconfigured base URL breaks every feature at once.',
        solution: [
          'Kept one **portable Flask backend** documented for both platforms.',
          'Resolved the API base URL by environment and platform, with ADB reverse for physical device ports.',
          'Shared a single MySQL schema with ops so history and impact stay consistent across clients.',
        ],
        result: 'One API surface, two mobile clients, no duplicated business logic.',
      },
    ],
    impact: [
      'Gave residents a self-serve app in place of WhatsApp-and-phone-call support.',
      'Made recycling outcomes visible and quantified — trees, energy, water, GHG.',
      'Delivered a live-tracking architecture that scales with customers instead of the database.',
      'Unified Android and iOS on one Flask API sharing the operations data model.',
    ],
    stack: [
      {
        group: 'Mobile',
        items: [
          'React Native 0.80',
          'React 19',
          'react-native-maps',
          'Geolocation',
          'AsyncStorage',
          'Notifee',
          'Image Picker',
          'react-native-svg',
          'Axios',
        ],
      },
      { group: 'Backend', items: ['Python Flask', 'MySQL connection pool', 'REST JSON APIs', 'Redis'] },
      { group: 'Data', items: ['b2c_customer_master', 'b2c_route_stops', 'b2c_impact', 'device tokens'] },
      { group: 'Integrations', items: ['SMS OTP gateway', 'Google Geocoding', 'Google Maps'] },
    ],
    diagram: {
      title: 'Customer app — Redis-first tracking architecture',
      caption:
        'The read path splits deliberately: identity and history go to MySQL, live location never does. Redis keys written by the fleet service are reused rather than duplicated.',
      layers: [
        {
          title: 'Clients',
          nodes: [
            { label: 'iOS app', sub: 'React Native 0.80', tone: 'alt' },
            { label: 'Android app', sub: 'Shared codebase', tone: 'alt' },
          ],
        },
        {
          title: 'Customer API',
          nodes: [
            { label: 'Flask customer backend', sub: 'Portable · one base URL', tone: 'accent' },
            { label: 'OTP + approval gate', sub: 'PENDING → APPROVED', tone: 'warn' },
            { label: 'Impact engine', sub: 'kg → trees/kWh/L/GHG', tone: 'accent' },
          ],
        },
        {
          title: 'Hot path',
          nodes: [
            { label: 'Redis', sub: 'vehicle_location:{vehicle_no}', tone: 'alt' },
            { label: '45s poll window', sub: 'No MySQL on this path', tone: 'warn' },
          ],
        },
        {
          title: 'Shared operations data',
          nodes: [
            { label: 'b2c_route_stops', sub: 'Driver-completed stops', tone: 'accent' },
            { label: 'b2c_impact', sub: 'Upsert by customer + period' },
            { label: 'b2c_customer_master', sub: 'Hardened primary key' },
          ],
        },
        {
          title: 'External',
          nodes: [
            { label: 'SMS OTP gateway', sub: 'Generate · verify · expire' },
            { label: 'Google Geocoding', sub: 'Signup address → lat/lng' },
            { label: 'Notifee / push', sub: 'Device tokens' },
          ],
        },
      ],
      flow: [
        'Resident signs up; device GPS + reverse geocoding attach real coordinates to the address. Status = PENDING.',
        'Ops approves the customer, which also syncs them into the geographic cluster tables used for routing.',
        'Customer logs in by SMS OTP — generation is refused unless the account is APPROVED.',
        'Drivers complete route stops in the field, recording `waste_kg` against `b2c_route_stops`.',
        'Dashboard aggregates those completed stops, applies conversion factors and upserts `b2c_impact` for the period.',
        'When a vehicle is out for that customer, the app polls Redis every 45s and interpolates the marker between fixes.',
      ],
    },
  },

  /* ================================================================
     3 — Driver app
  ================================================================ */
  {
    slug: 'driver-vehicle-app',
    title: 'Driver Field App',
    subtitle: 'Bilingual, hands-busy mobile execution for field pickup crews',
    company: 'TCI',
    period: '2025 — Present',
    role: 'Mobile Engineer — build, optimisation, release hardening',
    category: 'Field Mobile App',
    kind: 'Mobile App',
    icon: 'Truck',
    accent: ['#a78bfa', '#6d28d9'],
    featured: true,
    cardSummary:
      'React Native 0.82 app that drivers actually use at 6am: English/Hindi UI, text-to-speech stop guidance, photo proof-of-pickup, background GPS streaming, and a release build hardened against the network and crash failures that killed earlier APKs.',
    tags: ['React Native 0.82', 'i18next', 'TTS', 'Background GPS', 'Android release'],
    overview: [
      'This is the app that decides whether the whole platform works. Route optimisation is worthless if the driver cannot complete a stop, and live tracking is worthless if the app stops reporting the moment it goes to the background.',
      'Field constraints drove every decision: the user may prefer Hindi, may be wearing gloves, is often on a weak network, and cannot debug anything. So the flow is linear, the guidance is spoken, the timeouts are short, and a UI error must never take the process down.',
      'Version 2.1.0 shipped as a signed Android release APK for real device deployment, after fixing the class of failures — HTTPS/network-security config, unbounded timeouts, production logging noise — that make a release build behave completely differently from a debug build.',
    ],
    scale: [
      { value: '2', label: 'Languages in the field UI (EN / HI)' },
      { value: '5s / 15s', label: 'API timeout budget (general / photo upload)' },
      { value: 'v2.1.0', label: 'Signed release shipped to field devices' },
      { value: '0', label: 'Full-process crashes from UI errors after ErrorBoundary' },
    ],
    responsibilities: [
      'Built the linear driver flow: splash → login → start pickups → per-stop completion with photos → stats → logout.',
      'Implemented background geolocation streaming so the admin live map reflects real field progress.',
      'Added i18next bilingual support (English / Hindi) and TTS prompts for hands-busy operation.',
      'Wrote an `optimizedFetch` API client with short timeouts, short-TTL GET caching and `__DEV__`-gated logging.',
      'Fixed release-build crashes with an Android network security config wired into the manifest and an app-level ErrorBoundary.',
      'Added image compression for photo proof so uploads survive weak field networks.',
    ],
    features: [
      {
        title: 'Per-stop pickup flow',
        body: 'Today’s assigned stops load in optimised order; each stop is completed with status and a photo, and cannot be silently skipped.',
      },
      {
        title: 'Photo proof-of-service',
        body: 'Image Picker capture with client-side compression, tuned so a 15s upload budget is realistic on a field connection.',
      },
      {
        title: 'Bilingual UI (EN / HI)',
        body: 'i18next resource bundles so the entire field interface switches language without a rebuild.',
      },
      {
        title: 'Text-to-speech guidance',
        body: 'Spoken stop prompts for drivers who cannot read a screen while collecting.',
      },
      {
        title: 'Background GPS',
        body: 'Continuous location streaming into the fleet service, which is what makes admin and customer tracking possible at all.',
      },
      {
        title: 'Release hardening',
        body: 'Network security config, ErrorBoundary, DEV-only logs, aggressive timeouts and GET caching — the difference between “works on my machine” and a stable field APK.',
      },
    ],
    problems: [
      {
        title: 'Release APK crashed where debug builds worked',
        problem:
          'The signed release build crashed on real driver devices due to HTTPS/network-security policy differences, and a single UI exception could take the whole process down mid-route.',
        solution: [
          'Added an Android **network security config** and wired it into the manifest for the production build.',
          'Wrapped the app tree in an **ErrorBoundary** so a render error degrades one screen instead of killing the process.',
          'Gated all logging behind `__DEV__` to stop production log spam from affecting performance.',
        ],
        result: 'A stable signed release APK suitable for real field installation.',
      },
      {
        title: 'The app felt slow on field networks',
        problem:
          'Long default timeouts meant a weak connection froze the UI for tens of seconds — unacceptable when a driver has twenty more stops to make.',
        solution: [
          'Cut API timeouts to **5s general / 15s photo upload** so failure is fast and retryable.',
          'Added short-TTL **GET caching** and an `optimizedFetch` wrapper to stop repeated reads of unchanged data.',
          'Compressed images before upload rather than pushing full-resolution camera output.',
        ],
        result: 'Snappier perceived performance and far less wasted work on repeated reads.',
      },
      {
        title: 'Drivers need Hindi and hands-free guidance',
        problem:
          'Field staff may prefer Hindi, and cannot read long instructions while driving or handling waste. An English-only, text-heavy UI simply would not be used correctly.',
        solution: [
          'Added **i18next** with full English/Hindi resource coverage.',
          'Integrated **TTS** prompts for pickup guidance so the next action is spoken.',
          'Reduced the app to a strictly linear flow with one decision per screen.',
        ],
        result: 'Higher real-world usability and clearer stop-by-stop execution with audio cues.',
      },
    ],
    impact: [
      'Put a bilingual, production-hardened app into daily field use on real driver devices.',
      'Closed the data loop — background GPS from this app powers admin live maps and customer tracking.',
      'Made proof-of-pickup auditable with compressed photo capture per stop.',
    ],
    stack: [
      {
        group: 'Mobile',
        items: [
          'React Native 0.82',
          'React Navigation',
          'Geolocation',
          'Image Picker',
          'AsyncStorage',
          'i18next',
          'react-native-tts',
          'ErrorBoundary',
        ],
      },
      { group: 'Performance', items: ['optimizedFetch client', 'GET cache (short TTL)', 'Image compression', '__DEV__ log gating'] },
      { group: 'Release', items: ['Android network security config', 'Signed release APK', 'Real-device testing'] },
    ],
    diagram: {
      title: 'Driver app — data and reliability paths',
      caption:
        'Two independent paths run at once: the linear task flow the driver sees, and the background GPS stream that everything else in the platform depends on.',
      layers: [
        {
          title: 'Driver-facing flow',
          nodes: [
            { label: 'Login', sub: 'Session in AsyncStorage' },
            { label: 'Today’s stops', sub: 'Optimised order', tone: 'accent' },
            { label: 'Complete stop', sub: 'Status + photo + kg', tone: 'accent' },
            { label: 'TTS + i18n', sub: 'Spoken, EN/HI', tone: 'alt' },
          ],
        },
        {
          title: 'App core',
          nodes: [
            { label: 'optimizedFetch', sub: '5s / 15s timeouts', tone: 'warn' },
            { label: 'GET cache', sub: 'Short TTL' },
            { label: 'ErrorBoundary', sub: 'No process death', tone: 'warn' },
            { label: 'Image compression', sub: 'Weak-network uploads' },
          ],
        },
        {
          title: 'Background service',
          nodes: [
            { label: 'Geolocation watcher', sub: 'Continuous fixes', tone: 'alt' },
            { label: 'GPS push', sub: 'To fleet service', tone: 'alt' },
          ],
        },
        {
          title: 'Backend',
          nodes: [
            { label: 'Flask route-stop APIs', sub: 'Assignment + completion', tone: 'accent' },
            { label: 'Vehicle GPS service', sub: 'Ingest + geofence' },
          ],
        },
        {
          title: 'Downstream consumers',
          nodes: [
            { label: 'Admin live map', sub: 'ETA + idle alerts' },
            { label: 'Customer tracking', sub: 'Redis hot path' },
            { label: 'History & reports', sub: 'Excel + scheduled' },
          ],
        },
      ],
      flow: [
        'Driver logs in; the session persists locally so a restart mid-route does not lose context.',
        'Today’s stops load in solver order, with the next action spoken via TTS in the driver’s language.',
        'Each completion writes status, weight and a compressed photo through a 15s-budget upload.',
        'In parallel, the background watcher streams GPS fixes to the fleet service continuously.',
        'Those fixes drive geofence entry/exit events, admin ETA and the customer’s live map.',
        'Completed stops become pickup history, exports and the customer’s impact numbers.',
      ],
    },
  },

  /* ================================================================
     4 — GPS microservice
  ================================================================ */
  {
    slug: 'fleet-gps-microservice',
    title: 'Fleet GPS & Geofencing Service',
    subtitle: 'Location ingest, geofence events, ETA and idle detection as an isolated service',
    company: 'TCI',
    period: '2025 — Present',
    role: 'Backend Engineer — service design and integrations',
    category: 'Real-Time Microservice',
    kind: 'Microservice',
    icon: 'Radar',
    accent: ['#fbbf24', '#b45309'],
    featured: true,
    cardSummary:
      'A Flask microservice that owns everything real-time: GPS ingest, geofence entry/exit and unauthorised-stop detection, Distance Matrix ETA with caching and fallback, Redis-deduplicated idle alerts, and VAHAN/TCIL vehicle enrichment. Geofencing work improved tracking accuracy by 30%.',
    tags: ['Flask', 'Redis', 'Geofencing', 'Distance Matrix', 'VAHAN / TCIL'],
    overview: [
      'Live location is a fundamentally different workload from CRUD: high write frequency, low value per write, read-heavy from multiple consumers, and completely intolerant of latency. Leaving it inside the main application would have meant one bad polling client degrading approvals and allocation.',
      'So it was split out into its own Flask service, sharing the core MySQL data model but owning its own Redis state. That boundary is what lets both the admin map and the customer app read live position without either one touching the transactional tables.',
      'On top of raw position, the service derives meaning: geofence entry and exit events, unauthorised stops, route deviations, ETA to the next customer, and idle alerts that fire once per idle period rather than once per fix.',
    ],
    scale: [
      { value: '+30%', label: 'Tracking accuracy improvement from geofencing work' },
      { value: '~10s', label: 'Device GPS push cadence absorbed by the service' },
      { value: '1', label: 'Alert per idle period (Redis dedupe keys)' },
      { value: '2', label: 'Consumer surfaces: ops map + customer app' },
    ],
    responsibilities: [
      'Designed the vehicle/GPS service boundary and its Redis state model on a shared MySQL schema.',
      'Built location-ingest endpoints for driver devices and fleet location APIs for consumers.',
      'Implemented geofencing to detect entry/exit events, unauthorised stops and route deviations.',
      'Calculated ETA via Google Distance Matrix with response caching and a geometric fallback.',
      'Implemented Redis-backed idle alerts with dedupe keys to eliminate alert storms.',
      'Integrated TCIL authentication and VAHAN vehicle lookup, normalising registry data into the schema.',
    ],
    features: [
      { title: 'Location ingest', body: 'High-frequency GPS writes from driver devices, kept off the transactional tables.' },
      {
        title: 'Geofence engine',
        body: 'Entry/exit detection around customer and facility polygons, plus unauthorised-stop and route-deviation signals.',
      },
      {
        title: 'ETA with caching and fallback',
        body: 'Google Distance Matrix for road-accurate ETA, cached aggressively, degrading to a geometric estimate when quota or network fails.',
      },
      {
        title: 'Idle alerts, deduplicated',
        body: 'Redis dedupe keys ensure one idle event produces one alert — the difference between a useful signal and ignored noise.',
      },
      {
        title: 'Vehicle registry enrichment',
        body: 'TCIL auth + VAHAN lookup auto-populates RC, insurance, fuel type and status, normalised into MySQL enums and date formats.',
      },
      {
        title: 'Route-stop queries',
        body: 'Consumer-facing endpoints that join live position against the current route so “where is my pickup” has a real answer.',
      },
    ],
    problems: [
      {
        title: 'Real-time writes competing with transactional work',
        problem:
          'GPS pushes every ten seconds per vehicle are a write storm. Running them through the main application would put approvals, allocation and reporting behind location traffic.',
        solution: [
          'Extracted a dedicated **Flask microservice** for vehicle master data, ingest, ETA and alerts.',
          'Kept the shared MySQL data model for identity while moving hot state into **Redis**.',
          'Exposed narrow read APIs so consumers never query location tables directly.',
        ],
        result: 'Location traffic scales and fails independently of the transactional platform.',
      },
      {
        title: 'Raw coordinates are not operational insight',
        problem:
          'A stream of lat/lng pairs tells ops nothing. They need to know when a vehicle arrived, when it left, when it stopped somewhere it should not, and when it is drifting off route.',
        solution: [
          'Implemented **geofencing** with entry/exit detection around customer and facility boundaries.',
          'Added unauthorised-stop and route-deviation detection on top of the geofence state machine.',
          'Combined Maps SDK, Distance Matrix and Geolocation into one coherent tracking model.',
        ],
        result: 'Tracking accuracy improved by 30% and ops moved from watching dots to receiving events.',
      },
      {
        title: 'Alert storms made alerts useless',
        problem:
          'Naive idle detection fires on every fix while a vehicle is stationary. Fifty alerts for one lunch break trains everyone to ignore alerts entirely.',
        solution: [
          'Introduced **Redis dedupe keys** scoped to vehicle and idle period.',
          'Alert state expires with the idle condition, so a genuinely new idle event can alert again.',
        ],
        result: 'One alert per real idle period — signal that ops actually act on.',
      },
      {
        title: 'ETA that breaks when the quota does',
        problem:
          'Depending on a paid external API for every ETA is both expensive and fragile; a quota error should not blank out the whole ops map.',
        solution: [
          'Cached Distance Matrix responses keyed on origin/destination granularity.',
          'Implemented a geometric (Haversine + speed model) fallback path when the API is unavailable.',
        ],
        result: 'ETA stays available and affordable, degrading in precision instead of disappearing.',
      },
    ],
    impact: [
      'Improved vehicle tracking accuracy by 30% through geofencing and the Google Maps integration stack.',
      'Turned a raw GPS stream into ops-grade events: arrivals, departures, unauthorised stops, deviations.',
      'Isolated the highest-frequency workload in the platform so it cannot degrade transactional operations.',
    ],
    stack: [
      { group: 'Service', items: ['Python', 'Flask', 'REST', 'MySQL (shared model)', 'Redis'] },
      { group: 'Geospatial', items: ['Geofencing', 'Google Maps SDK', 'Distance Matrix', 'Geolocation', 'Haversine fallback'] },
      { group: 'Integrations', items: ['TCIL authentication', 'VAHAN vehicle lookup'] },
    ],
    diagram: {
      title: 'Fleet GPS service — ingest to insight',
      caption:
        'Writes land in Redis first and are enriched into events. Consumers read derived state, never the raw write path.',
      layers: [
        {
          title: 'Ingest',
          nodes: [
            { label: 'Driver device GPS', sub: '~10s cadence', tone: 'alt' },
            { label: 'Vehicle master sync', sub: 'Registry data' },
          ],
        },
        {
          title: 'GPS service',
          nodes: [
            { label: 'Location ingest API', sub: 'Flask', tone: 'accent' },
            { label: 'Geofence engine', sub: 'Entry / exit / deviation', tone: 'accent' },
            { label: 'ETA calculator', sub: 'Cache + fallback', tone: 'warn' },
            { label: 'Idle detector', sub: 'Dedupe-keyed' },
          ],
        },
        {
          title: 'State',
          nodes: [
            { label: 'Redis', sub: 'vehicle_location:{no}', tone: 'alt' },
            { label: 'Idle dedupe keys', sub: 'One alert per period', tone: 'warn' },
            { label: 'ETA cache', sub: 'Quota protection' },
          ],
        },
        {
          title: 'Enrichment',
          nodes: [
            { label: 'Google Distance Matrix', sub: 'Road-accurate ETA' },
            { label: 'TCIL / VAHAN', sub: 'RC, insurance, fuel, status' },
          ],
        },
        {
          title: 'Consumers',
          nodes: [
            { label: 'Admin live map', sub: 'Fleet + ETA', tone: 'accent' },
            { label: 'Customer app', sub: '45s Redis poll', tone: 'alt' },
            { label: 'Ops alerts', sub: 'Idle · unauthorised stop', tone: 'warn' },
          ],
        },
      ],
      flow: [
        'Driver devices push GPS fixes roughly every ten seconds into the ingest API.',
        'Each fix updates the Redis `vehicle_location` key — the single hot-path source of truth.',
        'The geofence engine compares position against customer and facility boundaries to emit entry, exit, unauthorised-stop and deviation events.',
        'ETA to the next stop is computed from Distance Matrix, cached, and falls back to a geometric estimate on failure.',
        'The idle detector raises exactly one alert per idle period using Redis dedupe keys.',
        'Admin maps and the customer app read derived state only — the write path is never exposed.',
      ],
    },
  },

  /* ================================================================
     5 — AI MIS platform
  ================================================================ */
  {
    slug: 'ai-mis-document-platform',
    title: 'AI MIS Review Platform',
    subtitle: 'Hierarchy-aware document collaboration with Gemini-powered board analysis',
    company: 'TCI',
    period: '2025 — Present',
    role: 'Full-Stack / AI Engineer — auth, AI pipeline, document layer',
    category: 'Enterprise AI Platform',
    kind: 'AI Platform',
    icon: 'BrainCircuit',
    accent: ['#f472b6', '#9d174d'],
    featured: true,
    cardSummary:
      'The platform TCI leadership uses to review monthly MIS reports across six divisions: Oracle-backed document storage, CM→RM→CEO→MD hierarchy access control, Google-Docs-style anchored comments on PDF/DOCX/XLSX, and Gemini 2.5 Flash summarisation, grounded chat and multi-period board analysis.',
    tags: ['React 19', 'TypeScript', 'Flask', 'Oracle', 'MongoDB', 'Google Gemini'],
    overview: [
      'Monthly MIS reports for **Freight, SCS, Seaways, TCI Concor, TCI Cold Chain and TCI Chemlog** used to live in email threads and shared drives. There was no single place to comment on a specific number, no way to enforce that a junior cannot read an MD-level upload, and no way to prepare a board discussion without reading every PDF by hand.',
      'I built the platform that replaced that: a role-aware review workspace where documents are stored as Oracle BLOBs, visibility follows the real org chain of command, reviewers leave threads anchored to selected text inside the document, and Gemini generates structured board-style analysis across the current and prior periods.',
      'Two problems dominated the engineering. First, **authorization** — in an enterprise, one leaked division report is a compliance incident, so hierarchy rank and function assignment are checked on every document, comment and AI endpoint. Second, **anchoring** — “highlight this sentence” is deceptively hard when the same phrase appears three times and the layout reflows on re-render.',
    ],
    scale: [
      { value: '6', label: 'Business divisions on one workspace' },
      { value: '4', label: 'Hierarchy ranks enforced (CM · RM · CEO · MD)' },
      { value: '~10', label: 'Prior MIS periods cross-referenced per board analysis' },
      { value: '4', label: 'Document formats viewable in-browser (PDF, DOCX, XLSX, PPTX)' },
    ],
    responsibilities: [
      'Built the React 19 + TypeScript + Vite SPA with in-browser viewers for PDF (pdf.js), DOCX (mammoth / docx-preview) and XLSX (SheetJS).',
      'Implemented hierarchy- and function-based authorization with a `has_document_access()` check on every document, comment and AI endpoint.',
      'Designed the anchored-comment model with occurrence index, occurrence key and prefix hash so highlights survive re-render.',
      'Built the Gemini pipeline: structured summarisation, multi-turn grounded chat, and multi-period board analysis with strict output sections.',
      'Designed a pluggable persistence layer (Oracle / Mongo / in-memory) so the same codebase runs in the enterprise and on a laptop with no Oracle access.',
      'Migrated document storage to Oracle BLOB/CLOB with lock-aware migration tooling and a disk fallback path.',
      'Shipped reverse-proxy-aware deployment for corporate intranet hosting under a subpath.',
    ],
    features: [
      {
        title: 'Division MIS library',
        body: 'Upload PDF / DOCX / XLSX / PPTX tagged by division and report month, with searchable listing and live/review/draft status.',
      },
      {
        title: 'Hierarchy + function access control',
        body: 'CM uploads are visible to RM and above, RM to CEO and above, CEO to MD; per-user function assignments scope which divisions you can see at all.',
      },
      {
        title: 'Anchored in-document comments',
        body: 'Select text in a PDF, Word file or spreadsheet range, start a thread, reply, resolve — with viewer tracking and seen-by read receipts.',
      },
      {
        title: 'AI summary',
        body: 'One-click structured summary; text extraction where possible, native PDF bytes to Gemini as `inline_data` when extraction is weak or the file is scanned.',
      },
      {
        title: 'Grounded document chat',
        body: 'Multi-conversation Q&A anchored to the document, with history caps and Gemini thinking disabled on the chat path for latency.',
      },
      {
        title: 'Board-level multi-period analysis',
        body: 'Cross-references the current MIS against prior periods for the same division and emits Executive Summary, Management Action Points, Key Findings, Risk Factors and Performance Trends.',
      },
      {
        title: 'Admin dashboard',
        body: 'Division-grouped overview, activity feed, user invites, function assignment and permission overview for MD-level oversight.',
      },
    ],
    problems: [
      {
        title: 'Comment anchors drifting on re-render',
        problem:
          '“Highlight this sentence” breaks the moment the same phrase appears more than once in a document, or when a PDF/DOCX layout reflows at a different viewport width. Naive text-match anchors silently attach to the wrong line — worse than not anchoring at all.',
        solution: [
          'Designed rich anchor payloads per format: `pdf_text`, `docx_text`, `xlsx_range`.',
          'Stored an **occurrence index** and **occurrence key** so the third instance of a repeated phrase resolves to the third instance.',
          'Added a **prefix hash** of surrounding context so anchors relocate correctly even after layout changes.',
        ],
        result: 'Highlights and comment threads reattach reliably across PDF, DOCX and Excel re-renders.',
      },
      {
        title: 'Multi-division authorization as a compliance risk',
        problem:
          'A junior seeing an MD-level upload, or Freight leadership seeing Chemlog numbers, is not a bug — it is a compliance incident. Front-end filtering alone is indefensible.',
        solution: [
          'Combined **hierarchy rank** (MD > CEO > RM > CM) sourced from Oracle `cm_mail_mast` with per-user **function assignments**.',
          'Enforced `has_document_access()` on every document, comment and AI endpoint — not just on listing views.',
          'Restricted AI tooling (chat, board analysis) to admin/MD-level roles.',
        ],
        result: 'Document visibility provably matches TCI’s real chain of command, enforced server-side.',
      },
      {
        title: 'Enterprise Oracle blocked local development',
        problem:
          'Production requires Oracle for documents, sessions and hierarchy — but developer machines often have no Oracle access at all, which would stall all feature work.',
        solution: [
          'Built a pluggable store layer: **OracleStore / MongoStore / InMemoryStore** behind one interface.',
          '`ORACLE_REQUIRED=false` runs the entire app in memory locally with zero changes to application logic.',
        ],
        result: 'Same codebase, two environments — enterprise Oracle in production, fully offline development on a laptop.',
      },
      {
        title: 'Real MIS files broke legacy Oracle columns',
        problem:
          'Document binaries did not fit legacy VARCHAR2-style columns, and altering schema on a live enterprise database risks DDL locks.',
        solution: [
          'Migrated storage to **BLOB/CLOB** via a dedicated `oracle_migrations.py` with **lock-aware retries**.',
          'Kept a disk upload fallback so a failed BLOB write never loses a user’s document.',
        ],
        result: 'Real-world MIS file sizes store reliably, migrated without taking the live database down.',
      },
      {
        title: 'Scanned PDFs produced empty AI summaries',
        problem:
          'Text-only extraction returns nothing useful for scanned MIS pages, so the AI summary silently degraded to noise on exactly the documents people most wanted summarised.',
        solution: [
          'Built a dual path: extract text when the document yields it, otherwise send the **PDF bytes to Gemini as `inline_data`** for multimodal reading.',
          'Persisted generated summaries in MongoDB with an in-memory fallback so a re-open is instant and free.',
        ],
        result: 'A resilient document → AI pipeline that handles both digital and scanned reports.',
      },
      {
        title: 'AI cost, latency and context limits',
        problem:
          'Long MIS documents plus long chat history blow the context window, slow every response and make the feature expensive per user.',
        solution: [
          'Truncated document excerpts and chat history to bounded windows (recent messages / character caps).',
          'Cached summaries and analyses instead of regenerating on every open.',
          'Disabled Gemini “thinking” on the chat path for faster interactive replies.',
          'Capped historical documents in board analysis at roughly ten prior periods.',
        ],
        result: 'Predictable latency and cost with output quality held constant.',
      },
      {
        title: 'Duplicate uploads from flaky networks',
        problem:
          'A double-click or a retry on an unstable corporate connection created duplicate document records, which then split comment threads and skewed dashboards.',
        solution: [
          'Computed a **SHA-256 fingerprint** on upload and rejected near-identical re-uploads inside a short dedup window.',
        ],
        result: 'Clean document records regardless of network behaviour or user impatience.',
      },
      {
        title: 'Hosting under a corporate reverse proxy',
        problem:
          'The app is served from `/aiml/documentWebApp/`, not a domain root. Every static asset path and API route breaks if the base path is not handled end to end.',
        solution: [
          'Set the Vite `base` path for the front-end build.',
          'Added a Flask `API_BASE_PREFIX` plus `PrefixMiddleware` and reverse-proxy awareness on the API.',
        ],
        result: 'Assets and API routes work correctly behind the corporate IIS/reverse-proxy layer.',
      },
      {
        title: 'Legacy division naming inconsistency',
        problem:
          'Historical data used aliases such as Frt / Rail, which broke both filtering and access-control comparisons.',
        solution: ['Introduced canonical function keys with legacy alias maps applied on both backend and frontend.'],
        result: 'Consistent access control and UI grouping across current and historical data.',
      },
    ],
    impact: [
      'Centralised monthly MIS review for six TCI divisions in one hierarchy-aware workspace.',
      'Replaced email chains with in-document threads anchored to the exact number under discussion.',
      'Made board-style AI briefs available from current plus roughly ten prior MIS periods.',
      'Kept an enterprise Oracle deployment fully developable on machines with no Oracle access.',
    ],
    stack: [
      { group: 'Frontend', items: ['React 19', 'TypeScript', 'Vite', 'React Router', 'Tailwind CSS', 'Axios'] },
      { group: 'Viewers', items: ['pdf.js', 'mammoth', 'docx-preview', 'SheetJS (xlsx)'] },
      { group: 'Backend', items: ['Python', 'Flask', 'Flask-CORS', 'PrefixMiddleware'] },
      { group: 'Data', items: ['Oracle (oracledb, BLOB/CLOB)', 'cm_mail_mast hierarchy', 'MongoDB', 'In-memory store'] },
      { group: 'AI & documents', items: ['Google Gemini 2.5 Flash', 'PyMuPDF', 'python-docx', 'openpyxl', 'python-pptx'] },
    ],
    diagram: {
      title: 'AI MIS platform — access control and AI pipeline',
      caption:
        'Every request passes the same authorization check before it can reach storage or the model. The store layer is swappable, which is what makes local development possible.',
      layers: [
        {
          title: 'Leadership users',
          nodes: [
            { label: 'CM / RM', sub: 'Upload + review', tone: 'neutral' },
            { label: 'CEO', sub: 'Division oversight' },
            { label: 'MD / Admin', sub: 'Full scope + AI tools', tone: 'accent' },
          ],
        },
        {
          title: 'React SPA',
          nodes: [
            { label: 'Document viewers', sub: 'pdf.js · mammoth · SheetJS', tone: 'alt' },
            { label: 'Anchored comments', sub: 'occurrence key + prefix hash', tone: 'accent' },
            { label: 'Admin dashboard', sub: 'Invites · functions · activity' },
          ],
        },
        {
          title: 'Flask API',
          nodes: [
            { label: 'has_document_access()', sub: 'Every endpoint', tone: 'warn' },
            { label: 'Hierarchy rank', sub: 'MD > CEO > RM > CM', tone: 'warn' },
            { label: 'Function assignment', sub: 'Freight, SCS, Seaways…' },
            { label: 'SHA-256 upload dedup', sub: 'Flaky-network safe' },
          ],
        },
        {
          title: 'Pluggable store layer',
          nodes: [
            { label: 'OracleStore', sub: 'BLOB/CLOB + migrations', tone: 'accent' },
            { label: 'MongoStore', sub: 'AI artifacts', tone: 'alt' },
            { label: 'InMemoryStore', sub: 'ORACLE_REQUIRED=false' },
          ],
        },
        {
          title: 'AI pipeline',
          nodes: [
            { label: 'Text extraction', sub: 'PyMuPDF · docx · openpyxl' },
            { label: 'Gemini inline_data', sub: 'Scanned PDF fallback', tone: 'warn' },
            { label: 'Gemini 2.5 Flash', sub: 'Summary · chat · board', tone: 'accent' },
            { label: 'Cached artifacts', sub: 'Cost + latency control', tone: 'alt' },
          ],
        },
      ],
      flow: [
        'A CM or RM uploads a monthly MIS file tagged by division and period; SHA-256 fingerprinting rejects duplicate re-uploads.',
        'The file is written as an Oracle BLOB, with disk fallback if the BLOB write fails.',
        'Any read — document, comment or AI call — first passes `has_document_access()` combining hierarchy rank and function assignment.',
        'Reviewers open the file in-browser and anchor comment threads to selected text using occurrence keys and prefix hashes.',
        'AI summary extracts text where possible, and falls back to sending raw PDF bytes to Gemini as `inline_data` for scanned pages.',
        'Board analysis pulls up to ~10 prior periods for the same division and returns a fixed section structure, cached in MongoDB.',
      ],
    },
  },

  /* ================================================================
     6 — Vendor authorization portal
  ================================================================ */
  {
    slug: 'vendor-authorization-portal',
    title: 'Vendor Authorization Portal',
    subtitle: 'Vendor verification, truck approval and parcel authorization as one auditable flow',
    company: 'TCI',
    period: '2025',
    role: 'Full-Stack Engineer',
    category: 'Enterprise Web Portal',
    kind: 'Web Portal',
    icon: 'ShieldCheck',
    accent: ['#60a5fa', '#1d4ed8'],
    featured: false,
    cardSummary:
      'A Flask + React + PostgreSQL portal that moved vendor verification, truck approval and parcel authorization out of email and into a state machine with real-time status and automated approval tracking — cutting manual process work by 40%.',
    tags: ['Python Flask', 'React.js', 'PostgreSQL', 'REST API'],
    overview: [
      'Vendor onboarding in logistics is a chain of approvals: verify the vendor, approve the truck, authorise the parcel. Run that over email and you get no audit trail, no visibility into where a request is stuck, and a lot of people asking each other for status.',
      'I built the portal that turned that chain into an explicit state machine — each stage has an owner, a status and a timestamp, and the current state is visible to everyone who needs it without anyone having to ask.',
    ],
    scale: [
      { value: '−40%', label: 'Manual process effort in the approval chain' },
      { value: '3', label: 'Approval stages: vendor · truck · parcel' },
      { value: '100%', label: 'Approval actions captured with an audit trail' },
    ],
    responsibilities: [
      'Built the secure React portal for vendor verification, truck approval and parcel authorization.',
      'Developed Flask REST APIs backing the approval state machine with real-time status updates.',
      'Modelled vendors, trucks, parcels and approval history in PostgreSQL with an audit trail.',
      'Implemented automated approval tracking so stalled requests are visible rather than forgotten.',
    ],
    features: [
      { title: 'Vendor verification', body: 'Structured intake and document verification before a vendor can transact.' },
      { title: 'Truck approval', body: 'Vehicle-level approval tied to the verified vendor, so authorisation cannot skip a step.' },
      { title: 'Parcel authorization', body: 'Per-consignment authorisation with the approving identity recorded.' },
      { title: 'Real-time status', body: 'Every stakeholder sees the current stage without emailing anyone for an update.' },
      { title: 'Automated approval tracking', body: 'Pending and stalled requests surface automatically instead of ageing silently.' },
    ],
    problems: [
      {
        title: 'Approvals had no state and no audit trail',
        problem:
          'Vendor, truck and parcel approvals lived across email threads and attachments. Nobody could answer “where is this request” without reconstructing a conversation, and nothing was auditable after the fact.',
        solution: [
          'Modelled the chain as an explicit **state machine** in PostgreSQL — stage, owner, status, timestamp.',
          'Built Flask REST APIs so every transition is an API call that writes history rather than a reply-all.',
          'Exposed real-time status in the React portal for all stakeholders simultaneously.',
        ],
        result: 'Manual process effort dropped by 40% and every approval action became attributable and auditable.',
      },
    ],
    impact: [
      'Reduced manual processes by 40% across vendor verification, truck approval and parcel authorization.',
      'Gave every stakeholder the same real-time view of approval state.',
      'Produced a complete audit trail for a process that previously left none.',
    ],
    stack: [
      { group: 'Frontend', items: ['React.js', 'REST client', 'Role-aware views'] },
      { group: 'Backend', items: ['Python Flask', 'REST API', 'Approval state machine'] },
      { group: 'Data', items: ['PostgreSQL', 'Audit history tables'] },
    ],
    diagram: {
      title: 'Vendor authorization flow',
      caption: 'A linear approval chain with explicit state — every transition is recorded, every stall is visible.',
      layers: [
        {
          title: 'Actors',
          nodes: [
            { label: 'Vendor', sub: 'Submits documents' },
            { label: 'Verification desk', sub: 'Validates vendor', tone: 'accent' },
            { label: 'Ops approver', sub: 'Truck + parcel', tone: 'accent' },
          ],
        },
        {
          title: 'Portal',
          nodes: [
            { label: 'React portal', sub: 'Stage-aware views', tone: 'alt' },
            { label: 'Real-time status', sub: 'Shared truth' },
          ],
        },
        {
          title: 'API',
          nodes: [
            { label: 'Flask REST', sub: 'Transition endpoints', tone: 'accent' },
            { label: 'Approval state machine', sub: 'Vendor → Truck → Parcel', tone: 'warn' },
          ],
        },
        {
          title: 'Data',
          nodes: [
            { label: 'PostgreSQL', sub: 'Vendors · trucks · parcels', tone: 'accent' },
            { label: 'Audit history', sub: 'Who approved what, when', tone: 'warn' },
          ],
        },
      ],
      flow: [
        'Vendor submits verification documents through the portal.',
        'Verification desk validates and transitions the vendor to approved.',
        'Truck approval is only available once the parent vendor is verified.',
        'Parcel authorization records the approving identity per consignment.',
        'Every transition writes audit history; pending stages surface automatically.',
      ],
    },
  },

  /* ================================================================
     7 — Freight MIS analyzer
  ================================================================ */
  {
    slug: 'freight-mis-analyzer',
    title: 'Freight MIS Analyzer',
    subtitle: 'Deterministic KPI extraction from branch MIS PDFs — no LLM in the loop',
    company: 'TCI',
    period: '2025 — Present',
    role: 'Backend / Data Engineer',
    category: 'Data Pipeline',
    kind: 'Data Tool',
    icon: 'FileSearch',
    accent: ['#2dd4bf', '#0f766e'],
    featured: false,
    cardSummary:
      'A pdfplumber pipeline that parses Freight branch MIS PDFs into structured KPIs — scorecards, booking, outstanding, expenses, revenue leakage — and emits branded HTML analytical reports with batch comparison. The deterministic counterpart to the platform’s LLM analysis.',
    tags: ['Python', 'pdfplumber', 'HTML reporting', 'Batch comparison'],
    overview: [
      'Language models are the wrong tool for a number that has to be exactly right. When a branch review turns on outstanding balance or revenue leakage, “probably correct” is not a category anyone accepts.',
      'So alongside the Gemini features in the MIS platform, I built a deterministic companion: a pdfplumber-based parser that extracts the actual KPI tables from Freight MIS PDFs and renders branded HTML analytical reports, with batch comparison across periods.',
      'The result is a useful division of labour — the LLM handles narrative synthesis and cross-period reasoning, while this pipeline owns the figures that must reconcile exactly.',
    ],
    scale: [
      { value: '6+', label: 'KPI families extracted per report' },
      { value: '0', label: 'LLM calls on the numeric path' },
      { value: 'Batch', label: 'Multi-period comparison in one run' },
    ],
    responsibilities: [
      'Built the pdfplumber extraction pipeline for Freight MIS PDF table structures.',
      'Implemented extractors for the Nine Points scorecard, booking, outstanding, expenses and revenue leakage.',
      'Normalised heterogeneous branch report layouts into one canonical schema.',
      'Generated branded HTML analytical reports plus batch comparison across periods.',
    ],
    features: [
      { title: 'Table-aware extraction', body: 'pdfplumber parsing tuned to real MIS table geometry rather than naive text scraping.' },
      { title: 'KPI extractors', body: 'Scorecard, booking, outstanding, expenses and revenue-leakage families, each independently testable.' },
      { title: 'Branded HTML reports', body: 'Analytical output formatted for management review, not raw CSV dumps.' },
      { title: 'Batch comparison', body: 'Run across periods to surface movement instead of a single-month snapshot.' },
    ],
    problems: [
      {
        title: 'LLM output is not acceptable for exact figures',
        problem:
          'Board and branch reviews turn on precise numbers. An LLM summary is excellent for narrative but cannot be the source of an outstanding balance or a leakage figure.',
        solution: [
          'Built a **deterministic pdfplumber pipeline** for the numeric path, entirely separate from the AI features.',
          'Wrote per-KPI extractors against real report geometry, normalised into one schema.',
          'Emitted branded HTML analytical reports with batch comparison for period-over-period movement.',
        ],
        result:
          'A clean split of responsibilities: deterministic extraction owns the figures, Gemini owns the narrative and cross-period reasoning.',
      },
    ],
    impact: [
      'Gave Freight reviews reproducible KPI reports that reconcile exactly against source PDFs.',
      'Complemented the platform’s LLM analysis with a numeric path that carries no model risk.',
    ],
    stack: [
      { group: 'Pipeline', items: ['Python', 'pdfplumber', 'Canonical KPI schema'] },
      { group: 'Output', items: ['Branded HTML reports', 'Batch period comparison'] },
    ],
    diagram: {
      title: 'MIS analyzer pipeline',
      caption: 'A straight, testable pipeline: geometry-aware parsing, per-KPI extractors, canonical schema, rendered report.',
      layers: [
        {
          title: 'Input',
          nodes: [
            { label: 'Branch MIS PDFs', sub: 'Heterogeneous layouts', tone: 'neutral' },
            { label: 'Period batch', sub: 'Multiple months' },
          ],
        },
        {
          title: 'Parsing',
          nodes: [
            { label: 'pdfplumber', sub: 'Table geometry', tone: 'accent' },
            { label: 'Layout normalisers', sub: 'Branch variants', tone: 'warn' },
          ],
        },
        {
          title: 'Extractors',
          nodes: [
            { label: 'Nine Points scorecard', tone: 'accent' },
            { label: 'Booking & revenue' },
            { label: 'Outstanding' },
            { label: 'Expenses & leakage', tone: 'warn' },
          ],
        },
        {
          title: 'Output',
          nodes: [
            { label: 'Canonical KPI schema', sub: 'One shape', tone: 'alt' },
            { label: 'Branded HTML report', sub: 'Management-ready', tone: 'accent' },
            { label: 'Batch comparison', sub: 'Period movement' },
          ],
        },
      ],
      flow: [
        'Branch MIS PDFs are ingested individually or as a period batch.',
        'pdfplumber extracts table structures; normalisers reconcile branch-specific layout variants.',
        'Independent extractors pull each KPI family into a canonical schema.',
        'Branded HTML analytical reports render from that schema.',
        'Batch mode compares periods to surface movement rather than a snapshot.',
      ],
    },
  },
]

export const getProject = (slug?: string) => projects.find((p) => p.slug === slug)

export const getAdjacentProjects = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug)
  if (i === -1) return { prev: undefined, next: undefined }
  return {
    prev: i > 0 ? projects[i - 1] : projects[projects.length - 1],
    next: i < projects.length - 1 ? projects[i + 1] : projects[0],
  }
}
