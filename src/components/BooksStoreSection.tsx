import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  MessageCircle,
} from 'lucide-react';
import { BOOKS, WINWRITE_BRAND } from '../data/winwriteData';
import { trackSeoEvent } from '../utils/analytics';

export function BooksStoreSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const book = BOOKS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + BOOKS.length) % BOOKS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % BOOKS.length);
  };

  const buildOrderWhatsAppUrl = () => {
    const msg = `Hello Saad, I read the 2–3 page demo PDF of "${book.title}" and would like to order the complete book (PKR ${book.priceDigitalPkr.toLocaleString()}).`;
    return `${WINWRITE_BRAND.whatsappHref}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section
      id="books"
      className="py-12 sm:py-16 lg:py-20 bg-soft-warm border-b border-orange-100/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bold Minimal Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-orange-600 mb-1">
              Startup Growth Playbooks · Best Ebooks for New Entrepreneurs
            </p>
            <h2
              className="font-display font-extrabold text-3xl sm:text-5xl text-slate-950 tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Preview Demo PDFs. Order Full Books.
            </h2>
          </div>

          <span className="font-mono-tabular text-xs font-bold text-slate-500">
            0{activeIndex + 1} / 0{BOOKS.length}
          </span>
        </motion.div>

        {/* Single-Book Showcase Card */}
        <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
          <div className={`h-1.5 w-full ${book.accentBar}`} />

          <AnimatePresence mode="wait">
            <motion.article
              key={book.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              {/* Left Cover (Clicking opens 2–3 Page Demo PDF in New Tab) */}
              <div className="lg:col-span-5 bg-slate-50 p-6 sm:p-8 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-100">
                <a
                  href={book.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open 2 to 3 page demo PDF of ${book.title} in a new tab`}
                  className="w-full max-w-[220px] sm:max-w-[260px] aspect-[3/4] rounded-xl overflow-hidden shadow-lg border border-slate-200 bg-white block hover:scale-[1.02] transition-transform"
                >
                  <img
                    src={book.coverUrl}
                    alt={`${book.title} by ${book.author} – Book Cover`}
                    title={`${book.title} (PKR ${book.priceDigitalPkr.toLocaleString()})`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </a>
              </div>

              {/* Right Details: Clear 2–3 Page Demo Note & Single PDF New-Tab Link */}
              <div className="lg:col-span-7 p-5 sm:p-8 lg:p-10 flex flex-col justify-between space-y-5">
                <div className="space-y-3.5">
                  <div className="text-xs font-semibold text-slate-500">
                    <span className="text-orange-600">{book.category}</span> &middot;{' '}
                    {book.pages ? `Complete Book: ${book.pages} Pages` : 'Complete Digital Edition'}
                  </div>

                  <h3 className="font-display font-extrabold text-2xl sm:text-4xl text-slate-950 leading-tight">
                    {book.title}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-600 max-w-lg">
                    {book.description}
                  </p>

                  {/* Explicit 2–3 Page Demo Notice */}
                  <div className="p-4 rounded-xl bg-orange-50/70 border border-orange-200/80 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-950">
                      <FileText className="w-4 h-4 text-orange-600 shrink-0" />
                      <span>Sample Demo PDF Notice (2–3 Pages Only)</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      The PDF link below opens a <strong className="font-semibold">2–3 page demo preview</strong>{' '}
                      in a new browser tab—not the complete book. To order{' '}
                      {book.pages ? `the full ${book.pages}-page edition` : 'the complete edition'}, message
                      us on WhatsApp ({WINWRITE_BRAND.phoneDisplay}).
                    </p>
                  </div>

                  <div className="flex flex-wrap items-baseline gap-3 pt-1">
                    <span className="font-display font-extrabold text-2xl sm:text-3xl font-mono-tabular text-orange-600">
                      PKR {book.priceDigitalPkr.toLocaleString()}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      Full Book Edition
                    </span>
                  </div>
                </div>

                {/* Clean 2-Button Action Row: Open & Download PDF (New Tab) + Order Full Book */}
                <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-100">
                  <a
                    href={book.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Open and download ${book.title} 2-3 Page Demo PDF`}
                    onClick={() =>
                      trackSeoEvent('view_book_demo_pdf', {
                        book_title: book.title,
                        source: 'books_store_section',
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-slate-950 hover:bg-orange-600 text-xs sm:text-sm font-semibold text-white transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open &amp; Download PDF (2–3 Page Demo)</span>
                  </a>

                  <a
                    href={buildOrderWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Order full edition of ${book.title} via WhatsApp`}
                    onClick={() =>
                      trackSeoEvent('whatsapp_order_click', {
                        item: book.title,
                        price_pkr: book.priceDigitalPkr,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-xs sm:text-sm font-semibold text-white transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Order Complete Book</span>
                  </a>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>

          {/* Bottom Bar: 4-Book Switcher + Bottom-Right Arrows */}
          <div className="px-5 sm:px-8 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {BOOKS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    idx === activeIndex
                      ? 'bg-orange-600 text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-orange-300'
                  }`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous book"
                className="w-9 h-9 rounded-lg bg-white border border-slate-200 hover:border-orange-400 text-slate-800 flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next book"
                className="w-9 h-9 rounded-lg bg-white border border-slate-200 hover:border-orange-400 text-slate-800 flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
