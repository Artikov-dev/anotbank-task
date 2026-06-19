import { Card, CardFooter, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function SkeletonCard() {
  return (
    <Card className="group relative overflow-hidden border-border/50 flex flex-col h-full">
      <div className="aspect-square bg-slate-50 flex items-center justify-center p-4 shrink-0">
        <Skeleton className="w-full h-full rounded-md" />
      </div>
      <CardHeader className="p-4 pb-2 flex-grow">
        <div className="flex justify-between items-start gap-2">
          <div className="w-full">
            <Skeleton className="h-5 w-16 mb-2 rounded-full" />
            <Skeleton className="h-6 w-3/4" />
          </div>
          <Skeleton className="h-6 w-16" />
        </div>
        <div className="mt-2 space-y-1">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </CardHeader>
      
      <CardFooter className="p-4 pt-4 mt-auto">
        <Skeleton className="h-10 w-full rounded-md" />
      </CardFooter>
    </Card>
  );
}
