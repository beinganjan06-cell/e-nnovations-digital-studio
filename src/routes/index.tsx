import { createFileRoute } from "@tanstack/react-router";
import { Site } from "@/components/Site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "e-nnovations IT Solutions | Build Smarter Infrastructure" },
      { name: "description", content: "Bengaluru-based end-to-end IT infrastructure partner: computing, networking, cybersecurity, software, consulting, audit and cloud." },
    ],
  }),
  component: Site,
});
