import { HomeMonograph } from "@/components/book/HomeMonograph";
import { getFeaturedProjects } from "@/data/projects";

export default function HomePage() {
  const featured = getFeaturedProjects();
  return <HomeMonograph projects={featured} />;
}
