import { Person, Photo } from "./types";

// ─── People ────────────────────────────────────────────────────────────────
// p1, p2, p3 are "star" players that recur across many photos so the
// person filter visibly groups a meaningful subset.
const peopleBase: Omit<Person, "photoCount">[] = [
  { id: "p1", name: "Padmanabh Singh", role: "Player — Jaipur", avatarSeed: "padmanabh" },
  { id: "p2", name: "Simran Shergill", role: "Player — Delhi", avatarSeed: "simran" },
  { id: "p3", name: "Dhruvpal Godara", role: "Player — Jaipur", avatarSeed: "dhruvpal" },
  { id: "p4", name: "Angad Kalaan", role: "Player — Delhi", avatarSeed: "angad" },
  { id: "p5", name: "Naveen Jindal", role: "Patron — Mumbai", avatarSeed: "naveen" },
  { id: "p6", name: "Tara Chand", role: "Player — Jaipur", avatarSeed: "tara" },
  { id: "p7", name: "Vikram Rathore", role: "Player — Delhi", avatarSeed: "vikram" },
  { id: "p8", name: "Imran Khan", role: "Umpire", avatarSeed: "imran" },
];

const SIZES: Array<[number, number]> = [
  [800, 600],
  [600, 800],
  [800, 800],
];

type RawPhoto = Omit<Photo, "width" | "height" | "creativePrice" | "individual"> & {
  size: 0 | 1 | 2;
  creative: number;
};

