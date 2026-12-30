// The cloth. Each thread is one tool from the CV.
//   use  : in use during this chapter, woven wide and labelled
//   past : used in an earlier chapter, kept as a thin coloured thread
//   bare : not picked up yet, a thin undyed thread

export type Thread = { id: string; name: string; dye: string; ink: string };

// One dye, indigo, at four strengths. All flat.
const navy = { dye: "#16244f", ink: "#ffffff" };
const blue = { dye: "#27468f", ink: "#ffffff" };
const sky = { dye: "#93a6d1", ink: "#16244f" };
const mist = { dye: "#d5ddee", ink: "#16244f" };

export const threads: Thread[] = [
  { id: "php", name: "PHP", ...navy },
  { id: "laravel", name: "Laravel", ...mist },
  { id: "rest", name: "REST APIs", ...blue },
  { id: "go", name: "Go", ...sky },
  { id: "redis", name: "Redis", ...navy },
  { id: "sql", name: "SQL", ...mist },
  { id: "python", name: "Python", ...blue },
  { id: "auth", name: "JWT and OAuth", ...sky },
  { id: "security", name: "Burp Suite", ...navy },
  { id: "aspnet", name: "ASP.NET Core", ...blue },
  { id: "next", name: "Next.js", ...navy },
];

// On the reading chapter the threads become the spines of these books.
export const books: Thread[] = [
  { id: "pragmatic", name: "The Pragmatic Programmer", ...navy },
  { id: "refactoring", name: "Refactoring", ...blue },
  { id: "microservices", name: "Building Microservices", ...mist },
  { id: "unit-testing", name: "Unit Testing", ...navy },
  { id: "clean-architecture", name: "Clean Architecture", ...sky },
];

export const warp: Thread[] = [...threads, ...books];

export type ClothState = "team" | "press" | "lecture" | "reading" | "football" | "hero" | "all" | "study" | "freelance" | "k24" | "akhdani";

const k24 = ["php", "rest", "go", "redis", "sql", "python", "auth", "security"];
const everyTool = threads.map((t) => t.id);

const inUse: Record<ClothState, string[]> = {
  lecture: k24,
  reading: books.map((b) => b.id),
  football: everyTool,
  hero: everyTool,
  all: everyTool,
  study: [],
  press: [],
  team: [],
  freelance: ["php", "laravel", "rest"],
  k24,
  akhdani: ["aspnet", "next"],
};

const usedBefore: Record<ClothState, string[]> = {
  lecture: ["laravel"],
  reading: everyTool,
  football: [],
  hero: [],
  all: [],
  study: [],
  press: [],
  team: ["laravel", ...k24],
  freelance: [],
  k24: ["laravel"],
  akhdani: ["php", "laravel", "rest", "go", "redis", "sql", "python", "auth", "security"],
};

// How much of the loom's width the cloth fills in each chapter.
export const clothWidth: Record<ClothState, number> = {
  // In these three a picture fills the rest of the loom.
  hero: 0.42,
  lecture: 0.25,
  football: 0.42,
  reading: 0.78,
  all: 1,
  study: 0.62,
  press: 0.15,
  team: 0.15,
  freelance: 0.66,
  k24: 0.78,
  akhdani: 0.66,
};

export type Placed = { x: number; w: number; mode: "use" | "past" | "bare" | "none" };

/** Position and width of every thread, as fractions of the cloth. */
export function weave(state: ClothState): Placed[] {
  const slots = warp.map((t) => {
    if (inUse[state].includes(t.id)) return { slot: 1, fill: 1, mode: "use" as const };
    if (usedBefore[state].includes(t.id)) return { slot: 0.16, fill: 0.7, mode: "past" as const };
    if (books.includes(t)) return { slot: 0, fill: 0, mode: "none" as const };
    return { slot: 0.2, fill: 0.16, mode: "bare" as const };
  });
  const total = slots.reduce((sum, s) => sum + s.slot, 0);
  let x = 0;
  return slots.map((s) => {
    const placed = { x: x / total, w: (s.slot * s.fill) / total, mode: s.mode };
    x += s.slot;
    return placed;
  });
}
