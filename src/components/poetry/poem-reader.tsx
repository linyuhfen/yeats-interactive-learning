'use client';

import { useState, useMemo, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { useSpeech } from '@/hooks/use-speech';
import { Play, Pause, Square, Volume2, Gauge } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PoemReaderProps {
  text: string;
  title: string;
  className?: string;
}

export function PoemReader({ text, title, className }: PoemReaderProps) {
  const [rate, setRate] = useState(0.82);
  const [showControls, setShowControls] = useState(false);

  const { isSpeaking, isPaused, isSupported, speak, pause, resume, stop } = useSpeech({
    onEnd: () => {
      setShowControls(false);
    },
  });

  const handlePlay = useCallback(() => {
    if (isPaused) {
      resume();
    } else {
      // Re-speak from the beginning if not currently speaking, or resume
      speak(text, { rate });
    }
    setShowControls(true);
  }, [isPaused, speak, resume, text, rate]);

  const handlePause = useCallback(() => {
    pause();
  }, [pause]);

  const handleStop = useCallback(() => {
    stop();
    setShowControls(false);
  }, [stop]);

  const handleRateChange = useCallback((value: number[]) => {
    const newRate = value[0];
    setRate(newRate);
    // If currently speaking, restart with new rate
    if (isSpeaking && !isPaused) {
      speak(text, { rate: newRate });
    }
  }, [isSpeaking, isPaused, speak, text]);

  if (!isSupported) {
    return (
      <div className={cn('rounded-md bg-muted/40 p-3 text-xs text-muted-foreground', className)}>
        <Volume2 className="inline-block h-3.5 w-3.5 mr-1.5 -mt-0.5" />
        您的瀏覽器不支援語音朗讀功能。建議使用 Chrome、Edge 或 Safari 瀏覽器以獲得最佳體驗。
      </div>
    );
  }

  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      {!isSpeaking && (
        <Button
          size="sm"
          variant="default"
          onClick={handlePlay}
          className="gap-1.5"
          aria-label={`朗讀：${title}`}
        >
          <Play className="h-3.5 w-3.5" />
          朗讀詩作
        </Button>
      )}

      {isSpeaking && !isPaused && (
        <Button size="sm" variant="secondary" onClick={handlePause} className="gap-1.5">
          <Pause className="h-3.5 w-3.5" />
          暫停
        </Button>
      )}

      {isSpeaking && isPaused && (
        <Button size="sm" variant="default" onClick={handlePlay} className="gap-1.5">
          <Play className="h-3.5 w-3.5" />
          繼續
        </Button>
      )}

      {isSpeaking && (
        <Button size="sm" variant="ghost" onClick={handleStop} className="gap-1.5">
          <Square className="h-3.5 w-3.5" />
          停止
        </Button>
      )}

      {(showControls || isSpeaking) && (
        <div className="flex items-center gap-2 min-w-[160px]">
          <Gauge className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
          <Label htmlFor={`rate-${title}`} className="sr-only">朗讀速度</Label>
          <Slider
            id={`rate-${title}`}
            value={[rate]}
            onValueChange={handleRateChange}
            min={0.5}
            max={1.2}
            step={0.02}
            className="flex-1"
          />
          <span className="text-xs text-muted-foreground tabular-nums w-9">
            {rate.toFixed(2)}x
          </span>
        </div>
      )}

      {!isSpeaking && (
        <span className="text-xs text-muted-foreground">
          <Volume2 className="inline-block h-3.5 w-3.5 mr-1 -mt-0.5" />
          以英文朗讀原詩
        </span>
      )}
    </div>
  );
}
