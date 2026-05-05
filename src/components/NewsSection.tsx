import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";
import { formatDisplayDate, useSiteContent } from "@/context/SiteContentContext";

const NewsSection = () => {
  const { newsItems } = useSiteContent();
  const publishedNews = newsItems
    .filter((item) => item.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <section className="section-padding bg-card">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            School Updates
          </p>
          <h2 className="mt-3 mb-4 text-3xl md:text-4xl text-foreground">
            Latest News Managed From Admin Portal
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Every announcement you publish from the admin panel will appear here
            automatically.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {publishedNews.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="rounded-3xl border border-border bg-background p-6 shadow-sm"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-accent/25 px-3 py-1 text-xs font-bold text-foreground">
                <CalendarDays size={14} />
                {formatDisplayDate(item.date)}
              </div>
              <h3 className="mt-4 text-xl text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {item.summary}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
