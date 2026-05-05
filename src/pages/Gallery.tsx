import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { formatDisplayDate, useSiteContent } from "@/context/SiteContentContext";

const programSections = [
  {
    id: "academic-programs",
    title: "Academic Programs",
    description:
      "Classroom learning, science discovery, reading practice, and daily academic growth.",
    categories: ["Academic Program", "Academics", "School Life"],
    accent: "from-primary/15 via-accent/10 to-transparent",
  },
  {
    id: "creative-programs",
    title: "Creative Programs",
    description:
      "Art, music, storytelling, and joyful hands-on creative activities for children.",
    categories: ["Creative Program", "Activities"],
    accent: "from-secondary/15 via-accent/10 to-transparent",
  },
  {
    id: "sports-programs",
    title: "Sports Programs",
    description:
      "Sports day moments, movement sessions, teamwork, and active play programs.",
    categories: ["Sports Program", "Sports"],
    accent: "from-accent/20 via-primary/10 to-transparent",
  },
  {
    id: "festival-programs",
    title: "Festival Programs",
    description:
      "Celebrations, cultural events, assemblies, and special school traditions.",
    categories: ["Festival Program", "Festivals", "Events"],
    accent: "from-primary/10 via-secondary/10 to-transparent",
  },
  {
    id: "campus-programs",
    title: "Campus Programs",
    description:
      "Library, computer lab, and facility-based learning experiences across the campus.",
    categories: ["Campus Program", "Facilities"],
    accent: "from-secondary/15 via-primary/10 to-transparent",
  },
];

const Gallery = () => {
  const { galleryItems } = useSiteContent();
  const sections = programSections.map((section) => ({
    ...section,
    items: galleryItems.filter((item) => section.categories.includes(item.category)),
  }));

  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="section-padding">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="mb-6 text-center text-4xl md:text-5xl font-heading text-gradient">
              Gallery
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-center text-muted-foreground">
              The gallery is now arranged into different program sections so users
              can easily explore academics, sports, festivals, creativity, and campus life.
            </p>
          </motion.div>

          <div className="mb-12 flex flex-wrap justify-center gap-3">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {section.title}
              </a>
            ))}
          </div>

          <div className="space-y-12">
            {sections.map((section, sectionIndex) => (
              <section
                key={section.id}
                id={section.id}
                className={`rounded-[2rem] border border-border bg-gradient-to-br ${section.accent} p-6 md:p-8`}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: sectionIndex * 0.05 }}
                  className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
                >
                  <div className="max-w-2xl">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
                      Program Section
                    </p>
                    <h2 className="mt-3 text-3xl font-heading text-foreground">
                      {section.title}
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {section.description}
                    </p>
                  </div>
                  <div className="rounded-full bg-card px-4 py-2 text-sm font-semibold text-muted-foreground">
                    {section.items.length} photos
                  </div>
                </motion.div>

                {section.items.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-border bg-card/70 p-8 text-center">
                    <p className="font-semibold text-foreground">
                      No photos added yet
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      This section will show photos when they are added from the admin portal.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {section.items.map((item, index) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, scale: 0.96 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          width={800}
                          height={600}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-foreground/85 via-foreground/20 to-transparent p-4">
                          <div className="translate-y-3 text-background transition-transform group-hover:translate-y-0">
                            <p className="text-lg font-heading">{item.title}</p>
                            <p className="mt-1 text-xs text-background/80">
                              {formatDisplayDate(item.createdAt)}
                            </p>
                            <p className="mt-2 text-sm text-background/90">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Gallery;
