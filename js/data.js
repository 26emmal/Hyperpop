// EDIT HERE: site name, nav labels, and the text on each screen.
// Everything marked PLACEHOLDER is sample text, not final copy.
const SITE_NAME = "Hyperpop";

// route = URL hash, label = nav text, theme = "dark"/"light",
// navVariant = "center" (most screens) or "right" (playlist), cd = show CD shape.
// The pink note button in the nav is Home, so Home has no entry in the pill.
const SCREENS = [
  { route: "/",         label: "Home",     title: "Home",             theme: "dark",  navVariant: "center", cd: false,
    lead: "so what is", heading: "Hyperpop?",
    text: "PLACEHOLDER: intro paragraph about hyperpop goes here." },
  { route: "/map",      label: "Map",      title: "World map",        theme: "dark",  navVariant: "center", cd: false,
    heading: "Hyperpop gone global",
    text: "PLACEHOLDER: Stage 3 adds the interactive world map and artists by country." },
  { route: "/artists",  label: "Artists",  title: "Top artists",      theme: "dark",  navVariant: "center", cd: true,
    heading: "Top artists",
    text: "PLACEHOLDER: Stage 4 adds the artist profile experience." },
  { route: "/playlist", label: "Playlist", title: "Build a playlist", theme: "dark",  navVariant: "right",  cd: false,
    heading: "Build a playlist",
    text: "PLACEHOLDER: Stage 5 adds track selection, reordering, removal and playback." },
  { route: "/about",    label: "About",    title: "About this website", theme: "dark", navVariant: "center", cd: false,
    heading: "About this website",
    text: "PLACEHOLDER: describe the project, credits and sources here." },
];

// HOME PLAYER TRACKS. Replace the paths with your own files in assets/.
// If a file is missing, the player says so instead of pretending to play.
const PLAYER_TRACKS = [
  { title: "Placeholder song 1", artist: "Placeholder artist", bpm: 300,
    cover: "assets/images/placeholder-cover-1.jpg", audio: "assets/audio/placeholder-track-1.mp3" },
  { title: "Placeholder song 2", artist: "Placeholder artist", bpm: 160,
    cover: "assets/images/placeholder-cover-2.jpg", audio: "assets/audio/placeholder-track-2.mp3" },
];

// HOME TIMELINE. Add, remove or reorder entries freely; sides alternate automatically.
// label = text on the pill, text = revealed when opened.
const TIMELINE = [
  { label: "Pre-2013 (Early Seeds)",
    // Copied from your design reference. Please check it before publishing.
    text: "Internet nightcore edits (sped-up, pitch-shifted tracks), late-1990s/2000s Europop and bubblegum pop, crunkcore, and maximalist UK electronic/club sound design set up pitch-shifted vocals and synthetic excess." },
  { label: "Placeholder period 2", text: "PLACEHOLDER: describe this period of hyperpop history here." },
  { label: "Placeholder period 3", text: "PLACEHOLDER: describe this period of hyperpop history here." },
  { label: "Placeholder period 4", text: "PLACEHOLDER: describe this period of hyperpop history here." },
  { label: "Placeholder period 5", text: "PLACEHOLDER: describe this period of hyperpop history here." },
  { label: "Placeholder period 6", text: "PLACEHOLDER: describe this period of hyperpop history here." },
  { label: "Placeholder period 7", text: "PLACEHOLDER: describe this period of hyperpop history here." },
];

// MAP SAMPLE DATA. Everything below is PLACEHOLDER content: replace it with real artists.
// id   = ISO numeric country code (matches the shapes in js/world-data.js; look yours up on Wikipedia "ISO 3166-1 numeric")
// lat/lng = where the music-note pin sits. name = heading shown in the CD panel.
// A country with ONE artist hides the previous/next controls. A country needs at least one entry to get a pin.
// portrait/cover = image paths in assets/images/ (a gray box shows if the file is missing).
const MAP_COUNTRIES = [
  { id: "840", name: "United States", lat: 40, lng: -105, artists: [
    { name: "Placeholder Artist A", city: "Placeholder City", intro: "PLACEHOLDER: one or two sentences introducing this artist.",
      portrait: "assets/images/artist-us-1.jpg", track: { title: "Placeholder track", info: "PLACEHOLDER: album, year or other track info.", cover: "assets/images/track-us-1.jpg" } },
    { name: "Placeholder Artist B", city: "Placeholder City", intro: "PLACEHOLDER: one or two sentences introducing this artist.",
      portrait: "assets/images/artist-us-2.jpg", track: { title: "Placeholder track", info: "PLACEHOLDER: album, year or other track info.", cover: "assets/images/track-us-2.jpg" } },
    { name: "Placeholder Artist C", city: "Placeholder City", intro: "PLACEHOLDER: one or two sentences introducing this artist.",
      portrait: "assets/images/artist-us-3.jpg", track: { title: "Placeholder track", info: "PLACEHOLDER: album, year or other track info.", cover: "assets/images/track-us-3.jpg" } },
  ] },
  { id: "643", name: "Russia", lat: 60, lng: 90, artists: [
    { name: "Placeholder Artist D", city: "Placeholder City", intro: "PLACEHOLDER: one or two sentences introducing this artist.",
      portrait: "assets/images/artist-ru-1.jpg", track: { title: "Placeholder track", info: "PLACEHOLDER: album, year or other track info.", cover: "assets/images/track-ru-1.jpg" } },
    { name: "Placeholder Artist E", city: "Placeholder City", intro: "PLACEHOLDER: one or two sentences introducing this artist.",
      portrait: "assets/images/artist-ru-2.jpg", track: { title: "Placeholder track", info: "PLACEHOLDER: album, year or other track info.", cover: "assets/images/track-ru-2.jpg" } },
  ] },
  { id: "818", name: "Egypt", lat: 26, lng: 30, artists: [
    { name: "Placeholder Artist F", city: "Placeholder City", intro: "PLACEHOLDER: one or two sentences introducing this artist.",
      portrait: "assets/images/artist-eg-1.jpg", track: { title: "Placeholder track", info: "PLACEHOLDER: album, year or other track info.", cover: "assets/images/track-eg-1.jpg" } },
    { name: "Placeholder Artist G", city: "Placeholder City", intro: "PLACEHOLDER: one or two sentences introducing this artist.",
      portrait: "assets/images/artist-eg-2.jpg", track: { title: "Placeholder track", info: "PLACEHOLDER: album, year or other track info.", cover: "assets/images/track-eg-2.jpg" } },
  ] },
  { id: "076", name: "Brazil", lat: -12, lng: -52, artists: [   // only one artist: no previous/next controls
    { name: "Placeholder Artist H", city: "Placeholder City", intro: "PLACEHOLDER: one or two sentences introducing this artist.",
      portrait: "assets/images/artist-br-1.jpg", track: { title: "Placeholder track", info: "PLACEHOLDER: album, year or other track info.", cover: "assets/images/track-br-1.jpg" } },
  ] },
];