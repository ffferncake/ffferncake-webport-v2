// Single source of truth for portfolio content.
// Edit text here — the sections read from these arrays.

export const profile = {
  name: "Fern Nichanun",
  role: "Front-end developer for maps and satellite data",
  email: "fernnichanun@gmail.com",
  cv: "https://docs.google.com/presentation/d/1z7HzCXi2YN3cB4-aMu2r1YaA_lvp-Hnor0B5jhDNz0A/edit?usp=sharing",
  intro:
    "I build web and mobile interfaces where the data has coordinates — satellite missions, vessel tracking, weather layers, routing and field surveys. I trained as a survey and GIS engineer in Bangkok and Seoul, so I care about what the map means as much as how it looks.",
};

export const education = [
  { period: "2005.05 – 2017.02", logo: "/images/education/kus.gif", title: "Kasetsart University Laboratory School", detail: "Science and mathematics programme" },
  { period: "2017.07 – 2021.04", logo: "/images/education/ku-modified.png", title: "Kasetsart University", detail: "Survey Engineering and Geographic Information. GPA 3.37 / 4.0, second-class honours" },
  { period: "2022.03 – 2024.02", logo: "/images/education/yonsei-university-emblem.png", title: "Yonsei University", detail: "Civil and Environmental Engineering (Survey and Geographic Information). GPA 4.00 / 4.30, Spatial Computing for Sustainable Infrastructure Lab" },
];

export const experience = [
  { period: "2020.04 – 2020.06", logo: "/images/education/gis-logo.png", title: "CDG Group Thailand, GIS Co., Ltd.", detail: "Survey and mapping engineer intern, aero department" },
  { period: "2020.12 – 2022.02", logo: "/images/education/logo-jica.png", title: "Japan International Cooperation Agency (JICA)", detail: "Research assistant, building web map applications" },
  { period: "2021.06 – 2022.01", logo: "/images/education/maholan.png", title: "Maholan Co., Ltd.", detail: "Data engineer and developer: ETL, web scraping, web maps, dashboards and React Native apps" },
  { period: "2022.02 – 2024.01", logo: "/images/education/maholan.png", title: "Maholan Co., Ltd.", detail: "Freelance front-end developer for web map and dashboard applications" },
  { period: "2024.06 – 2025.09", logo: "/images/education/mapsea.png", title: "mapsea Corporation (주식회사 맵시)", detail: "Front-end developer, Seoul. Real-time global vessel monitoring and weather layer development" },
  { period: "2025.09 – now", logo: "/images/telepix-doubleline.jpg", title: "TelePIX Co., Ltd. (텔레픽스)", detail: "Front-end developer, Seoul. Building the satellite Mission Planning System and Mission Control System (MPS / MCS)", current: true },
];

export const skillGroups = [
  { label: "Front-end", items: ["React", "Next.js", "React Native", "JavaScript", "HTML / CSS"] },
  { label: "Maps & GIS", items: ["QGIS", "ArcGIS Pro / ArcMap", "GeoServer", "MapServer"] },
  { label: "Data", items: ["Node.js", "PostgreSQL / PostGIS", "MySQL", "Hive", "Python", "Apache Airflow / ETL"] },
];

export const languages = [
  { name: "Thai", level: "Native" },
  { name: "Korean", level: "Advanced, TOPIK level 5" },
  { name: "English", level: "Professional, TOEIC 850 and IELTS 6.5" },
];

// Language test results, newest first. `value / max` drives the bar.
export const testScores = [
  { test: "TOPIK", note: "한국어능력시험 · Korean", value: 202, max: 300, display: "202 / 300", detail: "Level 5 of 6", date: "May 2025" },
  { test: "TOEIC Speaking", note: "English", value: 170, max: 200, display: "170 / 200", detail: "Advanced Low", date: "Apr 2024" },
  { test: "IELTS", note: "English", value: 6.5, max: 9, display: "6.5 / 9.0", detail: "Overall band", date: "Oct 2021" },
  { test: "TOEIC", note: "English", value: 850, max: 990, display: "850 / 990", detail: "Listening and reading", date: "Nov 2020" },
];

// `proofs` are photos of certificates shown when the certificate icon is clicked.
const cert = (file, caption) => ({ src: `/images/certificates/${file}`, caption });

