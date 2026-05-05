import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import facilityLibrary from "@/assets/facility-library.jpg";
import facilitySports from "@/assets/facility-sports.jpg";
import facilityComputer from "@/assets/facility-computer.jpg";
import facilityLab from "@/assets/facility-lab.jpg";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

const BACKEND_BASE_URL = "http://localhost/ak_backend/";
const GALLERY_API_URL = `${BACKEND_BASE_URL}get_gallery.php`;
const NEWS_API_URL = `${BACKEND_BASE_URL}get_news.php`;
const SLIDES_API_URL = `${BACKEND_BASE_URL}get_slides.php`;

export type HeroSlide = {
  id: string;
  title: string;
  sub: string;
  image: string;
};

export type GalleryItem = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  createdAt: string;
};

export type NewsItem = {
  id: string;
  title: string;
  summary: string;
  date: string;
  published: boolean;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  submittedAt: string;
};

export type AdmissionEnquiry = {
  id: string;
  studentName: string;
  parentName: string;
  email: string;
  phone: string;
  applyingClass: string;
  academicYear: string;
  notes: string;
  submittedAt: string;
};

type SiteContent = {
  heroSlides: HeroSlide[];
  galleryItems: GalleryItem[];
  newsItems: NewsItem[];
  contactMessages: ContactMessage[];
  admissionEnquiries: AdmissionEnquiry[];
};

type SiteContentContextValue = SiteContent & {
  addHeroSlide: (item: HeroSlide) => void;
  updateHeroSlide: (id: string, item: HeroSlide) => void;
  deleteHeroSlide: (id: string) => void;
  addGalleryItem: (item: GalleryItem) => void;
  updateGalleryItem: (id: string, item: GalleryItem) => void;
  deleteGalleryItem: (id: string) => void;
  addNewsItem: (item: NewsItem) => void;
  updateNewsItem: (id: string, item: NewsItem) => void;
  deleteNewsItem: (id: string) => void;
  addContactMessage: (item: ContactMessage) => void;
  deleteContactMessage: (id: string) => void;
  addAdmissionEnquiry: (item: AdmissionEnquiry) => void;
  deleteAdmissionEnquiry: (id: string) => void;
};

type ApiRecord = Record<string, unknown>;

const STORAGE_KEY = "ak-kids-site-content-v1";
const validGalleryCategories = [
  "Academic Program",
  "Creative Program",
  "Sports Program",
  "Festival Program",
  "Campus Program",
];

const resolveGalleryCategory = (category: string | undefined, title: string) => {
  if (category && validGalleryCategories.includes(category)) {
    return category;
  }

  const normalizedCategory = category?.toLowerCase() ?? "";
  const normalizedTitle = title.toLowerCase();

  if (
    normalizedCategory.includes("sport") ||
    normalizedTitle.includes("sport")
  ) {
    return "Sports Program";
  }

  if (
    normalizedCategory.includes("festival") ||
    normalizedCategory.includes("event") ||
    normalizedTitle.includes("prize") ||
    normalizedTitle.includes("picnic") ||
    normalizedTitle.includes("celebration")
  ) {
    return "Festival Program";
  }

  if (
    normalizedCategory.includes("facilit") ||
    normalizedTitle.includes("library") ||
    normalizedTitle.includes("computer")
  ) {
    return "Campus Program";
  }

  if (
    normalizedCategory.includes("activit") ||
    normalizedTitle.includes("art") ||
    normalizedTitle.includes("craft") ||
    normalizedTitle.includes("music")
  ) {
    return "Creative Program";
  }

  return "Academic Program";
};

const readString = (record: ApiRecord, keys: string[], fallback = "") => {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }

  return fallback;
};

const readBoolean = (record: ApiRecord, keys: string[], fallback: boolean) => {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "boolean") {
      return value;
    }
    if (typeof value === "number") {
      return value !== 0;
    }
    if (typeof value === "string") {
      const normalizedValue = value.trim().toLowerCase();
      if (["1", "true", "yes", "published"].includes(normalizedValue)) {
        return true;
      }
      if (["0", "false", "no", "draft"].includes(normalizedValue)) {
        return false;
      }
    }
  }

  return fallback;
};

