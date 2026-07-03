'use client';

import { Poem, periodInfo } from '@/data/poems';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { PoemReader } from './poem-reader';
import { BookOpen, Languages, Lightbulb, GitBranch, Telescope, CalendarDays, Library, Tag } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PoemDetailProps {
  poem: Poem;
}

const periodColors: Record<string, string> = {
  early: 'bg-amber-500/15 text-amber-800 dark:text-amber-200 border-amber-500/30',
  middle: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 border-emerald-500/30',
  late: 'bg-violet-500/15 text-violet-800 dark:text-violet-200 border-violet-500/30',
};

export function PoemDetail({ poem }: PoemDetailProps) {
  const period = periodInfo[poem.period];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className={cn('text-[10px] font-medium uppercase tracking-wider', periodColors[poem.period])}>
            {period.range} · {period.label}
          </Badge>
          <Badge variant="secondary" className="text-[10px] font-medium gap-1">
            <CalendarDays className="h-2.5 w-2.5" />
            <span className="tabular-nums">{poem.year}</span>
          </Badge>
          <Badge variant="secondary" className="text-[10px] font-medium gap-1">
            <Library className="h-2.5 w-2.5" />
            {poem.collectionZh}
          </Badge>
        </div>

        <div>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            {poem.titleZh}
          </h2>
          <p className="font-serif italic text-lg text-muted-foreground mt-1">
            {poem.title}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <Tag className="h-3 w-3 text-muted-foreground" />
          {poem.themesZh.map(theme => (
            <Badge key={theme} variant="outline" className="text-[10px] py-0.5">
              {theme}
            </Badge>
          ))}
        </div>

        <Separator className="bg-border/60" />

        <div className="ornament-divider text-xs">
          <span className="font-serif italic text-muted-foreground">❦</span>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="original" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 h-auto">
          <TabsTrigger value="original" className="gap-1.5 text-xs md:text-sm py-2">
            <BookOpen className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">原文</span>
          </TabsTrigger>
          <TabsTrigger value="translation" className="gap-1.5 text-xs md:text-sm py-2">
            <Languages className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">中譯</span>
          </TabsTrigger>
          <TabsTrigger value="appreciation" className="gap-1.5 text-xs md:text-sm py-2">
            <Lightbulb className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">賞析</span>
          </TabsTrigger>
          <TabsTrigger value="structure" className="gap-1.5 text-xs md:text-sm py-2">
            <GitBranch className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">結構</span>
          </TabsTrigger>
          <TabsTrigger value="deepdive" className="gap-1.5 text-xs md:text-sm py-2 col-span-2 md:col-span-1">
            <Telescope className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">深入探討</span>
          </TabsTrigger>
        </TabsList>

        {/* Original */}
        <TabsContent value="original" className="mt-6">
          <Card className="border-border/40 paper-bg">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div>
                  <CardTitle className="font-serif text-xl">原文 · Original</CardTitle>
                  <CardDescription className="font-serif italic">
                    {poem.title} ({poem.year})
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <PoemReader text={poem.original} title={poem.title} />
              <Separator className="bg-border/40" />
              <div className="poetry-text text-foreground/90 max-w-2xl mx-auto">
                {poem.original}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Translation */}
        <TabsContent value="translation" className="mt-6">
          <Card className="border-border/40">
            <CardHeader className="pb-3">
              <CardTitle className="font-serif text-xl">中譯 · Translation</CardTitle>
              <CardDescription className="font-serif italic">
                中文譯本 · {poem.titleZh}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="poetry-text-zh text-foreground/90 max-w-2xl mx-auto">
                {poem.translation}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Appreciation */}
        <TabsContent value="appreciation" className="mt-6">
          <Card className="border-border/40">
            <CardHeader className="pb-3">
              <CardTitle className="font-serif text-xl flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-accent-foreground" />
                解析與賞析
              </CardTitle>
              <CardDescription className="font-serif italic">
                Appreciation & Analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <p className="font-serif text-foreground/85 leading-loose drop-cap">
                  {poem.appreciation}
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Structure */}
        <TabsContent value="structure" className="mt-6">
          <Card className="border-border/40">
            <CardHeader className="pb-3">
              <CardTitle className="font-serif text-xl flex items-center gap-2">
                <GitBranch className="h-4 w-4 text-accent-foreground" />
                結構分析
              </CardTitle>
              <CardDescription className="font-serif italic">
                Structural Analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="font-serif text-foreground/85 leading-loose">
                {poem.structure}
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Deep Dive */}
        <TabsContent value="deepdive" className="mt-6">
          <Card className="border-border/40">
            <CardHeader className="pb-3">
              <CardTitle className="font-serif text-xl flex items-center gap-2">
                <Telescope className="h-4 w-4 text-accent-foreground" />
                深入探討
              </CardTitle>
              <CardDescription className="font-serif italic">
                In-Depth Exploration
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="font-serif text-foreground/85 leading-loose">
                {poem.deepDive}
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
