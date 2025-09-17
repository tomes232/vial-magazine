import * as React from "react";

/**
 * Self-contained previewable version for Codex/canvas
 * - No external shadcn imports so it renders here
 * - Provides tiny Card, CardContent, AspectRatio shims
 * - Default export is Demo so you see it immediately
 */

// --- Minimal shims (compatible API) ---
function Card({
  className = "",
  children,
}: React.PropsWithChildren<{ className?: string }>) {
  return (
    <div className={["rounded-2xl shadow-lg bg-white/0", className].join(" ")}>
      {children}
    </div>
  );
}

function CardContent({
  className = "",
  children,
}: React.PropsWithChildren<{ className?: string }>) {
  return <div className={["p-0", className].join(" ")}>{children}</div>;
}

function AspectRatio({
  ratio = 16 / 5,
  className = "",
  children,
}: {
  ratio?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const paddingTop = `${100 / ratio}%`;
  return (
    <div
      className={["relative w-full overflow-hidden", className].join(" ")}
      style={{ paddingTop }}
    >
      <div className="absolute inset-0">{children}</div>
    </div>
  );
}

// --- VialReleaseCard component ---
export type VialReleaseCardProps = {
  title: string;
  issueNumber?: string | number;
  releaseTitle?: string;
  imageUrl: string;
  className?: string;
};

export function VialReleaseCard({
  title,
  issueNumber,
  releaseTitle,
  imageUrl,
  className,
}: VialReleaseCardProps) {
  return (
    <Card
      className={[
        "relative overflow-hidden rounded-2xl border-0 bg-transparent shadow-lg",
        className ?? "",
      ].join(" ")}
    >
      <CardContent className="p-0">
        {/* Banner image with overlay anchored to bottom */}
        <div className="relative">
          <AspectRatio ratio={16 / 5} className="rounded-2xl">
            <img
              src={imageUrl}
              alt={title}
              className="h-full w-full rounded-2xl object-cover"
              loading="lazy"
            />

            {/* Frosted overlay bar, aligned to bottom of image */}
            <div className="absolute left-0 right-0 bottom-0 rounded-b-2xl bg-white/55 backdrop-blur-md shadow-md ring-1 ring-black/5">
              <div className="px-6 py-4">
                <h2 className="text-2xl font-semibold tracking-tight leading-none">
                  {title}
                </h2>
                <p className="mt-1 text-sm font-semibold tracking-wide text-black/70">
                  <span className="font-bold">VIAL</span>
                  {typeof issueNumber !== "undefined" && (
                    <>
                      {" "}
                      <span className="tabular-nums">
                        (Issue {issueNumber})
                      </span>
                    </>
                  )}
                  {releaseTitle && (
                    <>
                      {" "}
                      – <span className="italic">{releaseTitle}</span>
                    </>
                  )}
                </p>
              </div>
            </div>
          </AspectRatio>
        </div>
      </CardContent>
    </Card>
  );
}

// --- Example demo (default export so it renders here) ---
export default function Demo() {
  return (
    <div className="mx-auto max-w-5xl p-6">
      <VialReleaseCard
        title="Title"
        issueNumber={42}
        releaseTitle="Release Title"
        imageUrl="https://images.unsplash.com/photo-1550070881-a5d71eda5800?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w2NDI3NzN8MHwxfGFsbHwxMjV8fHx8fHwyfHwxNzIzNDM1Mjk4fA&ixlib=rb-4.0.3&q=80&w=1080"
      />
    </div>
  );
}