export const honors = [
  { text: "3rd place and GISTDA Award, Galileo Hackathon (2021)", proofs: [cert("galileo-hackathon-3rd-place-2021.jpg", "Certificate: 3rd place (Team Galiwander), Galileo Hackathon in Thailand by GISTDA and GNSS.asia, 12–14 November 2021")] },
  { text: "Participant, Galileo and Smart RTK Hackathon (2019)", proofs: [cert("galileo-smart-rtk-participation.jpg", "Certificate of participation, Galileo & Smart RTK Hackathon, 26–27 August 2019"), cert("galileo-smart-rtk-pitching-2019.jpg", "Pitching our project at the Galileo & Smart RTK Hackathon")] },
  { text: "Outstanding Student Medal, Kasetsart University (2020)" },
  { text: "Second-class honours, graduating with the highest GPA in Survey Engineering and Geographic Information, Kasetsart University (2020)", proofs: [cert("highest-gpa-2020.jpg", "Certificate: highest GPA in Survey Engineering and Geographic Information, 2020")] },
  { text: "Outstanding International Student Scholarship III (four semesters) and Southeast Asia Special Living Scholarship, Yonsei University", proofs: [cert("yonsei-scholarship-2024.jpg", "Yonsei University scholarship certificate, 2022–2023 (personal details hidden)")] },
  { text: "Outstanding Scholarship, Kasetsart University" },
];

export const projectFilters = ["All", "Web", "Mobile", "Design"];

export const projects = [
  { title: "Disaster & weather monitor", category: "Web", stack: "Web GIS, real-time layers", image: "/images/portfolio/web-monitoring.png", text: "Live temperature, pressure and wind layers for watching hazards as they develop." },
  { title: "Obstacle-avoidance routing", category: "Web", stack: "Spatial routing", image: "/images/portfolio/web-direction-1.png", text: "Route planning that steers around obstacles and explains the direction it picks." },
  { title: "Fire hotspot explorer", category: "Web", stack: "Satellite data", image: "/images/portfolio/hotspot-check-1.png", text: "Filter and inspect satellite-detected fire hotspots by area and date.", github: "https://github.com/ffferncake/fire-hotspot-check" },
  { title: "Forest boundary check", category: "Mobile", stack: "Mobile GIS", image: "/images/portfolio/forest-mobile.png", text: "A field app that checks whether a location overlaps protected forest land." },
  { title: "glTF model viewer", category: "Web", stack: "Three.js", image: "/images/portfolio/gl-tfmodel-viewer.png", text: "Open and inspect glTF 3D models right in the browser.", github: "https://github.com/ffferncake/gltf-visualization-app", link: "https://gltf-visualization-fern.netlify.app" },
  { title: "Kasetsart University map", category: "Web", stack: "Campus GIS", image: "/images/portfolio/ku-webmap-1.png", text: "Searchable campus map with building information." },
  { title: "Weather app", category: "Web", stack: "Weather API", image: "/images/portfolio/weather-app.png", text: "Daily and weekly forecasts for any city.", github: "https://github.com/ffferncake/weather-app", link: "https://weather-fern.netlify.app" },
  { title: "Working status monitor", category: "Mobile", stack: "React Native", image: "/images/portfolio/mwa-mobile.png", text: "Real-time working status for teams out in the field." },
  { title: "Beer 3D mock-up", category: "Web", stack: "Three.js", image: "/images/portfolio/beer3-d.png", text: "An interactive 3D product mock-up.", github: "https://github.com/ffferncake/3D-Beer", link: "https://3d-beer-fern.netlify.app" },
  { title: "Direction app design", category: "Design", stack: "UI design", image: "/images/portfolio/web-direction-design.png", text: "Interface design for the routing application." },
  { title: "Monitoring dashboard design", category: "Design", stack: "UI design", image: "/images/portfolio/web-monitoring-design-1.png", text: "Environmental monitoring dashboard concept." },
  { title: "Monitoring dashboard, variant", category: "Design", stack: "UI design", image: "/images/portfolio/web-monitoring-design-2.png", text: "An alternative layout and visual system for the same dashboard." },
  { title: "Web service (API) portal design", category: "Design", stack: "UI design", image: "/images/portfolio/api-service-design.png", text: "A portal for finding and trying spatial web services." },
  { title: "Portfolio, first edition", category: "Web", stack: "React", image: "/images/portfolio/web-port-v1.png", text: "The first version of this site.", github: "https://github.com/ffferncake/ffferncake-webport", link: "https://ferncake.netlify.app/" },
  { title: "Baram travel agency", category: "Design", stack: "Figma", image: "/images/portfolio/baram-design.png", text: "Website design for a travel agency.", link: "https://www.figma.com/file/nM9qKrxwrmxnX1GCUUxPp8/travel-app-design" },
  { title: "Ah-Chim coffee shop", category: "Design", stack: "Figma", image: "/images/portfolio/ah-chim-coffee-shop.png", text: "Mobile ordering app for a coffee shop.", link: "https://www.figma.com/proto/mG1JDAtrenAyoRgBBP4bIO/" },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/ffferncake", icon: "/images/sns-icon/github-negative.png" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nichanun-trakulphudphong/", icon: "/images/sns-icon/linked-in-negative.png" },
  { label: "Instagram", href: "https://www.instagram.com/ferncake/", icon: "/images/sns-icon/instagram-negative.png" },
  { label: "Medium", href: "https://medium.com/@fernnichanun", icon: "/images/sns-icon/medium-negative.png" },
  { label: "KakaoTalk QR code", href: "/images/sns-icon/kakao-qr.jpg", icon: "/images/sns-icon/kakao.png" },
  { label: "LINE", href: "https://line.me/ti/p/JTehJXJst6", icon: "/images/sns-icon/line-white.png" },
];