const resolveApiAssetUrl = (value: string) => {
  if (!value) {
    return "";
  }

  if (
    value.startsWith("http://") ||
    value.startsWith("https://") ||
    value.startsWith("data:") ||
    value.startsWith("/")
  ) {
    return value;
  }

  return new URL(value, BACKEND_BASE_URL).toString();
};

const extractApiItems = (payload: unknown): ApiRecord[] => {
  if (Array.isArray(payload)) {
    return payload.filter(
      (item): item is ApiRecord => typeof item === "object" && item !== null,
    );
  }

  if (typeof payload !== "object" || payload === null) {
    return [];
  }

  const record = payload as ApiRecord;
  const collectionKeys = ["data", "items", "gallery", "news", "slides", "results"];

  for (const key of collectionKeys) {
    const value = record[key];
    if (Array.isArray(value)) {
      return value.filter(
        (item): item is ApiRecord => typeof item === "object" && item !== null,
      );
    }
  }

  return [];
};

const mapHeroSlideFromApi = (item: ApiRecord, index: number): HeroSlide => ({
  id: readString(item, ["id", "slide_id"], `hero-${index + 1}`),
  title: readString(item, ["title", "heading", "name"], `Slide ${index + 1}`),
  sub: readString(item, ["sub", "subtitle", "description", "content"]),
  image: resolveApiAssetUrl(
    readString(item, ["image", "image_url", "imageUrl", "photo", "photo_url"]),
  ),
});

const mapGalleryItemFromApi = (item: ApiRecord, index: number): GalleryItem => {
  const title = readString(item, ["title", "name"], `Gallery Item ${index + 1}`);

  return {
    id: readString(item, ["id", "gallery_id"], `gallery-${index + 1}`),
    title,
    category: resolveGalleryCategory(
      readString(item, ["category", "type"]),
      title,
    ),
    description: readString(item, ["description", "summary", "content"]),
    image: resolveApiAssetUrl(
      readString(item, ["image", "image_url", "imageUrl", "photo", "photo_url"]),
    ),
    createdAt: readString(
      item,
      ["createdAt", "created_at", "date", "published_at"],
      new Date().toISOString().slice(0, 10),
    ),
  };
};

const mapNewsItemFromApi = (item: ApiRecord, index: number): NewsItem => ({
  id: readString(item, ["id", "news_id"], `news-${index + 1}`),
  title: readString(item, ["title", "headline", "name"], `News ${index + 1}`),
  summary: readString(item, ["summary", "description", "content"]),
  date: readString(
    item,
    ["date", "published_at", "created_at", "createdAt"],
    new Date().toISOString().slice(0, 10),
  ),
  published: readBoolean(item, ["published", "status", "is_published"], true),
});

const fetchApiItems = async <T,>(
  url: string,
  mapper: (item: ApiRecord, index: number) => T,
  signal: AbortSignal,
) => {
  const response = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
    signal,
  });

  if (!response.ok) {
    throw new Error(`Request failed for ${url} with status ${response.status}`);
  }

  const payload = (await response.json()) as unknown;

  return extractApiItems(payload).map(mapper);
};

const normalizeGalleryItem = (item: GalleryItem, index: number): GalleryItem => ({
  ...item,
  id: item.id ?? `gallery-${index + 1}`,
  category: resolveGalleryCategory(item.category, item.title),
  description: item.description ?? "",
  createdAt: item.createdAt ?? new Date().toISOString().slice(0, 10),
});

const mergeDefaultGalleryItems = (items: GalleryItem[]) => {
  const normalizedItems = items.map(normalizeGalleryItem);
  const existingIds = new Set(normalizedItems.map((item) => item.id));
  const missingDefaults = defaultSiteContent.galleryItems
    .map(normalizeGalleryItem)
    .filter((item) => !existingIds.has(item.id));

  return [...normalizedItems, ...missingDefaults];
};

