/**
 * Layout primitives. Import UI building blocks from here, not from scattered paths:
 *   import { Container, Section, Heading, Button } from "@/components/primitives";
 *
 * Client-only primitives (Modal, Drawer, Tabs, Accordion) are re-exported too;
 * they are "use client" modules, so importing them from server components is fine.
 */
export { Container } from "./container";
export { Section } from "./section";
export { Grid } from "./grid";
export { Heading, SectionHeading } from "./heading";
export { Icon, BrandIcon, type IconName, type BrandIconName } from "./icon";
export { Image } from "./image";
export { SmartLink, isExternalHref } from "./smart-link";
export { Modal } from "./modal";
export { Drawer } from "./drawer";

export { Button, buttonVariants } from "@/components/ui/button";
export { Badge, badgeVariants } from "@/components/ui/badge";
export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
export { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
export {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