// ---------- Journey (scroll story) ----------
// Each stop is one screen of the horizontal journey from Bangkok to Seoul.
// `items` pull from education / experience above; `fact` is the clickable object's note.
const byTitle = (list, title, period) => list.find((i) => i.title === title && (!period || i.period === period));

export const journeyStops = [
  {
    id: "hello",
    place: "Bangkok",
    coords: [13.7563, 100.5018],
    title: "Hi, I'm Fern.",
    text: "Front-end developer for maps and satellite data. Scroll to ride along from Bangkok to Seoul — click the glowing things on the way.",
    vehicle: "tuktuk",
    fact: { label: "Bangkok", text: "Where it started: school, university and my first map apps." },
  },
  {
    id: "school",
    place: "Bangkok and Seoul",
    coords: [13.847, 100.5696],
    title: "School and university",
    items: [byTitle(education, "Kasetsart University Laboratory School"), byTitle(education, "Kasetsart University"), byTitle(education, "Yonsei University")],
    vehicle: "tuktuk",
    fact: { label: "Galileo Hackathon", text: "3rd place and the GISTDA Award at the Galileo Hackathon, plus the Highest GPA award in my department (2020)." },
  },
  {
    id: "first-jobs",
    place: "Bangkok",
    coords: [13.7367, 100.5232],
    title: "Survey, data and first map apps",
    items: [byTitle(experience, "CDG Group Thailand, GIS Co., Ltd."), byTitle(experience, "Japan International Cooperation Agency (JICA)"), byTitle(experience, "Maholan Co., Ltd.", "2021.06 – 2022.01"), byTitle(experience, "Maholan Co., Ltd.", "2022.02 – 2024.01")],
    vehicle: "tuktuk",
    fact: { label: "Survey kit", text: "Survey engineering came first: GNSS, total stations and aerial mapping, before I moved into code." },
  },
  {
    id: "flight",
    place: "Over the East China Sea",
    coords: [27.5, 121.6],
    title: "Off to Korea",
    text: "In 2022 I moved to Seoul for grad school at Yonsei University, and stayed on to build maps here.",
    vehicle: "plane",
    fact: { label: "Korean", text: "TOPIK level 5 (202 / 300). I also speak Thai and English." },
  },
  {
    id: "harbour",
    place: "Seoul",
    coords: [37.5172, 126.9407],
    title: "Tracking ships worldwide",
    items: [byTitle(experience, "mapsea Corporation (주식회사 맵시)")],
    vehicle: "boat",
    fact: { label: "Vessel tracking", text: "Real-time positions of ships around the globe, with weather layers on top." },
  },
  {
    id: "orbit",
    place: "Seoul, and a little higher",
    coords: [37.5665, 126.978],
    title: "Now: satellites",
    items: [byTitle(experience, "TelePIX Co., Ltd. (텔레픽스)")],
    vehicle: "rocket",
    fact: { label: "Mission planning", text: "I build the front-end for TelePIX's satellite Mission Planning and Mission Control systems." },
  },
];

