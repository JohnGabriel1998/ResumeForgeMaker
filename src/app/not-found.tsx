import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-sm text-muted-foreground">404</p>
      <h1 className="text-2xl font-medium">This page does not exist</h1>
      <Button render={<Link href="/" />}>Back home</Button>
    </div>
  );
}
