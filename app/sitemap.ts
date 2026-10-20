import type { MetadataRoute } from "next";
import { LIVE } from "@/lib/site";
import { serviceSlugs } from "@/content/services";
import { getPosts } from "@/lib/wp";

export const revalidate = 3600;

const staticRoutes = [
  "",
  "/retreats",
  "/bali-detox-retreat",
  "/australia-fasting-detox-retreat",
  "/spainretreat",
  "/bali-raw-live-food-health-retreat",
  "/bali-yoga-retreat",
  "/total-transformation-health-retreat",
  "/bali-retreat-centre",
  "/room-options",
  "/bookings",
  "/about-us",
  "/about-us/information-video",
  "/testimonials",
  "/press",
  "/faq",
  "/5-day-detox-challenge",
  "/superfood-cleanse",
  "/nourish",
  "/resources",
  "/resources/books-dvds",
  "/resources/partners-projects",
  "/lean-in",
  "/services",
  "/blog",
  "/contact-us-enquiries",
  "/contact-us-enquiries/health-accelerator-call",
  "/terms-and-conditions",
];

const rooms = ["ajna-room", "manipura-room", "muludhara-room", "sahasrara-room", "anahata-room", "vishuddhi-rooms", "svadhisthana-rooms"];
const team = ["kate-reardon", "pat-reardon", "lola-taylor"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const entry = (path: string, priority = 0.6): MetadataRoute.Sitemap[number] => ({
    url: `${LIVE}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority,
  });
  const posts = await getPosts(24);
  return [
    ...staticRoutes.map((p) => entry(p, p === "" ? 1 : p.split("/").length === 2 ? 0.8 : 0.6)),
    ...rooms.map((s) => entry(`/room-options/${s}`)),
    ...team.map((s) => entry(`/about-us/${s}`)),
    ...serviceSlugs.map((s) => entry(`/services/${s}`)),
    ...posts.map((p) => ({ url: `${LIVE}/blog/${p.slug}`, lastModified: new Date(p.date), changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