// ---------- Writing (Medium) ----------
export const mediumProfile = "https://medium.com/@fernnichanun";
export const linkedinPost = { href: "https://www.linkedin.com/feed/update/urn:li:activity:7501516367746015232/", date: "September 2026" };

export const articles = [
  { title: "TelePIX at Satellite Application Conference 2026, Daejeon", date: "2026-09-04", tag: "Talk", source: "LinkedIn", text: "On 2 September I presented TelePIX's Mission Planning System (MPS) at our company seminar, from mission planning to the mission automation we built and now use in real operations.", href: "https://www.linkedin.com/feed/update/urn:li:activity:7501516367746015232/" },
  { title: "Spatial SQL: spatial relationship & functions", date: "2025-08-08", tag: "PostGIS", text: "PostGIS functions for merging, comparing, measuring and buffering geometries, all inside SQL.", href: "https://medium.com/@fernnichanun/spatial-sql-spatial-relationship-functions-f7a6cbba7dc3" },
  { title: "Understanding the 3 formats of latitude and longitude", date: "2025-05-15", tag: "Coordinates", text: "Decimal degrees, degrees with decimal minutes and DMS, plus small React helpers to convert between them.", href: "https://medium.com/@fernnichanun/%EF%B8%8F-understanding-the-3-formats-of-latitude-and-longitude-5ac6e95410d9" },
  { title: "Making the world flat: understanding map projections", date: "2025-05-14", tag: "Cartography", text: "Map projections grouped by surface and by what they preserve, with a note on projections in Mapbox.", href: "https://medium.com/@fernnichanun/%EF%B8%8F-making-the-world-flat-understanding-map-projections-366304dc1afa" },
  { title: "Data retrieval processing with spatial SQL (via QGIS)", date: "2025-04-03", tag: "QGIS", text: "Querying Thai fire hotspot data to find the peak day and province, and telling forest fires from crop burning.", href: "https://medium.com/@fernnichanun/data-retrieval-processing-with-spatial-sql-via-qgis-2db0af4fd77e" },
  { title: "How to display GeoJSON from an API / MapServer on Mapbox", date: "2024-02-09", tag: "Mapbox", text: "Loading a GeoJSON layer from a MapServer endpoint onto a Mapbox map in React, with a custom icon.", href: "https://medium.com/@fernnichanun/how-to-display-geojson-from-api-mapserver-on-mapbox-9713ddbc1164" },
  { title: "Spatial data integration into PostgreSQL & PostGIS with QGIS", date: "2023-11-12", tag: "PostGIS", text: "Connecting QGIS to PostgreSQL and importing a spatial file, such as Thailand's provinces, into PostGIS.", href: "https://medium.com/@fernnichanun/spatial-data-integration-into-postgresql-postgis-with-qgis-3b36f4b9c8d8" },
];

// ---------- Courses & certificates ----------
export const courses = [
  { title: "Astrophysics: Exploring Exoplanets (ANU-ASTRO2x)", issuer: "ANUx, Australian National University, on edX", date: "May 2020", kind: "Verified certificate", href: "https://courses.edx.org/certificates/10327f1b55114b1ca9e5f3a1adfa39bc" },
];

// ---------- Publications ----------
export const publications = [
  { title: "Exploring the relationship between academic performance and movement behaviors during the first two semesters of first-year college students", venue: "Yonsei University Library", href: "https://library.yonsei.ac.kr/search/detail/CATTOT000002184112" },
  { title: "Parallelizing Random Forests for fire hotspot detection and prediction (병렬화 랜덤포레스트를 이용한 산불 핫스팟 탐지와 예측)", venue: "Korean Society of Surveying, Geodesy, Photogrammetry, and Cartography (2023 한국측량학회 정기학술발표회)", year: "2023" },
  { title: "[AHW21-07] Climate change effect the relationship between land-use and poverty in major cities of Thailand", venue: "Japan Geoscience Union Meeting 2021", year: "2021" },
];
