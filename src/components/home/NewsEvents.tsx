import Link from "next/link";
import { ArrowRight, Calendar, MapPin, Newspaper } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { posts } from "@/data/blog";
import { events } from "@/data/events";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function NewsEvents() {
  const latestPosts = posts.slice(0, 3);
  const upcomingEvents = events.slice(0, 3);

  return (
    <section className="bg-gray-50 py-14">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Latest News" title="News & Updates" align="left" />
            <div className="mt-8 space-y-6">
              {latestPosts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`}>
                  <Card className="flex gap-4 p-4">
                    <PlaceholderImage
                      label={post.title}
                      icon={Newspaper}
                      seed={post.slug}
                      className="aspect-square w-24 shrink-0 rounded-xl"
                    />
                    <div>
                      <Badge tone="secondary">{post.category}</Badge>
                      <h3 className="mt-2 font-semibold text-primary-900">{post.title}</h3>
                      <p className="mt-1 text-xs text-gray-500">{formatDate(post.date)}</p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
            <Button href="/blog" variant="ghost" className="mt-6">
              Read More Stories
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div>
            <SectionHeading eyebrow="What's Next" title="Upcoming Events" align="left" />
            <div className="mt-8 space-y-4">
              {upcomingEvents.map((event) => {
                const date = new Date(event.date);
                const card = (
                  <Card
                    className={`flex gap-4 p-4${
                      event.registerUrl ? " transition-shadow hover:shadow-md" : ""
                    }`}
                  >
                    <div className="flex w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-primary-600 text-white">
                      <span className="text-xs font-medium uppercase">
                        {date.toLocaleDateString("en-US", { month: "short" })}
                      </span>
                      <span className="text-xl font-bold">{date.getDate()}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary-900">{event.title}</h3>
                      <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                        <Calendar className="h-3.5 w-3.5" /> {event.time}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-gray-500">
                        <MapPin className="h-3.5 w-3.5" /> {event.location}
                      </p>
                      {event.registerUrl && (
                        <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-secondary-600">
                          Register
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                        </p>
                      )}
                    </div>
                  </Card>
                );

                // Booking lives on the portal, which is a different host, so
                // this is a plain anchor rather than a Link — and the whole
                // card is the target, because "Register" alone is a small
                // thing to hit on a phone.
                return event.registerUrl ? (
                  <a key={event.slug} href={event.registerUrl} className="block">
                    {card}
                  </a>
                ) : (
                  <div key={event.slug}>{card}</div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