const raw: RawPhoto[] = [
  { id: "ph01", title: "Padmanabh_Dhruvpal_Army-Cdr-Cup_©La_Polo", caption: "A full-gallop near-side approach in the final chukker.", category: "POLO", season: "2026-27", location: "Jaipur", tournament: "Army Cdr Cup", date: "2026-11-12", isBest: true, peopleIds: ["p1", "p3"], imageSeed: "lapolo01", size: 0, creative: 18500 },
  { id: "ph02", title: "Simran_BM-Birla-Cup_©La_Polo", caption: "Backhand shot under pressure on the boards.", category: "POLO", season: "2026-27", location: "Delhi", tournament: "BM Birla Cup", date: "2026-10-28", isBest: true, peopleIds: ["p2"], imageSeed: "lapolo02", size: 1, creative: 22000 },
  { id: "ph03", title: "Padmanabh_Solo_Army-Cdr-Cup_©La_Polo", caption: "Portrait at the trophy presentation.", category: "TIPA", season: "2026-27", location: "Jaipur", tournament: "Army Cdr Cup", date: "2026-11-13", isBest: false, peopleIds: ["p1"], imageSeed: "lapolo03", size: 2, creative: 12000 },
  { id: "ph04", title: "Angad_Vikram_BM-Birla-Cup_©La_Polo", caption: "Ride-off battle at midfield.", category: "POLO", season: "2025-26", location: "Delhi", tournament: "BM Birla Cup", date: "2025-12-02", isBest: false, peopleIds: ["p4", "p7"], imageSeed: "lapolo04", size: 0, creative: 9500 },
  { id: "ph05", title: "Naveen_Patron-Cup_©La_Polo", caption: "Patron's team huddle before throw-in.", category: "Archival", season: "2025-26", location: "Mumbai", tournament: "Maharaja Cup", date: "2025-02-18", isBest: false, peopleIds: ["p5"], imageSeed: "lapolo05", size: 1, creative: 8000 },
  { id: "ph06", title: "Dhruvpal_Tara_Army-Cdr-Cup_©La_Polo", caption: "Tight marking through the centre of the ground.", category: "POLO", season: "2026-27", location: "Jaipur", tournament: "Army Cdr Cup", date: "2026-11-11", isBest: true, peopleIds: ["p3", "p6"], imageSeed: "lapolo06", size: 2, creative: 16000 },
  { id: "ph07", title: "Simran_Angad_BM-Birla-Cup_©La_Polo", caption: "Long passing play down the right flank.", category: "POLO", season: "2026-27", location: "Delhi", tournament: "BM Birla Cup", date: "2026-10-29", isBest: false, peopleIds: ["p2", "p4"], imageSeed: "lapolo07", size: 0, creative: 13500 },
  { id: "ph08", title: "Padmanabh_Tara_Army-Cdr-Cup_©La_Polo", caption: "Neck shot to set up the goal.", category: "POLO", season: "2026-27", location: "Jaipur", tournament: "Army Cdr Cup", date: "2026-11-12", isBest: false, peopleIds: ["p1", "p6"], imageSeed: "lapolo08", size: 1, creative: 15000 },
  { id: "ph09", title: "Vikram_Solo_BM-Birla-Cup_©La_Polo", caption: "Warming up the string at dawn.", category: "TIPA", season: "2025-26", location: "Delhi", tournament: "BM Birla Cup", date: "2025-12-01", isBest: false, peopleIds: ["p7"], imageSeed: "lapolo09", size: 2, creative: 10500 },
  { id: "ph10", title: "Simran_Dhruvpal_BM-Birla-Cup_©La_Polo", caption: "Crossing sticks in a tight ride-off.", category: "POLO", season: "2026-27", location: "Delhi", tournament: "BM Birla Cup", date: "2026-10-30", isBest: true, peopleIds: ["p2", "p3"], imageSeed: "lapolo10", size: 0, creative: 21000 },
  { id: "ph11", title: "Naveen_Imran_Maharaja-Cup_©La_Polo", caption: "Umpire calls a penalty at the 30-yard line.", category: "Archival", season: "2025-26", location: "Mumbai", tournament: "Maharaja Cup", date: "2025-02-19", isBest: false, peopleIds: ["p5", "p8"], imageSeed: "lapolo11", size: 1, creative: 8500 },
  { id: "ph12", title: "Padmanabh_Simran_Army-Cdr-Cup_©La_Polo", caption: "Captains shake hands at the coin toss.", category: "POLO", season: "2026-27", location: "Jaipur", tournament: "Army Cdr Cup", date: "2026-11-10", isBest: true, peopleIds: ["p1", "p2"], imageSeed: "lapolo12", size: 2, creative: 24000 },
  { id: "ph13", title: "Angad_Solo_BM-Birla-Cup_©La_Polo", caption: "Sweeping near-side forehand on the run.", category: "POLO", season: "2025-26", location: "Delhi", tournament: "BM Birla Cup", date: "2025-12-03", isBest: false, peopleIds: ["p4"], imageSeed: "lapolo13", size: 0, creative: 11000 },
  { id: "ph14", title: "Dhruvpal_Solo_Army-Cdr-Cup_©La_Polo", caption: "Trophy lap of honour at full stretch.", category: "TIPA", season: "2026-27", location: "Jaipur", tournament: "Army Cdr Cup", date: "2026-11-13", isBest: false, peopleIds: ["p3"], imageSeed: "lapolo14", size: 1, creative: 12500 },
  { id: "ph15", title: "Tara_Vikram_BM-Birla-Cup_©La_Polo", caption: "Defensive hook on the boards.", category: "POLO", season: "2025-26", location: "Delhi", tournament: "BM Birla Cup", date: "2025-12-04", isBest: false, peopleIds: ["p6", "p7"], imageSeed: "lapolo15", size: 2, creative: 9000 },
  { id: "ph16", title: "Padmanabh_Dhruvpal_Army-Cdr-Cup_©La_Polo", caption: "Team Jaipur celebrates the winning goal.", category: "POLO", season: "2026-27", location: "Jaipur", tournament: "Army Cdr Cup", date: "2026-11-12", isBest: true, peopleIds: ["p1", "p3"], imageSeed: "lapolo16", size: 0, creative: 19500 },
  { id: "ph17", title: "Simran_Solo_BM-Birla-Cup_©La_Polo", caption: "Focused stare before the final chukker.", category: "TIPA", season: "2026-27", location: "Delhi", tournament: "BM Birla Cup", date: "2026-10-31", isBest: false, peopleIds: ["p2"], imageSeed: "lapolo17", size: 1, creative: 14000 },
  { id: "ph18", title: "Naveen_Solo_Maharaja-Cup_©La_Polo", caption: "Patron lifts the cup, vintage frame.", category: "Archival", season: "2025-26", location: "Mumbai", tournament: "Maharaja Cup", date: "2025-02-20", isBest: false, peopleIds: ["p5"], imageSeed: "lapolo18", size: 2, creative: 8000 },
  { id: "ph19", title: "Padmanabh_Angad_Army-Cdr-Cup_©La_Polo", caption: "Aerial duel for a high ball.", category: "POLO", season: "2026-27", location: "Jaipur", tournament: "Army Cdr Cup", date: "2026-11-11", isBest: false, peopleIds: ["p1", "p4"], imageSeed: "lapolo19", size: 0, creative: 16500 },
  { id: "ph20", title: "Tara_Solo_Army-Cdr-Cup_©La_Polo", caption: "Quiet moment in the pony lines.", category: "TIPA", season: "2026-27", location: "Jaipur", tournament: "Army Cdr Cup", date: "2026-11-10", isBest: false, peopleIds: ["p6"], imageSeed: "lapolo20", size: 1, creative: 10000 },
  { id: "ph21", title: "Simran_Vikram_BM-Birla-Cup_©La_Polo", caption: "Open-field gallop chasing the line.", category: "POLO", season: "2025-26", location: "Delhi", tournament: "BM Birla Cup", date: "2025-12-05", isBest: false, peopleIds: ["p2", "p7"], imageSeed: "lapolo21", size: 2, creative: 12000 },
  { id: "ph22", title: "Padmanabh_Solo_Army-Cdr-Cup_©La_Polo", caption: "Slow-motion swing, mallet at full arc.", category: "POLO", season: "2026-27", location: "Jaipur", tournament: "Army Cdr Cup", date: "2026-11-12", isBest: true, peopleIds: ["p1"], imageSeed: "lapolo22", size: 0, creative: 20000 },
  { id: "ph23", title: "Imran_Solo_Maharaja-Cup_©La_Polo", caption: "Umpire silhouette against the floodlights.", category: "Archival", season: "2025-26", location: "Mumbai", tournament: "Maharaja Cup", date: "2025-02-21", isBest: false, peopleIds: ["p8"], imageSeed: "lapolo23", size: 1, creative: 8500 },
  { id: "ph24", title: "Dhruvpal_Angad_Army-Cdr-Cup_©La_Polo", caption: "Shoulder-to-shoulder into the corner.", category: "POLO", season: "2026-27", location: "Jaipur", tournament: "Army Cdr Cup", date: "2026-11-11", isBest: false, peopleIds: ["p3", "p4"], imageSeed: "lapolo24", size: 0, creative: 13000 },
];

