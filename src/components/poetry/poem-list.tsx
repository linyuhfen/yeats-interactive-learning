'use client';

import { useMemo } from 'react';
import { Poem, periodInfo } from '@/data/poems';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Calendar } from 'lucide-react';

interface PoemListProps {
  poems: Poem[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  filterPeriod: 'all' | 'early' | 'middle' | 'late';
}

const periodColors: Record<string, string> = {
  early: 'bg-amber-500/15 text-amber-800 dark:text-amber-200 border-amber-500/30',
  middle: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 border-emerald-500/30',
  late: 'bg-violet-500/15 text-violet-800 dark:text-violet-200 border-violet-500/30',
};

export function PoemList({ poems, selectedId, onSelect, filterPeriod }: PoemListProps) {
  const groupedPoems = useMemo(() => {
    const groups: Record<string, Poem[]> = {};
    poems.forEach(poem => {
      if (filterPeriod !== 'all' && poem.period !== filterPeriod) return;
      if (!groups[poem.period]) groups[poem.period] = [];
      groups[poem.period].push(poem);
    });
    // Sort each group by year
    Object.keys(groups).forEach(k => {
      groups[k].sort((a, b) => a.year - b.year);
    });
    return groups;
  }, [poems, filterPeriod]);

  const periodOrder: Array<'early' | 'middle' | 'late'> = ['early', 'middle', 'late'];

  return (
    <ScrollArea className="h-full scroll-area-elegant">
      <div className="space-y-6 p-1">
        {periodOrder.map(period => {
          const group = groupedPoems[period];
          if (!group || group.length === 0) return null;
          const info = periodInfo[period];
          return (
            <div key={period} className="space-y-2">
              <div className="px-2 py-1.5 sticky top-0 bg-background/95 backdrop-blur-sm z-10 border-b">
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className={cn('text-[10px] font-medium uppercase tracking-wider', periodColors[period])}
                  >
                    {info.range}
                  </Badge>
                  <h3 className="text-xs font-semibold text-foreground/80">{info.label}</h3>
                </div>
              </div>
              <div className="space-y-0.5">
                {group.map(poem => (
                  <button
                    key={poem.id}
                    onClick={() => onSelect(poem.id)}
                    className={cn(
                      'w-full text-left px-3 py-2.5 rounded-md transition-all duration-200 group',
                      'hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      selectedId === poem.id
                        ? 'bg-primary/10 ring-1 ring-primary/30'
                        : 'bg-transparent'
                    )}
                  >
                    <div className="flex items-start gap-2">
                      <BookOpen
                        className={cn(
                          'h-3.5 w-3.5 mt-0.5 shrink-0 transition-colors',
                          selectedId === poem.id
                            ? 'text-primary'
                            : 'text-muted-foreground group-hover:text-foreground/70'
                        )}
                      />
                      <div className="flex-1 min-w-0">
                        <div className={cn(
                          'font-serif text-sm leading-snug',
                          selectedId === poem.id ? 'text-primary font-semibold' : 'text-foreground/90'
                        )}>
                          {poem.titleZh}
                        </div>
                        <div className="text-[11px] text-muted-foreground font-serif italic truncate mt-0.5">
                          {poem.title}
                        </div>
                        <div className="flex items-center gap-1 mt-1 text-[10px] text-muted-foreground">
                          <Calendar className="h-2.5 w-2.5" />
                          <span className="tabular-nums">{poem.year}</span>
                          <span className="text-muted-foreground/40">·</span>
                          <span className="truncate">{poem.collectionZh}</span>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </ScrollArea>
  );
}
