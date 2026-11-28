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

// HOME TIMELINE. Each entry is one dropdown on the home screen. Add, remove or reorder entries freely;
// left/right sides alternate automatically. Everything marked PLACEHOLDER is sample text to replace.
//   label   = text on the pill
//   text    = the description shown when the dropdown opens
//   artists = highlighted artist names, shown as small pills under the description
//   songs   = TWO highlighted songs, shown as two square images side by side under the artist pills:
//               title  = first centered line under the square
//               artist = second centered line under the square
//               cover  = the square image. Put your file in assets/images/ and change the path.
//                        (A gray placeholder square shows until the file exists.)
const TIMELINE = [
  { label: "Pre-2013 (Early Seeds)",
    // The text below was copied from your design reference. Please check it before publishing.
    text: "Internet nightcore edits (sped-up, pitch-shifted tracks), late-1990s/2000s Europop and bubblegum pop, crunkcore, and maximalist UK electronic/club sound design set up pitch-shifted vocals and synthetic excess.",
    artists: ["PLACEHOLDER artist name 1", "PLACEHOLDER artist name 2", "PLACEHOLDER artist name 3"],   // <-- FILL IN: highlighted artists for this period
    songs: [   // <-- FILL IN: exactly two highlighted songs for this period
      { title: "PLACEHOLDER song title", artist: "PLACEHOLDER artist name", cover: "assets/images/timeline-1-song-1.jpg" },
      { title: "PLACEHOLDER song title", artist: "PLACEHOLDER artist name", cover: "assets/images/timeline-1-song-2.jpg" },
    ] },
  { label: "Placeholder period 2",
    text: "PLACEHOLDER: describe this period of hyperpop history here.",
    artists: ["PLACEHOLDER artist name 1", "PLACEHOLDER artist name 2", "PLACEHOLDER artist name 3"],   // <-- FILL IN: highlighted artists for this period
    songs: [   // <-- FILL IN: exactly two highlighted songs for this period
      { title: "PLACEHOLDER song title", artist: "PLACEHOLDER artist name", cover: "assets/images/timeline-2-song-1.jpg" },
      { title: "PLACEHOLDER song title", artist: "PLACEHOLDER artist name", cover: "assets/images/timeline-2-song-2.jpg" },
    ] },
  { label: "Placeholder period 3",
    text: "PLACEHOLDER: describe this period of hyperpop history here.",
    artists: ["PLACEHOLDER artist name 1", "PLACEHOLDER artist name 2", "PLACEHOLDER artist name 3"],   // <-- FILL IN: highlighted artists for this period
    songs: [   // <-- FILL IN: exactly two highlighted songs for this period
      { title: "PLACEHOLDER song title", artist: "PLACEHOLDER artist name", cover: "assets/images/timeline-3-song-1.jpg" },
      { title: "PLACEHOLDER song title", artist: "PLACEHOLDER artist name", cover: "assets/images/timeline-3-song-2.jpg" },
    ] },
  { label: "Placeholder period 4",
    text: "PLACEHOLDER: describe this period of hyperpop history here.",
    artists: ["PLACEHOLDER artist name 1", "PLACEHOLDER artist name 2", "PLACEHOLDER artist name 3"],   // <-- FILL IN: highlighted artists for this period
    songs: [   // <-- FILL IN: exactly two highlighted songs for this period
      { title: "PLACEHOLDER song title", artist: "PLACEHOLDER artist name", cover: "assets/images/timeline-4-song-1.jpg" },
      { title: "PLACEHOLDER song title", artist: "PLACEHOLDER artist name", cover: "assets/images/timeline-4-song-2.jpg" },
    ] },
  { label: "Placeholder period 5",
    text: "PLACEHOLDER: describe this period of hyperpop history here.",
    artists: ["PLACEHOLDER artist name 1", "PLACEHOLDER artist name 2", "PLACEHOLDER artist name 3"],   // <-- FILL IN: highlighted artists for this period
    songs: [   // <-- FILL IN: exactly two highlighted songs for this period
      { title: "PLACEHOLDER song title", artist: "PLACEHOLDER artist name", cover: "assets/images/timeline-5-song-1.jpg" },
      { title: "PLACEHOLDER song title", artist: "PLACEHOLDER artist name", cover: "assets/images/timeline-5-song-2.jpg" },
    ] },
  { label: "Placeholder period 6",
    text: "PLACEHOLDER: describe this period of hyperpop history here.",
    artists: ["PLACEHOLDER artist name 1", "PLACEHOLDER artist name 2", "PLACEHOLDER artist name 3"],   // <-- FILL IN: highlighted artists for this period
    songs: [   // <-- FILL IN: exactly two highlighted songs for this period
      { title: "PLACEHOLDER song title", artist: "PLACEHOLDER artist name", cover: "assets/images/timeline-6-song-1.jpg" },
      { title: "PLACEHOLDER song title", artist: "PLACEHOLDER artist name", cover: "assets/images/timeline-6-song-2.jpg" },
    ] },
  { label: "Placeholder period 7",
    text: "PLACEHOLDER: describe this period of hyperpop history here.",
    artists: ["PLACEHOLDER artist name 1", "PLACEHOLDER artist name 2", "PLACEHOLDER artist name 3"],   // <-- FILL IN: highlighted artists for this period
    songs: [   // <-- FILL IN: exactly two highlighted songs for this period
      { title: "PLACEHOLDER song title", artist: "PLACEHOLDER artist name", cover: "assets/images/timeline-7-song-1.jpg" },
      { title: "PLACEHOLDER song title", artist: "PLACEHOLDER artist name", cover: "assets/images/timeline-7-song-2.jpg" },
    ] },
];

