"use client";

import { useEffect, useMemo, useState } from "react";
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import DOMPurify from "dompurify";
import { format } from "date-fns";
import { readDocuments } from "@/app/firebase/config";
import LoadingSpiner from "@/app/components/LoadingSpiner";

/* ---------- local React Query client (scoped to this component) ---------- */
const localQueryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      gcTime: 10 * 60_000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

/* ---------- Firestore fetcher ---------- */
async function fetchContent() {
  const docs = await readDocuments("content");
  return (docs || [])
    .map((d) => ({
      ...d,
      createdAt:
        d?.createdAt instanceof Date
          ? d.createdAt
          : d?.createdAt?.seconds
            ? new Date(d.createdAt.seconds * 1000)
            : typeof d?.createdAt === "string"
              ? new Date(d.createdAt)
              : undefined,
    }))
    .sort((a, b) => {
      const da = a.createdAt ? +new Date(a.createdAt) : 0;
      const db = b.createdAt ? +new Date(b.createdAt) : 0;
      return db - da;
    });
}

/* ---------- Card (date → author → title link → short description) ---------- */
function Card({ item }) {
  const href =
    item.postType === "blog"
      ? `/blog/${item.slug}`
      : item.postType === "news"
        ? `/news/${item.slug}`
        : undefined;

  const dateStr = item.createdAt
    ? format(new Date(item.createdAt), "dd MMMM yyyy")
    : "";

  const raw = (item.shortDescription || item.content || "").trim();
  const excerpt = (() => {
    const clean = DOMPurify.sanitize(raw, {
      ALLOWED_TAGS: [],
      ALLOWED_ATTR: [],
    });
    return clean.length > 160 ? clean.slice(0, 160) + "…" : clean;
  })();

  return (
    <article className="border-orange-web bg-oxford-blue space-y-2 overflow-hidden rounded-2xl border shadow-xs transition-transform hover:scale-[1.02]">
      {item.coverImage && (
        <div className="">
          {href ? (
            <Link href={href}>
              <Image
                src={item.coverImage}
                alt={item.coverImageAlt || item.title}
                width={800}
                height={500}
                className="h-56 w-full rounded-t-xl object-cover"
              />
            </Link>
          ) : (
            <Image
              src={item.coverImage}
              alt={item.coverImageAlt || item.title}
              width={800}
              height={500}
              className="h-56 w-full rounded-xl object-cover"
            />
          )}
        </div>
      )}

      <div className="space-y-2 px-6 pt-2 pb-6">
        <p className="font-lato text-blue-gray text-sm">{dateStr}</p>
        {item.author && (
          <p className="font-lato text-blue-gray text-sm">
            Author {item.author}
          </p>
        )}

        <h3 className="font-lato text-orange-web hover:text-blue-gray text-lg leading-snug">
          {href ? <Link href={href}>{item.title}</Link> : item.title}
        </h3>

        <p className="font-lato text-blue-gray text-sm leading-6">{excerpt}</p>
      </div>
    </article>
  );
}

/* ---------- Main grid ---------- */
function GridCore() {
  const [filter, setFilter] = useState("all"); // 'all' | 'blog' | 'news'
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  // 6 on desktop, 3 on small screens
  useEffect(() => {
    const compute = () => setPageSize(window.innerWidth < 768 ? 3 : 6);
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  const {
    data: items = [],
    isLoading,
    isFetching,
    isError,
    error,
  } = useQuery({
    queryKey: ["content"],
    queryFn: fetchContent,
    keepPreviousData: true,
  });

  const filtered = useMemo(
    () =>
      filter === "all" ? items : items.filter((i) => i.postType === filter),
    [items, filter],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  useEffect(() => setPage(1), [filter, pageSize]);

  const pageSlice = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);

  const btnBase =
    "rounded-full px-4 py-2 font-lato transition-colors focus:outline-hidden disabled:opacity-60";
  const btnActive =
    "bg-orange-web text-oxford-blue hover:bg-blue-gray hover:text-white";
  const btnIdle =
    "bg-blue-gray text-white hover:bg-orange-web hover:text-oxford-blue";

  return (
    <section className="bg-oxford-blue min-h-screen w-full py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-h2 text-orange-web mb-8 md:text-4xl">
          Blogs & News
        </h2>

        {/* filters */}
        <div className="mb-8 flex gap-4">
          {["all", "blog", "news"].map((type) => (
            <button
              key={type}
              className={`${btnBase} ${filter === type ? btnActive : btnIdle}`}
              onClick={() => setFilter(type)}
            >
              {type === "all" ? "All" : type === "blog" ? "Blogs" : "News"}
            </button>
          ))}
        </div>

        {/* initial load */}
        {isLoading ? (
          <div className="grid place-items-center py-24">
            <LoadingSpiner />
          </div>
        ) : isError ? (
          <p className="font-lato px-4 py-8 text-center text-red-500">
            Failed to load content: {String(error?.message || "Unknown error")}
          </p>
        ) : pageSlice.length === 0 ? (
          <p className="font-lato text-h3 text-blue-gray px-4 py-8 text-center">
            There isn't any content to show currently.
          </p>
        ) : (
          <>
            <div className="relative">
              {/* overlay while refetching (keeps items visible) */}
              {isFetching && !isLoading && (
                <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center bg-black/20 backdrop-blur-[1px]">
                  <LoadingSpiner />
                </div>
              )}

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
                {pageSlice.map((item, index) => (
                  <Card key={index || item.slug} item={item} />
                ))}
              </div>
            </div>

            {/* pagination */}
            {totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-2">
                <button
                  className={`${btnBase} ${btnActive}`}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (n) => (
                    <button
                      key={n}
                      className={`${btnBase} ${n === page ? "bg-blue-gray text-white" : btnIdle} w-10`}
                      onClick={() => setPage(n)}
                    >
                      {n}
                    </button>
                  ),
                )}
                <button
                  className={`${btnBase} ${btnActive}`}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

/* ---------- Export: local provider wrapper ---------- */
export default function BlogsNewsGrid() {
  return (
    <QueryClientProvider client={localQueryClient}>
      <GridCore />
    </QueryClientProvider>
  );
}
