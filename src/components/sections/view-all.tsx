import { Button, SmartLink } from "@/components/primitives";

import type { ViewAllLink } from "./types";

export function ViewAll({ link }: { link?: ViewAllLink }) {
  if (!link) return null;
  return (
    <div className="mt-10 flex justify-center">
      <Button asChild variant="outline" size="lg" className="h-12">
        <SmartLink href={link.href}>{link.label}</SmartLink>
      </Button>
    </div>
  );
}