// MAP DATA. Countries, artist names and cities are filled in. Intros, portraits and featured tracks are PLACEHOLDERS.
// Country: id = ISO numeric code (matches the shapes in js/world-data.js), name = heading shown in the CD panel.
// Artist:  city + lat/lng = where their pin sits. Artists with the SAME city name share ONE pin.
//          Clicking a pin opens the first artist at that city (previous/next then steps through the country's artists).
//          Clicking a country on the map opens that country's artist list.
// To fill in an artist, edit the fields in the A(...) call, or replace it with a full { name, city, ... } object:
//   intro    = FILL IN: one or two sentences about the artist
//   portrait = FILL IN: image path in assets/images/ (gray square until the file exists)
//   track    = FILL IN: featured track { title, info, cover }
const A = (name, city, lat, lng, slug) => ({ name, city, lat, lng,
  intro: `PLACEHOLDER: one or two sentences introducing ${name}.`,
  portrait: `assets/images/artist-${slug}.jpg`,
  track: { title: "PLACEHOLDER track title", info: "PLACEHOLDER: album, year or other track info.", cover: `assets/images/track-${slug}.jpg` } });
// City coordinates (lat, lng):
const LONDON = ["London", 51.5074, -0.1278], CHICAGO = ["Chicago", 41.8781, -87.6298], STLOUIS = ["St Louis", 38.627, -90.1994],
  ASHEVILLE = ["Asheville, NC", 35.5951, -82.5515], SF = ["San Francisco", 37.7749, -122.4194], TOKYO = ["Tokyo", 35.6762, 139.6503],
  SHANGHAI = ["Shanghai", 31.2304, 121.4737], BEIJING = ["Beijing", 39.9042, 116.4074], MADRID = ["Madrid", 40.4168, -3.7038],
  CENTRAL_COAST = ["Central Coast, New South Wales", -33.4269, 151.3428];
