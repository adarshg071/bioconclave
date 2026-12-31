import Dashboard from "@/components/Dashboard";
import { events, featuredEvent } from "@/data/events";

export default function Home() {
  return <Dashboard featuredEvent={featuredEvent} events={events} />;
}
