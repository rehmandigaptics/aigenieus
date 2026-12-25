"use client";

/** GitHub Pages can't resize images, so each one is served as it is, from the site's sub-path. */
export default function pagesImageLoader({ src }: { src: string }) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
}