export const photos: Photo[] = raw.map((r) => {
  const [width, height] = SIZES[r.size];
  // Slight per-photo variance on individual pricing so it isn't uniform.
  const bump = (parseInt(r.id.slice(2), 10) % 5) * 100;
  return {
    id: r.id,
    title: r.title,
    caption: r.caption,
    category: r.category,
    season: r.season,
    location: r.location,
    tournament: r.tournament,
    date: r.date,
    isBest: r.isBest,
    peopleIds: r.peopleIds,
    creativePrice: r.creative,
    individual: {
      small: 1500 + bump,
      medium: 3500 + bump,
      large: 6500 + bump,
    },
    imageSeed: r.imageSeed,
    width,
    height,
  };
});

export const people: Person[] = peopleBase.map((p) => ({
  ...p,
  photoCount: photos.filter((ph) => ph.peopleIds.includes(p.id)).length,
}));

// ─── Helpers ─────────────────────────────────────────────────────────────────
export function getPhotoById(id: string): Photo | undefined {
  return photos.find((p) => p.id === id);
}

export function getPersonById(id: string): Person | undefined {
  return people.find((p) => p.id === id);
}

export function imageUrl(photo: Photo): string {
  return `https://picsum.photos/seed/${photo.imageSeed}/${photo.width}/${photo.height}`;
}

export function avatarUrl(person: Person, size = 120): string {
  return `https://i.pravatar.cc/${size}?u=${person.avatarSeed}`;
}

export const SEASONS = ["2026-27", "2025-26"] as const;
export const LOCATIONS = ["Jaipur", "Delhi", "Mumbai"] as const;
export const TOURNAMENTS = ["Army Cdr Cup", "BM Birla Cup", "Maharaja Cup"] as const;
export const CATEGORIES = ["POLO", "TIPA", "Archival"] as const;
