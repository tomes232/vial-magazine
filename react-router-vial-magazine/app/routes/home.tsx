import { Link } from "react-router";
import { client } from "~/sanity/client";
import type { Route } from "./+types/home";
import type { SanityDocument } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { Gallery4, type Gallery4Props } from "../components/blocks/gallery4";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import Demo, {
  VialReleaseCard,
  type VialReleaseCardProps,
} from "~/components/releaseCard";

const POSTS_QUERY = `*[
  _type == "post"
  && defined(slug.current)
]|order(publishedAt desc)[0...10]{_id, title, slug, image, publishedAt}`;

const ISSUES_QUERY = `*[
  _type == "issue"
]|order(releaseDate desc){_id, title, name, coverImage, coverreleaseDate}`;

const { projectId, dataset } = client.config();
const urlFor = (source: SanityImageSource) =>
  projectId && dataset
    ? imageUrlBuilder({ projectId, dataset }).image(source)
    : null;

export async function loader() {
  const [posts, issues] = await Promise.all([
    client.fetch<SanityDocument[]>(POSTS_QUERY),
    client.fetch<SanityDocument[]>(ISSUES_QUERY),
  ]);
  return { posts, issues };
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Vial Magazine" },
    { name: "description", content: "Welcome to Vial Magazine!" },
  ];
}

export default function IndexPage({ loaderData }: Route.ComponentProps) {
  const { posts, issues } = loaderData;

  const demoData: Gallery4Props = {
    title: "Latest Posts",
    description: "Discover the latest articles and insights from our magazine.",
    items: posts.map((post) => ({
      id: post._id,
      title: post.title,
      description: new Date(post.publishedAt).toLocaleDateString(),
      href: `/post/${post.slug.current}`,
      image: post?.image
        ? urlFor(post.image)?.width(550).height(310).url()
        : null,
    })),
  };

  return (
    <div className="container mx-auto space-y-16">
      <Gallery4 {...demoData} />

      <section className="py-16">
        <div className="mb-8">
          <h2 className="text-3xl font-medium md:text-4xl lg:text-5xl mb-4">
            Latest Issues
          </h2>
          <p className="text-muted-foreground max-w-lg">
            Browse through our magazine issues, each packed with insights and
            stories.
          </p>
          {issues.map((issue) => (
            <VialReleaseCard
              key={issue._id}
              title={issue.title}
              issueNumber={issue.name}
              imageUrl={
                issue?.coverImage
                  ? (urlFor(issue.coverImage)?.width(550).height(310).url() ??
                    "")
                  : ""
              }
              className="hover:scale-[1.02] transition-transform"
            />
          ))}
        </div>
      </section>
    </div>
  );
}
