import { ChangeEvent, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Bell,
  BookImage,
  FileText,
  Globe,
  Image,
  ImagePlus,
  Inbox,
  LogOut,
  PencilLine,
  Plus,
  Trash2,
} from "lucide-react";
import logo from "@/assets/logo.png";
import {
  AdmissionEnquiry,
  ContactMessage,
  formatDisplayDate,
  GalleryItem,
  HeroSlide,
  NewsItem,
  useSiteContent,
} from "@/context/SiteContentContext";

const sidebarItems = [
  { icon: Globe, label: "Website Overview" },
  { icon: Image, label: "Hero Slides" },
  { icon: BookImage, label: "Gallery Manager" },
  { icon: Bell, label: "News Manager" },
  { icon: Inbox, label: "Contact Messages" },
  { icon: FileText, label: "Admission Enquiries" },
];

const createId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const heroFormDefaults = {
  title: "",
  sub: "",
  imageUrl: "",
};

const galleryFormDefaults = {
  title: "",
  category: "Academic Program",
  description: "",
  imageUrl: "",
};

const newsFormDefaults = {
  title: "",
  summary: "",
  date: new Date().toISOString().slice(0, 10),
  published: true,
};

const toDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read the selected image"));
    reader.readAsDataURL(file);
  });

const AdminPanel = () => {
  const {
    heroSlides,
    galleryItems,
    newsItems,
    contactMessages,
    admissionEnquiries,
    addHeroSlide,
    updateHeroSlide,
    deleteHeroSlide,
    addGalleryItem,
    updateGalleryItem,
    deleteGalleryItem,
    addNewsItem,
    updateNewsItem,
    deleteNewsItem,
    deleteContactMessage,
    deleteAdmissionEnquiry,
  } = useSiteContent();
  const [active, setActive] = useState("Website Overview");
  const [heroForm, setHeroForm] = useState(heroFormDefaults);
  const [galleryForm, setGalleryForm] = useState(galleryFormDefaults);
  const [newsForm, setNewsForm] = useState(newsFormDefaults);
  const [heroFile, setHeroFile] = useState<File | null>(null);
  const [galleryFile, setGalleryFile] = useState<File | null>(null);
  const [heroEditId, setHeroEditId] = useState<string | null>(null);
  const [galleryEditId, setGalleryEditId] = useState<string | null>(null);
  const [newsEditId, setNewsEditId] = useState<string | null>(null);

  const publishedNewsCount = newsItems.filter((item) => item.published).length;

  const handleHeroFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    setHeroFile(event.target.files?.[0] ?? null);
  };

  const handleGalleryFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    setGalleryFile(event.target.files?.[0] ?? null);
  };

  const resetHeroForm = () => {
    setHeroForm(heroFormDefaults);
    setHeroFile(null);
    setHeroEditId(null);
  };

  const resetGalleryForm = () => {
    setGalleryForm(galleryFormDefaults);
    setGalleryFile(null);
    setGalleryEditId(null);
  };

  const resetNewsForm = () => {
    setNewsForm(newsFormDefaults);
    setNewsEditId(null);
  };

  const handleHeroSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const currentItem = heroSlides.find((item) => item.id === heroEditId);
    let image = heroForm.imageUrl.trim() || currentItem?.image || "";

    if (heroFile) {
      image = await toDataUrl(heroFile);
    }

    if (!image) {
      return;
    }

    const payload: HeroSlide = {
      id: heroEditId ?? createId("hero"),
      title: heroForm.title.trim(),
      sub: heroForm.sub.trim(),
      image,
    };

    if (heroEditId) {
      updateHeroSlide(heroEditId, payload);
    } else {
      addHeroSlide(payload);
    }

    resetHeroForm();
  };

  const handleGallerySubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const currentItem = galleryItems.find((item) => item.id === galleryEditId);
    let image = galleryForm.imageUrl.trim() || currentItem?.image || "";

    if (galleryFile) {
      image = await toDataUrl(galleryFile);
    }

    if (!image) {
      return;
    }

    const payload: GalleryItem = {
      id: galleryEditId ?? createId("gallery"),
      title: galleryForm.title.trim(),
      category: galleryForm.category,
      description: galleryForm.description.trim(),
      image,
      createdAt: currentItem?.createdAt ?? new Date().toISOString().slice(0, 10),
    };

    if (galleryEditId) {
      updateGalleryItem(galleryEditId, payload);
    } else {
      addGalleryItem(payload);
    }

    resetGalleryForm();
  };

  const handleNewsSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const payload: NewsItem = {
      id: newsEditId ?? createId("news"),
      title: newsForm.title.trim(),
      summary: newsForm.summary.trim(),
      date: newsForm.date,
      published: newsForm.published,
    };

    if (newsEditId) {
      updateNewsItem(newsEditId, payload);
    } else {
      addNewsItem(payload);
    }

    resetNewsForm();
  };

  const startGalleryEdit = (item: GalleryItem) => {
    setActive("Gallery Manager");
    setGalleryEditId(item.id);
    setGalleryForm({
      title: item.title,
      category: item.category,
      description: item.description,
      imageUrl: item.image.startsWith("data:") ? "" : item.image,
    });
    setGalleryFile(null);
  };

  const startHeroEdit = (item: HeroSlide) => {
    setActive("Hero Slides");
    setHeroEditId(item.id);
    setHeroForm({
      title: item.title,
      sub: item.sub,
      imageUrl: item.image.startsWith("data:") ? "" : item.image,
    });
    setHeroFile(null);
  };

  const startNewsEdit = (item: NewsItem) => {
    setActive("News Manager");
    setNewsEditId(item.id);
    setNewsForm({
      title: item.title,
      summary: item.summary,
      date: item.date,
      published: item.published,
    });
  };

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden w-64 flex-col border-r border-border bg-card p-4 md:flex">
        <div className="mb-8 flex items-center gap-3">
          <img src={logo} alt="Logo" width={32} height={32} />
          <span className="font-heading text-sm text-primary">Admin Panel</span>
        </div>
        <nav className="flex-1 space-y-1">
          {sidebarItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setActive(item.label)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                active === item.label
                  ? "gradient-primary text-primary-foreground"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </nav>
        <Link
          to="/"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-destructive hover:bg-muted"
        >
          <LogOut size={18} /> Logout
        </Link>
      </aside>

      <main className="flex-1 p-6 md:p-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="mb-8">
            <h1 className="font-heading text-2xl text-foreground">{active}</h1>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              Manage the homepage hero slider, gallery photos, news, and contact
              messages from one place.
            </p>
          </div>

          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {[
              {
                label: "Hero Slides",
                value: String(heroSlides.length),
                change: "Shown on home page",
              },
              {
                label: "Gallery Photos",
                value: String(galleryItems.length),
                change: "Live on gallery page",
              },
              {
                label: "Published News",
                value: String(publishedNewsCount),
                change: "Visible on home page",
              },
              {
                label: "Contact Messages",
                value: String(contactMessages.length),
                change: "Sent from contact page",
              },
              {
                label: "Admissions",
                value: String(admissionEnquiries.length),
                change: "Submitted from apply page",
              },
              {
                label: "Admin Control",
                value: "100%",
                change: "Website content managed here",
              },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-border bg-card p-4">
                <p className="text-sm text-muted-foreground">{item.label}</p>
                <p className="text-2xl font-heading text-foreground">{item.value}</p>
                <p className="text-xs text-secondary">{item.change}</p>
              </div>
            ))}
          </div>

          {active === "Website Overview" && (
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="rounded-xl border border-border bg-card p-6">
                <h2 className="mb-4 font-heading text-lg text-foreground">
                  Website Content Status
                </h2>
                <div className="space-y-4">
                  <div className="rounded-xl bg-muted/50 p-4">
                    <p className="text-sm font-semibold text-foreground">
                      Home page hero slider
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Add, edit, or delete homepage banner slides from the Hero
                      Slides tab. Images, titles, and subtitles all come from admin now.
                    </p>
                  </div>
                  <div className="rounded-xl bg-muted/50 p-4">
                    <p className="text-sm font-semibold text-foreground">
                      Gallery page
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Add photos using image upload or image URL from the Gallery
                      Manager tab, including category groups like festivals and sports.
                      New photos appear on the public gallery page automatically.
                    </p>
                  </div>
                  <div className="rounded-xl bg-muted/50 p-4">
                    <p className="text-sm font-semibold text-foreground">
                      Home page news
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Publish updates from the News Manager tab. Published items
                      appear in the home page news section.
                    </p>
                  </div>
                  <div className="rounded-xl bg-muted/50 p-4">
                    <p className="text-sm font-semibold text-foreground">
                      Admission enquiries
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Every enquiry submitted on the apply page is stored in the
                      admin portal for follow-up.
                    </p>
                  </div>
                  <div className="rounded-xl bg-muted/50 p-4">
                    <p className="text-sm font-semibold text-foreground">
                      Current admin workflow
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Hero slides, gallery, news, contact messages, and admission
                      enquiries are now handled centrally through this admin portal.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-6">
                <h2 className="mb-4 font-heading text-lg text-foreground">
                  Recent Published News
                </h2>
                <div className="space-y-4">
                  {newsItems
                    .filter((item) => item.published)
                    .slice(0, 3)
                    .map((item) => (
                      <div
                        key={item.id}
                        className="border-b border-border pb-3 last:border-0 last:pb-0"
                      >
                        <p className="text-sm font-semibold text-foreground">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {formatDisplayDate(item.date)}
                        </p>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {active === "Hero Slides" && (
            <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
              <form
                onSubmit={handleHeroSubmit}
                className="rounded-xl border border-border bg-card p-6"
              >
                <div className="mb-6 flex items-center justify-between gap-3">
                  <h2 className="font-heading text-lg text-foreground">
                    {heroEditId ? "Edit Hero Slide" : "Add Hero Slide"}
                  </h2>
                  <button
                    type="button"
                    onClick={resetHeroForm}
                    className="text-sm font-semibold text-muted-foreground hover:text-foreground"
                  >
                    Clear
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-foreground">
                      Slide title
                    </label>
                    <input
                      required
                      value={heroForm.title}
                      onChange={(event) =>
                        setHeroForm((current) => ({
                          ...current,
                          title: event.target.value,
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-input bg-background px-4 py-2 outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Welcome to AK Kids School"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-foreground">
                      Subtitle
                    </label>
                    <textarea
                      required
                      value={heroForm.sub}
                      onChange={(event) =>
                        setHeroForm((current) => ({
                          ...current,
                          sub: event.target.value,
                        }))
                      }
                      className="mt-1 min-h-28 w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Where childhood dreams bloom into reality"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-foreground">
                      Slide image URL
                    </label>
                    <input
                      value={heroForm.imageUrl}
                      onChange={(event) =>
                        setHeroForm((current) => ({
                          ...current,
                          imageUrl: event.target.value,
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-input bg-background px-4 py-2 outline-none focus:ring-2 focus:ring-ring"
                      placeholder="https://example.com/hero.jpg"
                    />
                    <p className="mt-1 text-xs text-muted-foreground">
                      Use an image URL or upload an image file below.
                    </p>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-foreground">
                      Upload slide image
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleHeroFileChange}
                      className="mt-1 block w-full text-sm text-muted-foreground file:mr-4 file:rounded-full file:border-0 file:bg-accent file:px-4 file:py-2 file:font-bold file:text-foreground"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg gradient-primary px-4 py-2 text-sm font-bold text-primary-foreground"
                  >
                    {heroEditId ? <PencilLine size={16} /> : <ImagePlus size={16} />}
                    {heroEditId ? "Update Slide" : "Add Slide"}
                  </button>
                </div>
              </form>

              <div className="rounded-xl border border-border bg-card p-6">
                <div className="mb-6 flex items-center justify-between gap-3">
                  <h2 className="font-heading text-lg text-foreground">
                    Hero Slides
                  </h2>
                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold text-muted-foreground">
                    {heroSlides.length} slides
                  </span>
                </div>

                <div className="space-y-4">
                  {heroSlides.map((item) => (
                    <div
                      key={item.id}
                      className="grid gap-4 rounded-2xl border border-border p-4 md:grid-cols-[144px_1fr]"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-28 w-full rounded-xl object-cover"
                      />
                      <div>
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="font-semibold text-foreground">
                              {item.title}
                            </p>
                            <p className="mt-2 text-sm text-muted-foreground">
                              {item.sub}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => startHeroEdit(item)}
                              className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-2 text-xs font-bold text-foreground hover:bg-muted"
                            >
                              <PencilLine size={14} />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteHeroSlide(item.id)}
                              className="inline-flex items-center gap-1 rounded-lg border border-destructive/30 px-3 py-2 text-xs font-bold text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 size={14} />
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {active === "Gallery Manager" && (
            <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
              <form
                onSubmit={handleGallerySubmit}
                className="rounded-xl border border-border bg-card p-6"
              >
                <div className="mb-6 flex items-center justify-between gap-3">
                  <h2 className="font-heading text-lg text-foreground">
                    {galleryEditId ? "Edit Gallery Photo" : "Add Gallery Photo"}
                  </h2>
                  <button
                    type="button"
                    onClick={resetGalleryForm}
                    className="text-sm font-semibold text-muted-foreground hover:text-foreground"
                  >
                    Clear
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-foreground">
                      Photo title
                    </label>
                    <input
                      required
                      value={galleryForm.title}
                      onChange={(event) =>
                        setGalleryForm((current) => ({
                          ...current,
                          title: event.target.value,
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-input bg-background px-4 py-2 outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Annual day celebration"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-foreground">
                      Category
                    </label>
                    <select
                      value={galleryForm.category}
                      onChange={(event) =>
                        setGalleryForm((current) => ({
                          ...current,
                          category: event.target.value,
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-input bg-background px-4 py-2 outline-none focus:ring-2 focus:ring-ring"
                    >
                      {[
                        "Academic Program",
                        "Creative Program",
                        "Sports Program",
                        "Festival Program",
                        "Campus Program",
                      ].map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-foreground">
                      Description
                    </label>
                    <textarea
                      required
                      value={galleryForm.description}
                      onChange={(event) =>
                        setGalleryForm((current) => ({
                          ...current,
                          description: event.target.value,
                        }))
                      }
                      className="mt-1 min-h-28 w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Short description shown on the gallery page"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-foreground">
                      Image URL
                    </label>
                    <input
                      value={galleryForm.imageUrl}
                      onChange={(event) =>
                        setGalleryForm((current) => ({
                          ...current,
                          imageUrl: event.target.value,
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-input bg-background px-4 py-2 outline-none focus:ring-2 focus:ring-ring"
                      placeholder="https://example.com/photo.jpg"
                    />
                    <p className="mt-1 text-xs text-muted-foreground">
                      Use an image URL or upload a photo file below.
                    </p>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-foreground">
                      Upload photo
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleGalleryFileChange}
                      className="mt-1 block w-full text-sm text-muted-foreground file:mr-4 file:rounded-full file:border-0 file:bg-accent file:px-4 file:py-2 file:font-bold file:text-foreground"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg gradient-primary px-4 py-2 text-sm font-bold text-primary-foreground"
                  >
                    {galleryEditId ? <PencilLine size={16} /> : <ImagePlus size={16} />}
                    {galleryEditId ? "Update Photo" : "Add Photo"}
                  </button>
                </div>
              </form>

              <div className="rounded-xl border border-border bg-card p-6">
                <div className="mb-6 flex items-center justify-between gap-3">
                  <h2 className="font-heading text-lg text-foreground">
                    Gallery Items
                  </h2>
                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold text-muted-foreground">
                    {galleryItems.length} photos
                  </span>
                </div>

                <div className="space-y-4">
                  {galleryItems.map((item) => (
                    <div
                      key={item.id}
                      className="grid gap-4 rounded-2xl border border-border p-4 md:grid-cols-[112px_1fr]"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-28 w-full rounded-xl object-cover"
                      />
                      <div>
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="font-semibold text-foreground">
                              {item.title}
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                              Added on {formatDisplayDate(item.createdAt)}
                            </p>
                            <p className="mt-1 text-xs font-semibold text-primary">
                              {item.category}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => startGalleryEdit(item)}
                              className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-2 text-xs font-bold text-foreground hover:bg-muted"
                            >
                              <PencilLine size={14} />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteGalleryItem(item.id)}
                              className="inline-flex items-center gap-1 rounded-lg border border-destructive/30 px-3 py-2 text-xs font-bold text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 size={14} />
                              Delete
                            </button>
                          </div>
                        </div>
                        <p className="mt-3 text-sm text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {active === "News Manager" && (
            <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
              <form
                onSubmit={handleNewsSubmit}
                className="rounded-xl border border-border bg-card p-6"
              >
                <div className="mb-6 flex items-center justify-between gap-3">
                  <h2 className="font-heading text-lg text-foreground">
                    {newsEditId ? "Edit News Item" : "Add News Item"}
                  </h2>
                  <button
                    type="button"
                    onClick={resetNewsForm}
                    className="text-sm font-semibold text-muted-foreground hover:text-foreground"
                  >
                    Clear
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-foreground">
                      News title
                    </label>
                    <input
                      required
                      value={newsForm.title}
                      onChange={(event) =>
                        setNewsForm((current) => ({
                          ...current,
                          title: event.target.value,
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-input bg-background px-4 py-2 outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Admissions open for 2026-27"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-foreground">
                      Summary
                    </label>
                    <textarea
                      required
                      value={newsForm.summary}
                      onChange={(event) =>
                        setNewsForm((current) => ({
                          ...current,
                          summary: event.target.value,
                        }))
                      }
                      className="mt-1 min-h-28 w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Short news description for the website"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-foreground">
                      Date
                    </label>
                    <input
                      type="date"
                      required
                      value={newsForm.date}
                      onChange={(event) =>
                        setNewsForm((current) => ({
                          ...current,
                          date: event.target.value,
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-input bg-background px-4 py-2 outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>

                  <label className="flex items-center gap-3 rounded-xl border border-border px-4 py-3">
                    <input
                      type="checkbox"
                      checked={newsForm.published}
                      onChange={(event) =>
                        setNewsForm((current) => ({
                          ...current,
                          published: event.target.checked,
                        }))
                      }
                    />
                    <span className="text-sm font-semibold text-foreground">
                      Publish this news on the home page
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg gradient-primary px-4 py-2 text-sm font-bold text-primary-foreground"
                  >
                    {newsEditId ? <PencilLine size={16} /> : <Plus size={16} />}
                    {newsEditId ? "Update News" : "Add News"}
                  </button>
                </div>
              </form>

              <div className="rounded-xl border border-border bg-card p-6">
                <div className="mb-6 flex items-center justify-between gap-3">
                  <h2 className="font-heading text-lg text-foreground">
                    News Items
                  </h2>
                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold text-muted-foreground">
                    {newsItems.length} saved
                  </span>
                </div>

                <div className="space-y-4">
                  {newsItems.map((item) => (
                    <div key={item.id} className="rounded-2xl border border-border p-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-semibold text-foreground">
                              {item.title}
                            </p>
                            <span
                              className={`rounded-full px-2 py-1 text-[11px] font-bold ${
                                item.published
                                  ? "bg-secondary/20 text-secondary"
                                  : "bg-muted text-muted-foreground"
                              }`}
                            >
                              {item.published ? "Published" : "Draft"}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {formatDisplayDate(item.date)}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => startNewsEdit(item)}
                            className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-2 text-xs font-bold text-foreground hover:bg-muted"
                          >
                            <PencilLine size={14} />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteNewsItem(item.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-destructive/30 px-3 py-2 text-xs font-bold text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 size={14} />
                            Delete
                          </button>
                        </div>
                      </div>
                      <p className="mt-3 text-sm text-muted-foreground">
                        {item.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {active === "Contact Messages" && (
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="mb-6 flex items-center justify-between gap-3">
                <h2 className="font-heading text-lg text-foreground">
                  Messages From Contact Page
                </h2>
                <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold text-muted-foreground">
                  {contactMessages.length} received
                </span>
              </div>

              <div className="space-y-4">
                {contactMessages.length === 0 && (
                  <div className="rounded-2xl border border-dashed border-border p-8 text-center">
                    <p className="font-semibold text-foreground">
                      No messages yet
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      When a user submits the contact form, it will appear here in the admin portal.
                    </p>
                  </div>
                )}

                {contactMessages.map((message) => (
                  <ContactMessageCard
                    key={message.id}
                    message={message}
                    onDelete={() => deleteContactMessage(message.id)}
                  />
                ))}
              </div>
            </div>
          )}

          {active === "Admission Enquiries" && (
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="mb-6 flex items-center justify-between gap-3">
                <h2 className="font-heading text-lg text-foreground">
                  Admission Enquiries
                </h2>
                <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold text-muted-foreground">
                  {admissionEnquiries.length} received
                </span>
              </div>

              <div className="space-y-4">
                {admissionEnquiries.length === 0 && (
                  <div className="rounded-2xl border border-dashed border-border p-8 text-center">
                    <p className="font-semibold text-foreground">
                      No admission enquiries yet
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      When a user submits the apply form, it will appear here in the admin portal.
                    </p>
                  </div>
                )}

                {admissionEnquiries.map((enquiry) => (
                  <AdmissionEnquiryCard
                    key={enquiry.id}
                    enquiry={enquiry}
                    onDelete={() => deleteAdmissionEnquiry(enquiry.id)}
                  />
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
};

const ContactMessageCard = ({
  message,
  onDelete,
}: {
  message: ContactMessage;
  onDelete: () => void;
}) => (
  <div className="rounded-2xl border border-border p-4">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <p className="font-semibold text-foreground">{message.name}</p>
        <p className="mt-1 text-sm text-muted-foreground">{message.email}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {new Date(message.submittedAt).toLocaleString("en-IN")}
        </p>
      </div>
      <button
        type="button"
        onClick={onDelete}
        className="inline-flex items-center gap-1 rounded-lg border border-destructive/30 px-3 py-2 text-xs font-bold text-destructive hover:bg-destructive/10"
      >
        <Trash2 size={14} />
        Delete
      </button>
    </div>
    <p className="mt-4 text-sm leading-6 text-muted-foreground">
      {message.message}
    </p>
  </div>
);

const AdmissionEnquiryCard = ({
  enquiry,
  onDelete,
}: {
  enquiry: AdmissionEnquiry;
  onDelete: () => void;
}) => (
  <div className="rounded-2xl border border-border p-4">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <p className="font-semibold text-foreground">{enquiry.studentName}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Parent: {enquiry.parentName}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">{enquiry.email}</p>
        <p className="mt-1 text-sm text-muted-foreground">{enquiry.phone}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {new Date(enquiry.submittedAt).toLocaleString("en-IN")}
        </p>
      </div>
      <button
        type="button"
        onClick={onDelete}
        className="inline-flex items-center gap-1 rounded-lg border border-destructive/30 px-3 py-2 text-xs font-bold text-destructive hover:bg-destructive/10"
      >
        <Trash2 size={14} />
        Delete
      </button>
    </div>
    <div className="mt-4 grid gap-3 md:grid-cols-2">
      <div className="rounded-xl bg-muted/50 p-3">
        <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
          Applying Class
        </p>
        <p className="mt-1 text-sm text-foreground">{enquiry.applyingClass}</p>
      </div>
      <div className="rounded-xl bg-muted/50 p-3">
        <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
          Academic Year
        </p>
        <p className="mt-1 text-sm text-foreground">{enquiry.academicYear}</p>
      </div>
    </div>
    {enquiry.notes && (
      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        {enquiry.notes}
      </p>
    )}
  </div>
);

export default AdminPanel;
