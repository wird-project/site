import type { ReactNode } from 'react';
import { DirectionProvider } from '@/components/ui/direction';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

type View = 'lines' | 'scroll' | 'page';
type Props = { dir: 'ltr' | 'rtl'; label: string; names: Record<View, string>; children: ReactNode } & Partial<Record<View, ReactNode>>;

const views: View[] = ['lines', 'scroll', 'page'];

export default function ReadingViews({ dir, label, names, children, ...screens }: Props) {
  return (
    <DirectionProvider direction={dir}>
      <Tabs defaultValue="lines" className="grid items-center gap-[clamp(32px,6vw,96px)] min-[701px]:grid-cols-2">
        <div className="max-[700px]:text-center">
          {children}
          <TabsList
            aria-label={label}
            className="mt-8 rounded-full bg-white/15 p-1 backdrop-blur-md group-data-horizontal/tabs:h-auto max-[700px]:mx-auto"
          >
            {views.map((v) => (
              <TabsTrigger
                key={v}
                value={v}
                className="h-11 flex-none rounded-full px-[22px] text-base font-semibold text-white hover:text-white data-active:bg-white data-active:text-phone dark:text-white dark:data-active:bg-white dark:data-active:text-phone"
              >
                {names[v]}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        {views.map((v) => (
          <TabsContent key={v} value={v} className="justify-self-center">
            {screens[v]}
          </TabsContent>
        ))}
      </Tabs>
    </DirectionProvider>
  );
}
