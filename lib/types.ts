export type LicenseTier = "creative-editorial" | "individual";

export interface Person {
  id: string;
  name: string; // e.g. "Padmanabh Singh"
  role?: string; // e.g. "Player — Jaipur"
  avatarSeed: string; // for placeholder face avatar
  photoCount: number; // computed in mockData
}

export interface Photo {
  id: string;
  title: string; // Player1_Player2_Cup-Name_©La_Polo format
  caption: string;
  category: "POLO" | "TIPA" | "Archival";
  season: "2026-27" | "2025-26";
  location: "Jaipur" | "Delhi" | "Mumbai";
  tournament: "Army Cdr Cup" | "BM Birla Cup" | string;
  date: string; // ISO
  isBest: boolean;
  peopleIds: string[]; // face-tagged people in this photo
  // pricing
  creativePrice: number; // ₹ for creative/editorial base
  individual: { small: number; medium: number; large: number };
  // placeholder image
  imageSeed: string; // use https://picsum.photos/seed/<seed>/800/600
  width: number;
  height: number;
}