const MAP_COUNTRIES = [
  { id: "826", name: "United Kingdom", artists: [A("SOPHIE", ...LONDON, "sophie"), A("A.G. Cook", ...LONDON, "ag-cook"), A("charli xcx", ...LONDON, "charli-xcx")] },
  { id: "840", name: "United States",  artists: [A("jane remover", ...CHICAGO, "jane-remover"), A("100 gecs", ...STLOUIS, "100-gecs"), A("glaive", ...ASHEVILLE, "glaive"), A("underscores", ...SF, "underscores")] },
  { id: "392", name: "Japan",          artists: [A("4s4ki", ...TOKYO, "4s4ki"), A("starkids", ...TOKYO, "starkids"), A("Pas tasta", ...TOKYO, "pas-tasta")] },
  { id: "156", name: "China",          artists: [A("Gao Jiafeng", ...SHANGHAI, "gao-jiafeng"), A("Billionhappy", ...SHANGHAI, "billionhappy"), A("Bloodz Boi", ...BEIJING, "bloodz-boi")] },
  { id: "724", name: "Spain",          artists: [A("Putochinomaricón", ...MADRID, "putochinomaricon"), A("Sticky M.A.", ...MADRID, "sticky-ma")] },
  { id: "036", name: "Australia",      artists: [A("Ninajirachi", ...CENTRAL_COAST, "ninajirachi")] },   // one artist: no previous/next controls
];

// PLAYLIST BUILDER
//   maxTracks  = how many tracks "Your mix" can hold
//   startingMix = ids of tracks already in the mix when the page loads (use [] to start empty)
const PLAYLIST_SETTINGS = { maxTracks: 3, startingMix: ["p1", "p2"] };

// PLAYLIST TRACKS: every song you can pick from in the carousel. All values below are PLACEHOLDERS.
//   id     = unique short name (don't repeat; startingMix refers to these)
//   title / artist / bpm / stats = text shown in the carousel, the mix rows and the player
//   cover  = <<< WHERE THE ALBUM COVER GOES >>> Put the image file in the folder  assets/images/  and write its path here.
//            This one image is used in the carousel, in the mix row, and in the big player box. Square images look best.
//            Until the file exists, a gray square shows.
//   audio  = <<< WHERE THE SONG FILE GOES >>> Put the audio file in the folder  assets/audio/  and write its path here.
//            (.mp3 works everywhere.) Until the file exists, the player says "No playable audio found".
const PLAYLIST_TRACKS = [
  { id: "p1", title: "Placeholder song 1", artist: "Placeholder artist", bpm: 130, stats: "PLACEHOLDER stats",
    cover: "assets/images/playlist-cover-1.jpg", audio: "assets/audio/playlist-track-1.mp3" },
  { id: "p2", title: "Placeholder song 2", artist: "Placeholder artist", bpm: 140, stats: "PLACEHOLDER stats",
    cover: "assets/images/playlist-cover-2.jpg", audio: "assets/audio/playlist-track-2.mp3" },
  { id: "p3", title: "Placeholder song 3", artist: "Placeholder artist", bpm: 150, stats: "PLACEHOLDER stats",
    cover: "assets/images/playlist-cover-3.jpg", audio: "assets/audio/playlist-track-3.mp3" },
  { id: "p4", title: "Placeholder song 4", artist: "Placeholder artist", bpm: 160, stats: "PLACEHOLDER stats",
    cover: "assets/images/playlist-cover-4.jpg", audio: "assets/audio/playlist-track-4.mp3" },
  { id: "p5", title: "Placeholder song 5", artist: "Placeholder artist", bpm: 170, stats: "PLACEHOLDER stats",
    cover: "assets/images/playlist-cover-5.jpg", audio: "assets/audio/playlist-track-5.mp3" },
  { id: "p6", title: "Placeholder song 6", artist: "Placeholder artist", bpm: 180, stats: "PLACEHOLDER stats",
    cover: "assets/images/playlist-cover-6.jpg", audio: "assets/audio/playlist-track-6.mp3" },
  { id: "p7", title: "Placeholder song 7", artist: "Placeholder artist", bpm: 190, stats: "PLACEHOLDER stats",
    cover: "assets/images/playlist-cover-7.jpg", audio: "assets/audio/playlist-track-7.mp3" },
];