const defaultSiteContent: SiteContent = {
  heroSlides: [
    {
      id: "hero-1",
      title: "Welcome to AK Kids School",
      sub: "Where childhood dreams bloom into reality",
      image: hero1,
    },
    {
      id: "hero-2",
      title: "Learning with Joy",
      sub: "Old-school charm, modern education",
      image: hero2,
    },
    {
      id: "hero-3",
      title: "Celebrate Together",
      sub: "Every day is a celebration of knowledge",
      image: hero3,
    },
  ],
  galleryItems: [
    {
      id: "gallery-1",
      title: "Art Class Fun",
      category: "Creative Program",
      description: "Creative painting and craft activities by our young learners.",
      image: gallery1,
      createdAt: "2026-04-01",
    },
    {
      id: "gallery-2",
      title: "Morning Assembly",
      category: "Academic Program",
      description: "A cheerful start to the day with songs, thought sharing, and prayer.",
      image: gallery2,
      createdAt: "2026-04-02",
    },
    {
      id: "gallery-3",
      title: "Picnic Day",
      category: "Festival Program",
      description: "Outdoor learning, games, and joyful school memories.",
      image: gallery3,
      createdAt: "2026-04-03",
    },
    {
      id: "gallery-4",
      title: "Prize Distribution",
      category: "Festival Program",
      description: "Celebrating student achievements with pride and applause.",
      image: gallery4,
      createdAt: "2026-04-04",
    },
    {
      id: "gallery-5",
      title: "Our Library",
      category: "Campus Program",
      description: "A warm reading corner where curiosity grows every day.",
      image: facilityLibrary,
      createdAt: "2026-04-05",
    },
    {
      id: "gallery-6",
      title: "Sports Day",
      category: "Sports Program",
      description: "Energy, teamwork, and healthy competition on the field.",
      image: facilitySports,
      createdAt: "2026-04-06",
    },
    {
      id: "gallery-7",
      title: "Computer Lab",
      category: "Campus Program",
      description: "Digital learning sessions designed for young explorers.",
      image: facilityComputer,
      createdAt: "2026-04-07",
    },
    {
      id: "gallery-8",
      title: "Science Experiments",
      category: "Academic Program",
      description: "Hands-on discovery that makes learning exciting and memorable.",
      image: facilityLab,
      createdAt: "2026-04-08",
    },
  ],
  newsItems: [
    {
      id: "news-1",
      title: "Admissions Open for 2026-27",
      summary: "Applications are now open for Pre-KG to Grade 5. Parents can contact the school office for details.",
      date: "2026-04-10",
      published: true,
    },
    {
      id: "news-2",
      title: "Parent Orientation on April 22",
      summary: "A school orientation session will be held for new parents to introduce programs, teachers, and routines.",
      date: "2026-04-22",
      published: true,
    },
    {
      id: "news-3",
      title: "Summer Camp Registrations Begin",
      summary: "Registration is open for art, music, and activity-based summer programs for children.",
      date: "2026-05-01",
      published: true,
    },
  ],
  contactMessages: [],
  admissionEnquiries: [],
};

const SiteContentContext = createContext<SiteContentContextValue | undefined>(
  undefined,
);

const loadSiteContent = (): SiteContent => {
  if (typeof window === "undefined") {
    return defaultSiteContent;
  }

  const saved = window.localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    return defaultSiteContent;
  }

  try {
    const parsed = JSON.parse(saved) as Partial<SiteContent>;

    return {
      heroSlides:
        parsed.heroSlides?.map((item, index) => ({
          ...item,
          id: item.id ?? `hero-${index + 1}`,
        })) ?? defaultSiteContent.heroSlides,
      galleryItems: parsed.galleryItems
        ? mergeDefaultGalleryItems(parsed.galleryItems as GalleryItem[])
        : defaultSiteContent.galleryItems,
      newsItems: parsed.newsItems ?? defaultSiteContent.newsItems,
      contactMessages:
        parsed.contactMessages?.map((item, index) => ({
          ...item,
          id: item.id ?? `contact-${index + 1}`,
          submittedAt:
            item.submittedAt ?? new Date().toISOString(),
        })) ?? defaultSiteContent.contactMessages,
      admissionEnquiries:
        parsed.admissionEnquiries?.map((item, index) => ({
          ...item,
          id: item.id ?? `admission-${index + 1}`,
          notes: item.notes ?? "",
          submittedAt: item.submittedAt ?? new Date().toISOString(),
        })) ?? defaultSiteContent.admissionEnquiries,
    };
  } catch {
    return defaultSiteContent;
  }
};

