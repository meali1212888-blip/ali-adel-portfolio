import Portfolio from "@/components/Portfolio";
import { projects } from "@/lib/projects";

export default function Page() {
  return <Portfolio projects={projects} />;
}
