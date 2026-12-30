import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { getGroupForCategory } from "../src/constants/domain";

const prisma = new PrismaClient();

interface SeedQuote {
  providerName: string;
  amountAed: number;
  message: string;
}

interface SeedRequest {
  title: string;
  category: string;
  city: string;
  budgetAed: number;
  quotes: SeedQuote[];
}

const SEED_REQUESTS: SeedRequest[] = [
  // Home & Living (5)
  {
    title: "AC repair for apartment",
    category: "Cooling & AC",
    city: "Dubai",
    budgetAed: 350,
    quotes: [
      {
        providerName: "CoolBreeze Technical Services",
        amountAed: 320,
        message: "Full diagnostic, gas pressure check, and filter cleaning included. Available today.",
      },
      {
        providerName: "DesertChill HVAC Dubai",
        amountAed: 350,
        message: "Licensed technicians with a 90-day warranty on all cooling repairs and parts.",
      },
      {
        providerName: "Oasis Air Solutions",
        amountAed: 295,
        message: "Can inspect within 2 hours and fix minor thermostat or coil issues on the spot.",
      },
    ],
  },
  {
    title: "Deep clean a 2BR flat",
    category: "Home Cleaning",
    city: "Abu Dhabi",
    budgetAed: 500,
    quotes: [
      {
        providerName: "GulfSpark Cleaning",
        amountAed: 480,
        message: "Team of 3 cleaners with eco-friendly supplies, kitchen degreasing, and bathroom sanitization.",
      },
      {
        providerName: "PureHome Maids Abu Dhabi",
        amountAed: 450,
        message: "Includes steam cleaning for bathrooms, balconies, and interior windows.",
      },
      {
        providerName: "Al Marina Facility Care",
        amountAed: 520,
        message: "Comprehensive 5-hour deep clean with floor scrubbing machine and upholstery vacuuming.",
      },
      {
        providerName: "ShiningStar Cleaners",
        amountAed: 440,
        message: "Same-week slot open. We bring all detergents, microfiber cloths, and equipment.",
      },
      {
        providerName: "CrystalNeat Home Services",
        amountAed: 495,
        message: "Detailed move-in grade deep cleaning covering cabinets inside and out.",
      },
    ],
  },
  {
    title: "Fix leaking kitchen tap",
    category: "Plumbing",
    city: "Sharjah",
    budgetAed: 150,
    quotes: [],
  },
  {
    title: "Repaint living room walls",
    category: "Painting",
    city: "Dubai",
    budgetAed: 1200,
    quotes: [
      {
        providerName: "Al Noor Interiors",
        amountAed: 1150,
        message: "Two coats of Jotun washable emulsion, full floor masking, and minor crack filling.",
      },
      {
        providerName: "Horizon Painters UAE",
        amountAed: 1280,
        message: "Dust-free sanding and premium matte finish completed within a single day.",
      },
    ],
  },
  {
    title: "Install pendant lights",
    category: "Electrical",
    city: "Ajman",
    budgetAed: 250,
    quotes: [
      {
        providerName: "BrightLine Electrical",
        amountAed: 230,
        message: "Certified electrician to mount, wire, and test up to 3 pendant fixtures safely.",
      },
    ],
  },
  // Cars & Auto (3)
  {
    title: "Full interior & exterior car wash",
    category: "Car Wash & Detailing",
    city: "Dubai",
    budgetAed: 180,
    quotes: [
      {
        providerName: "ShineDrive Mobile Detailing",
        amountAed: 165,
        message: "Steam interior sanitize, leather conditioning, foam wash, and wax at your doorstep.",
      },
      {
        providerName: "GulfGloss Auto Care",
        amountAed: 180,
        message: "Full cabin vacuum, dashboard UV dressing, rim cleaning, and ceramic quick coat.",
      },
      {
        providerName: "Marina Mobile Car Spa",
        amountAed: 150,
        message: "Waterless eco wash plus deep carpet shampooing available in your building parking.",
      },
    ],
  },
  {
    title: "Replace SUV battery in parking",
    category: "Tyres & Battery",
    city: "Abu Dhabi",
    budgetAed: 420,
    quotes: [
      {
        providerName: "RapidVolt Battery Rescue",
        amountAed: 410,
        message: "Brand-new Amaron 75Ah battery with 18-month warranty, alternator test, and free installation.",
      },
      {
        providerName: "Capital RoadAssist Auto",
        amountAed: 440,
        message: "Arrives within 45 minutes with Bosch/Varta options and old battery disposal included.",
      },
    ],
  },
  {
    title: "Brake pad inspection & service",
    category: "Auto Repair & Service",
    city: "Sharjah",
    budgetAed: 650,
    quotes: [
      {
        providerName: "Al Majaz Precision Garage",
        amountAed: 610,
        message: "Front and rear ceramic brake pads, disc skimming check, and brake fluid top-up.",
      },
    ],
  },
  // Moving & Delivery (2)
  {
    title: "Move studio apartment furniture",
    category: "Home Moving",
    city: "Dubai",
    budgetAed: 900,
    quotes: [
      {
        providerName: "SwiftMove UAE",
        amountAed: 850,
        message: "Includes 3-ton closed truck, bubble wrap, dismantling, and reassembly of bed and wardrobe.",
      },
      {
        providerName: "Emirates Express Relocations",
        amountAed: 920,
        message: "Door-to-door insured studio move with a crew of 3 experienced movers.",
      },
    ],
  },
  {
    title: "Assemble wardrobe & study desk",
    category: "Furniture Assembly",
    city: "Al Ain",
    budgetAed: 260,
    quotes: [],
  },
  // Tech & Devices (2)
  {
    title: "Fix cracked laptop screen",
    category: "Phone & Laptop Repair",
    city: "Dubai",
    budgetAed: 780,
    quotes: [
      {
        providerName: "TechMedix Business Bay",
        amountAed: 740,
        message: "OEM-grade IPS display replacement with free pickup/drop-off and 6-month warranty.",
      },
      {
        providerName: "QuickByte Device Lab",
        amountAed: 790,
        message: "Same-day screen swap completed in 3 hours with full hinge and webcam check.",
      },
    ],
  },
  {
    title: "Setup mesh Wi-Fi in 3BR villa",
    category: "Smart Home & Wi-Fi",
    city: "Ras Al Khaimah",
    budgetAed: 380,
    quotes: [
      {
        providerName: "NetLink Smart Homes UAE",
        amountAed: 350,
        message: "Optimal node placement, Etisalat/du router bridge config, and dead-zone speed testing.",
      },
    ],
  },
  // Events & Lifestyle (1)
  {
    title: "Birthday party photographer (4 hrs)",
    category: "Photography & Video",
    city: "Dubai",
    budgetAed: 1100,
    quotes: [
      {
        providerName: "LensCraft Moments Dubai",
        amountAed: 1050,
        message: "4 hours candid + family coverage, 200 edited high-res photos delivered in 48 hours.",
      },
      {
        providerName: "Oasis Frame Studio",
        amountAed: 1150,
        message: "Includes photography plus a 60-second highlight reel for Instagram and WhatsApp.",
      },
    ],
  },
  // Wellness & Pets (1)
  {
    title: "Mobile dog grooming for golden retriever",
    category: "Pet Care & Grooming",
    city: "Abu Dhabi",
    budgetAed: 290,
    quotes: [
      {
        providerName: "PawSpa Mobile Groomers",
        amountAed: 280,
        message: "Fully equipped AC van with deshedding bath, nail trim, ear cleaning, and coat blowout.",
      },
    ],
  },
];

