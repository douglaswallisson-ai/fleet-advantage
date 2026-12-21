import { createFileRoute } from "@tanstack/react-router";
import { NovaHome } from "@/components/novo/NovaHome";
import novaCss from "@/components/novo/nova-home.css?url";
import { localBusinessJsonLd, pageHead, softwareApplicationJsonLd } from "@/lib/site-config";

export const Route = createFileRoute("/")({
  component: NovaHome,
  head: () => {
    const base = pageHead({
      path: "/",
      title: "SS Telemática — Transformando dados em decisão",
      description:
        "Telemetria e gestão de frotas que mostram o que fazer, não só o que aconteceu. 12 anos de estrada, parte do grupo Modaxo.",
    });
    return {
      ...base,
      links: [
        ...(base.links ?? []),
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300..800;1,9..40,300..800&family=DM+Mono:wght@400;500&display=swap",
        },
        { rel: "stylesheet", href: novaCss },
        { rel: "preload", as: "video", href: "/novo/video/hero-principal.mp4" },
      ],
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationJsonLd()) },
        { type: "application/ld+json", children: JSON.stringify(localBusinessJsonLd()) },
      ],
    };
  },
});
