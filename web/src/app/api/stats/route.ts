import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const dataDir = path.join(process.cwd(), "src", "data");
const dataFile = path.join(dataDir, "stats.json");

export interface StatsData {
  totalVisits: number;
  totalRemoved: number;
  totalDownloads: number;
  lastUpdated: number;
}

const DEFAULT_STATS: StatsData = {
  totalVisits: 1420,
  totalRemoved: 895,
  totalDownloads: 680,
  lastUpdated: Date.now(),
};

// In-memory cache for instant responses
let cachedStats: StatsData | null = null;

function ensureDataFile(): StatsData {
  if (cachedStats) return cachedStats;

  try {
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    if (!fs.existsSync(dataFile)) {
      fs.writeFileSync(dataFile, JSON.stringify(DEFAULT_STATS, null, 2), "utf-8");
      cachedStats = { ...DEFAULT_STATS };
      return cachedStats;
    }
    const raw = fs.readFileSync(dataFile, "utf-8");
    cachedStats = JSON.parse(raw);
    return cachedStats!;
  } catch (err) {
    console.error("Error reading stats.json:", err);
    cachedStats = { ...DEFAULT_STATS };
    return cachedStats;
  }
}

function persistStats(stats: StatsData) {
  cachedStats = stats;
  try {
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    fs.writeFileSync(dataFile, JSON.stringify(stats, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing stats.json:", err);
  }
}

export async function GET() {
  const stats = ensureDataFile();
  return NextResponse.json(stats);
}

export async function POST(req: Request) {
  const stats = ensureDataFile();
  try {
    const body = await req.json();
    const event = body?.event;

    if (event === "visit") {
      stats.totalVisits += 1;
    } else if (event === "removed") {
      stats.totalRemoved += 1;
    } else if (event === "download") {
      stats.totalDownloads += 1;
    }

    stats.lastUpdated = Date.now();
    persistStats(stats);

    return NextResponse.json(stats);
  } catch (err) {
    console.error("Error updating stats:", err);
    return NextResponse.json(stats, { status: 400 });
  }
}