async function main(): Promise<void> {
  const force = process.env.SEED_FORCE === "true";
  const existingCount = await prisma.request.count();

  if (existingCount > 0 && !force) {
    console.log(
      `Seed skipped: database already contains ${existingCount} requests (set SEED_FORCE=true to reset).`
    );
    return;
  }

  if (force && existingCount > 0) {
    console.log(`SEED_FORCE=true: clearing ${existingCount} existing requests...`);
    await prisma.request.deleteMany();
  }

  const baseTime = Date.now() - 2 * 60 * 60 * 1000; // 2 hours ago for the newest item
  const hourMs = 60 * 60 * 1000;
  let totalQuotes = 0;

  for (let i = 0; i < SEED_REQUESTS.length; i++) {
    const item = SEED_REQUESTS[i];
    const requestCreatedAt = new Date(baseTime - i * 3 * hourMs);
    const categoryGroup = getGroupForCategory(item.category);

    await prisma.request.create({
      data: {
        title: item.title,
        category: item.category,
        categoryGroup,
        city: item.city,
        budgetAed: item.budgetAed,
        createdAt: requestCreatedAt,
        quotes: {
          create: item.quotes.map((quote, qIdx) => ({
            providerName: quote.providerName,
            amountAed: quote.amountAed,
            message: quote.message,
            createdAt: new Date(requestCreatedAt.getTime() + (qIdx + 1) * 15 * 60 * 1000),
          })),
        },
      },
    });

    totalQuotes += item.quotes.length;
  }

  console.log(
    `Seed completed: created ${SEED_REQUESTS.length} requests and ${totalQuotes} quotes.`
  );
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
