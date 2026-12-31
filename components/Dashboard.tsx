import type { EventItem } from "@/data/events";
import Countdown from "@/components/Countdown";
import EventList from "@/components/EventList";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Register from "@/components/Register";

export default function Dashboard({
  featuredEvent,
  events,
}: {
  featuredEvent: EventItem;
  events: EventItem[];
}) {
  return (
    <div id="top" className="flex min-h-svh w-full flex-col">
      <Nav />

      <main className="flex-1 px-5 pt-6 pb-16 sm:px-8 sm:pt-10 lg:px-12 lg:pt-12">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-14 lg:gap-20">
          <Countdown event={featuredEvent} />
          <Hero event={featuredEvent} />
          <Register event={featuredEvent} />
          <EventList items={events} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
