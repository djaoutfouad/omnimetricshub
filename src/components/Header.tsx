import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { CurrencySymbol } from '../types';
import { TOOLS_DATA } from '../data/tools';
import { ARTICLES_DATA } from '../data/articles';
import { Search, CheckCircle, ArrowUpRight, Calculator, BookOpen, X } from 'lucide-react';
import { Logo } from './Logo';

interface Props {
  currency: CurrencySymbol;
  onCurrencyChange: (c: CurrencySymbol) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onReset: () => void;
  onOpenContact: () => void;
}

export const Header: React.FC<Props> = ({
  currency,
  onCurrencyChange,
  searchQuery,
  onSearchChange,
  onReset,
  onOpenContact,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchingTools = useMemo(() => {
    if (!normalizedQuery) return [];
    return TOOLS_DATA.filter(
      (tool) =>
        tool.name.toLowerCase().includes(normalizedQuery) ||
        tool.fullTitle.toLowerCase().includes(normalizedQuery) ||
        tool.description.toLowerCase().includes(normalizedQuery) ||
        tool.category.toLowerCase().includes(normalizedQuery) ||
        tool.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
    ).slice(0, 6);
  }, [normalizedQuery]);

  const matchingArticles = useMemo(() => {
    if (!normalizedQuery) return [];
    return ARTICLES_DATA.filter(
      (article) =>
        article.title.toLowerCase().includes(normalizedQuery) ||
        article.snippet.toLowerCase().includes(normalizedQuery) ||
        article.category.toLowerCase().includes(normalizedQuery)
    ).slice(0, 6);
  }, [normalizedQuery]);

  const totalMatches = matchingTools.length + matchingArticles.length;
  const showDropdown = isSearchOpen && normalizedQuery.length > 0;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setIsSearchOpen(false);
  }, [location.pathname]);

  const handleSelectResult = (targetPath: string) => {
    setIsSearchOpen(false);
    onSearchChange('');
    navigate(targetPath);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setIsSearchOpen(false);
      return;
    }
    if (e.key === 'Enter' && normalizedQuery.length > 0) {
      e.preventDefault();
      if (matchingTools.length > 0) {
        handleSelectResult(`/tools/${matchingTools[0].slug}/`);
      } else if (matchingArticles.length > 0) {
        handleSelectResult(`/blog/${matchingArticles[0].slug || matchingArticles[0].id}/`);
      }
    }
  };

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-30 transition-all">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-1.5 sm:gap-3">
        {/* LOGO */}
        <div
          className="cursor-pointer select-none group shrink-0"
          onClick={onReset}
        >
          <Logo size="md" idPrefix="header-" />
        </div>

        {/* 2026 BADGE */}
        <div className="hidden xl:flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 shrink-0">
          <CheckCircle className="w-3.5 h-3.5 text-emerald-700" />
          Updated for 2026 Financial & Business Models
        </div>

        {/* PRIMARY NAV LINKS */}
        <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-1 text-xs font-bold text-slate-700 shrink-0">
          <Link
            to="/calculators/"
            className="px-2.5 py-1.5 rounded-xl hover:bg-slate-100 hover:text-slate-900 transition"
          >
            Calculators
          </Link>
          <Link
            to="/blog/"
            className="px-2.5 py-1.5 rounded-xl hover:bg-slate-100 hover:text-slate-900 transition"
          >
            Guides & Blog
          </Link>
          <Link
            to="/methodology/"
            className="px-2.5 py-1.5 rounded-xl hover:bg-slate-100 hover:text-slate-900 transition hidden lg:inline"
          >
            Methodology
          </Link>
        </nav>

        {/* GLOBAL SEARCH BAR (Works on every page for both calculators & guides) */}
        <div ref={searchContainerRef} className="relative flex-1 min-w-0 max-w-xs mx-0.5 sm:mx-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-600 absolute left-2.5 sm:left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              id="header-search"
              aria-label="Search calculators and guides"
              aria-expanded={showDropdown}
              aria-controls="header-search-results"
              autoComplete="off"
              value={searchQuery}
              onFocus={() => setIsSearchOpen(true)}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setIsSearchOpen(true);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Search tools & guides..."
              className="w-full min-w-0 pl-7 sm:pl-9 pr-7 py-1 sm:py-1.5 bg-slate-100 text-[11px] sm:text-xs rounded-full border-0 focus:ring-2 focus:ring-emerald-700 outline-none text-slate-900 font-medium transition placeholder:text-slate-600"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  setIsSearchOpen(false);
                }}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 p-0.5 rounded-full transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Search Results Dropdown */}
          {showDropdown && (
            <div
              id="header-search-results"
              role="region"
              aria-label="Search results"
              className="absolute left-0 right-0 sm:left-auto sm:right-0 sm:w-96 mt-2 bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden z-50 max-h-[75vh] overflow-y-auto"
            >
              {totalMatches === 0 ? (
                <div className="p-4 text-center text-xs text-slate-600 space-y-2">
                  <p className="font-semibold text-slate-700">
                    No calculators or guides found for &ldquo;{searchQuery.trim()}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onSearchChange('');
                      setIsSearchOpen(false);
                    }}
                    className="text-emerald-700 font-bold hover:underline cursor-pointer"
                  >
                    Clear search
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {matchingTools.length > 0 && (
                    <div className="p-2">
                      <div className="px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                        <Calculator className="w-3 h-3 text-emerald-600" />
                        <span>Calculators ({matchingTools.length})</span>
                      </div>
                      <ul className="space-y-0.5">
                        {matchingTools.map((tool) => (
                          <li key={tool.id}>
                            <button
                              type="button"
                              onClick={() => handleSelectResult(`/tools/${tool.slug}/`)}
                              className="w-full text-left px-2.5 py-2 rounded-xl hover:bg-emerald-50/70 transition flex items-start justify-between gap-2 cursor-pointer group"
                            >
                              <div className="min-w-0">
                                <div className="text-xs font-bold text-slate-900 group-hover:text-emerald-800 truncate">
                                  {tool.name}
                                </div>
                                <div className="text-[10.5px] text-slate-500 truncate">
                                  {tool.category}
                                </div>
                              </div>
                              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-700 shrink-0 mt-0.5" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {matchingArticles.length > 0 && (
                    <div className="p-2">
                      <div className="px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                        <BookOpen className="w-3 h-3 text-indigo-600" />
                        <span>Guides &amp; Articles ({matchingArticles.length})</span>
                      </div>
                      <ul className="space-y-0.5">
                        {matchingArticles.map((article) => (
                          <li key={article.id}>
                            <button
                              type="button"
                              onClick={() =>
                                handleSelectResult(`/blog/${article.slug || article.id}/`)
                              }
                              className="w-full text-left px-2.5 py-2 rounded-xl hover:bg-indigo-50/70 transition flex items-start justify-between gap-2 cursor-pointer group"
                            >
                              <div className="min-w-0">
                                <div className="text-xs font-bold text-slate-900 group-hover:text-indigo-800 line-clamp-1">
                                  {article.title}
                                </div>
                                <div className="text-[10.5px] text-slate-500 truncate">
                                  {article.category}
                                </div>
                              </div>
                              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-700 shrink-0 mt-0.5" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* CURRENCY & CTA */}
        <div className="flex items-center gap-1 sm:gap-2 text-xs font-semibold text-slate-700 shrink-0">
          {/* Currency Selector */}
          <select
            value={currency}
            onChange={(e) => onCurrencyChange(e.target.value as CurrencySymbol)}
            className="bg-slate-100 hover:bg-slate-200/90 rounded-lg sm:rounded-xl py-1 sm:py-1.5 px-1.5 sm:px-2.5 border border-slate-200/60 cursor-pointer outline-none font-bold text-slate-800 text-[11px] sm:text-xs transition shrink-0"
            title="Select currency symbol (amounts are not converted)"
            aria-label="Select currency symbol (amounts are not converted)"
          >
            <option value="$">$ USD</option>
            <option value="€">€ EUR</option>
            <option value="£">£ GBP</option>
            <option value="C$">C$ CAD</option>
            <option value="A$">A$ AUD</option>
            <option value="¥">¥ JPY</option>
            <option value="₹">₹ INR</option>
          </select>

          {/* Contact Button */}
          <button
            type="button"
            onClick={onOpenContact}
            aria-label="Contact OmniMetrics Hub"
            className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs transition shadow-xs flex items-center gap-1 cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span>Contact</span>
            <ArrowUpRight className="w-3 h-3 hidden sm:inline" />
          </button>
        </div>
      </div>
    </header>
  );
};
