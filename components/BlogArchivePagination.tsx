import Link from 'next/link';
import { BLOG_PAGE_SIZE } from '@/lib/blog';

export const BLOG_ARCHIVE_PAGE_SIZE = BLOG_PAGE_SIZE;

export function getArchivePageNumber(value?: string): number {
  const parsed = Number.parseInt(value ?? '1', 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

type Props = {
  basePath: string;
  currentPage: number;
  totalPages: number;
};

export default function BlogArchivePagination({ basePath, currentPage, totalPages }: Props) {
  if (totalPages <= 1) return null;

  const hrefFor = (page: number) => page === 1 ? basePath : `${basePath}?page=${page}`;
  const visiblePages = [...new Set([1, currentPage - 1, currentPage, currentPage + 1, totalPages])]
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b);

  return (
    <nav aria-label="Archive pagination" className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-gold/10 pt-5">
      {currentPage > 1 ? (
        <Link href={hrefFor(currentPage - 1)} className="rounded-lg border border-gold/20 px-4 py-2 text-sm text-bone hover:border-gold hover:text-gold">← Previous</Link>
      ) : (
        <span aria-disabled="true" className="rounded-lg border border-gold/20 px-4 py-2 text-sm text-bone opacity-40">← Previous</span>
      )}

      <div className="flex flex-wrap items-center gap-2">
        {visiblePages.map((page, index) => (
          <span key={page} className="contents">
            {index > 0 && visiblePages[index - 1] !== page - 1 && <span aria-hidden="true" className="px-1 text-slate-soft">…</span>}
            <Link
              href={hrefFor(page)}
              aria-current={page === currentPage ? 'page' : undefined}
              className={`grid h-9 min-w-9 place-items-center rounded-lg border px-3 text-sm ${page === currentPage ? 'border-gold bg-gold/10 text-gold' : 'border-gold/15 text-bone/70 hover:border-gold hover:text-gold'}`}
            >
              {page}
            </Link>
          </span>
        ))}
      </div>

      {currentPage < totalPages ? (
        <Link href={hrefFor(currentPage + 1)} className="rounded-lg border border-gold/20 px-4 py-2 text-sm text-bone hover:border-gold hover:text-gold">Next →</Link>
      ) : (
        <span aria-disabled="true" className="rounded-lg border border-gold/20 px-4 py-2 text-sm text-bone opacity-40">Next →</span>
      )}
    </nav>
  );
}
