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
  { route: "/map",      label: "Map",      title: "World map",        theme: "light", navVariant: "center", cd: false,
    heading: "Gone global",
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