export const formatDisplayDate = (date: string) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export const SiteContentProvider = ({ children }: { children: ReactNode }) => {
  const [content, setContent] = useState<SiteContent>(loadSiteContent);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
  }, [content]);

  useEffect(() => {
    const controller = new AbortController();

    const syncPublicContent = async () => {
      try {
        const [heroSlides, galleryItems, newsItems] = await Promise.all([
          fetchApiItems(SLIDES_API_URL, mapHeroSlideFromApi, controller.signal),
          fetchApiItems(GALLERY_API_URL, mapGalleryItemFromApi, controller.signal),
          fetchApiItems(NEWS_API_URL, mapNewsItemFromApi, controller.signal),
        ]);

        setContent((current) => ({
          ...current,
          heroSlides: heroSlides.length > 0 ? heroSlides : current.heroSlides,
          galleryItems:
            galleryItems.length > 0
              ? galleryItems.map(normalizeGalleryItem)
              : current.galleryItems,
          newsItems: newsItems.length > 0 ? newsItems : current.newsItems,
        }));
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        console.error("Failed to load site content from backend", error);
      }
    };

    void syncPublicContent();

    return () => controller.abort();
  }, []);

  const value: SiteContentContextValue = {
    ...content,
    addHeroSlide: (item) => {
      setContent((current) => ({
        ...current,
        heroSlides: [...current.heroSlides, item],
      }));
    },
    updateHeroSlide: (id, item) => {
      setContent((current) => ({
        ...current,
        heroSlides: current.heroSlides.map((slide) =>
          slide.id === id ? item : slide,
        ),
      }));
    },
    deleteHeroSlide: (id) => {
      setContent((current) => ({
        ...current,
        heroSlides: current.heroSlides.filter((slide) => slide.id !== id),
      }));
    },
    addGalleryItem: (item) => {
      setContent((current) => ({
        ...current,
        galleryItems: [item, ...current.galleryItems],
      }));
    },
    updateGalleryItem: (id, item) => {
      setContent((current) => ({
        ...current,
        galleryItems: current.galleryItems.map((galleryItem) =>
          galleryItem.id === id ? item : galleryItem,
        ),
      }));
    },
    deleteGalleryItem: (id) => {
      setContent((current) => ({
        ...current,
        galleryItems: current.galleryItems.filter(
          (galleryItem) => galleryItem.id !== id,
        ),
      }));
    },
    addNewsItem: (item) => {
      setContent((current) => ({
        ...current,
        newsItems: [item, ...current.newsItems],
      }));
    },
    updateNewsItem: (id, item) => {
      setContent((current) => ({
        ...current,
        newsItems: current.newsItems.map((newsItem) =>
          newsItem.id === id ? item : newsItem,
        ),
      }));
    },
    deleteNewsItem: (id) => {
      setContent((current) => ({
        ...current,
        newsItems: current.newsItems.filter((newsItem) => newsItem.id !== id),
      }));
    },
    addContactMessage: (item) => {
      setContent((current) => ({
        ...current,
        contactMessages: [item, ...current.contactMessages],
      }));
    },
    deleteContactMessage: (id) => {
      setContent((current) => ({
        ...current,
        contactMessages: current.contactMessages.filter(
          (message) => message.id !== id,
        ),
      }));
    },
    addAdmissionEnquiry: (item) => {
      setContent((current) => ({
        ...current,
        admissionEnquiries: [item, ...current.admissionEnquiries],
      }));
    },
    deleteAdmissionEnquiry: (id) => {
      setContent((current) => ({
        ...current,
        admissionEnquiries: current.admissionEnquiries.filter(
          (enquiry) => enquiry.id !== id,
        ),
      }));
    },
  };

  return (
    <SiteContentContext.Provider value={value}>
      {children}
    </SiteContentContext.Provider>
  );
};

export const useSiteContent = () => {
  const context = useContext(SiteContentContext);

  if (!context) {
    throw new Error("useSiteContent must be used inside SiteContentProvider");
  }

  return context;
};
