'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import { poems, periodInfo } from '@/data/poems';
import { PoemList } from '@/components/poetry/poem-list';
import { PoemDetail } from '@/components/poetry/poem-detail';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Search, Menu, Moon, Sun, Feather } from 'lucide-react';
import { cn } from '@/lib/utils';

type PeriodFilter = 'all' | 'early' | 'middle' | 'late';

export default function Home() {
  const [selectedId, setSelectedId] = useState<string>(poems[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPeriod, setFilterPeriod] = useState<PeriodFilter>('all');
  const [isDark, setIsDark] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  // Initialize dark mode from system preference once on mount
  const toggleDark = useCallback(() => {
    setIsDark(prev => !prev);
  }, []);

  useEffect(() => {
    // Only run on client
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    // Subscribe to system changes
    const handler = (e: MediaQueryListEvent) => setIsDark(e.matches);
    mq.addEventListener('change', handler);
    // Apply current system preference without cascading render: set initial value via side effect on DOM
    if (mq.matches) {
      document.documentElement.classList.add('dark');
    }
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const selectedPoem = useMemo(
    () => poems.find(p => p.id === selectedId) ?? poems[0],
    [selectedId]
  );

  const filteredPoems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return poems;
    return poems.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.titleZh.includes(q) ||
      p.themesZh.some(t => t.includes(q)) ||
      p.collectionZh.includes(q) ||
      p.original.toLowerCase().includes(q) ||
      p.translation.includes(q)
    );
  }, [searchQuery]);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setMobileSheetOpen(false);
    // Scroll to top
    if (typeof window !== 'undefined') {
      const main = document.getElementById('poem-detail-main');
      main?.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const periodTabs: Array<{ key: PeriodFilter; label: string }> = [
    { key: 'all', label: '全部' },
    { key: 'early', label: '早期' },
    { key: 'middle', label: '中期' },
    { key: 'late', label: '晚期' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/75">
        <div className="flex h-16 items-center gap-3 px-4 md:px-6">
          {/* Mobile menu trigger */}
          <Sheet open={mobileSheetOpen} onOpenChange={setMobileSheetOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="開啟詩作選單"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[360px] p-0 flex flex-col">
              <SheetHeader className="px-4 py-3 border-b">
                <SheetTitle className="font-serif text-lg flex items-center gap-2">
                  <Feather className="h-4 w-4 text-primary" />
                  詩作選單
                </SheetTitle>
              </SheetHeader>
              <div className="p-3 border-b space-y-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="搜尋詩作、主題..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8 h-9 text-sm"
                  />
                </div>
                <div className="flex gap-1">
                  {periodTabs.map(tab => (
                    <button
                      key={tab.key}
                      onClick={() => setFilterPeriod(tab.key)}
                      className={cn(
                        'flex-1 text-xs py-1 rounded-md transition-colors',
                        filterPeriod === tab.key
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted hover:bg-muted/70 text-muted-foreground'
                      )}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex-1 overflow-hidden">
                <PoemList
                  poems={filteredPoems}
                  selectedId={selectedId}
                  onSelect={handleSelect}
                  filterPeriod={filterPeriod}
                />
              </div>
            </SheetContent>
          </Sheet>

          {/* Logo / Title */}
          <div className="flex items-center gap-2 min-w-0">
            <Feather className="h-5 w-5 text-primary shrink-0" />
            <div className="min-w-0">
              <h1 className="font-serif text-base md:text-lg font-semibold tracking-tight truncate">
                葉慈詩選互動學習
              </h1>
              <p className="text-[10px] md:text-xs text-muted-foreground font-serif italic truncate">
                W.B. Yeats Poetry · Interactive Study
              </p>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <span className="hidden md:inline-flex text-xs text-muted-foreground font-serif italic">
              {poems.length} 首精選詩作
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleDark}
              aria-label={isDark ? '切換至淺色模式' : '切換至深色模式'}
              className="h-9 w-9"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </header>

      {/* Main content - two columns on desktop */}
      <main className="flex-1 flex overflow-hidden">
        {/* Sidebar - desktop */}
        <aside className="hidden md:flex w-[300px] lg:w-[340px] flex-col border-r border-border/60 bg-sidebar/30">
          <div className="p-3 border-b border-border/40 space-y-2.5">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="搜尋詩作、主題、詩句..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 h-9 text-sm bg-background"
              />
            </div>
            <div className="flex gap-1">
              {periodTabs.map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setFilterPeriod(tab.key)}
                  className={cn(
                    'flex-1 text-xs py-1.5 rounded-md transition-colors font-medium',
                    filterPeriod === tab.key
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted hover:bg-muted/70 text-muted-foreground'
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            {filterPeriod !== 'all' && (
              <p className="text-[10px] text-muted-foreground italic font-serif px-1">
                {periodInfo[filterPeriod as 'early' | 'middle' | 'late'].label}
                ：{periodInfo[filterPeriod as 'early' | 'middle' | 'late'].description}
              </p>
            )}
          </div>
          <div className="flex-1 overflow-hidden">
            <PoemList
              poems={filteredPoems}
              selectedId={selectedId}
              onSelect={handleSelect}
              filterPeriod={filterPeriod}
            />
          </div>
        </aside>

        {/* Detail area */}
        <div
          id="poem-detail-main"
          className="flex-1 overflow-y-auto scroll-area-elegant"
        >
          <div className="max-w-4xl mx-auto px-4 md:px-8 lg:px-12 py-6 md:py-10">
            <PoemDetail poem={selectedPoem} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-border/60 bg-background/95 backdrop-blur">
        <div className="px-4 md:px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Feather className="h-3 w-3" />
            <span className="font-serif italic">
              W.B. Yeats (1865–1939) · 愛爾蘭詩人 · 1923 年諾貝爾文學獎
            </span>
          </div>
          <div className="font-serif italic">
            教育用途 · 詩作原文屬公共領域 · 解析為編譯心得
          </div>
        </div>
      </footer>
    </div>
  );
}
