import Dashboard from "@/components/Dashboard";
import { featured, hackathons } from "@/data/hackathons";

export default function Home() {
  return <Dashboard featured={featured} hackathons={hackathons} />;
}
