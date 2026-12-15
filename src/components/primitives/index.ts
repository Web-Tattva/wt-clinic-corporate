/**
 * Layout primitives. Import UI building blocks from here, not from scattered paths:
 *   import { Container, Section, Heading, Button } from "@/components/primitives";
 *
 * Client-only primitives (Modal, Drawer, Tabs, Accordion) are NOT re-exported here:
 * a server component that imports this barrel would pull every "use client" module it
 * re-exports into that page's browser bundle (Radix Dialog alone is ~120 KB raw), even
 * when unused. Import them from their own files when you need them:
 *   import { Modal } from "@/components/primitives/modal";
 *   import { Tabs, TabsList, ... } from "@/components/ui/tabs";
 */
export { Container } from "./container";
export { Section } from "./section";
export { Grid } from "./grid";
export { Heading, SectionHeading } from "./heading";
export { Icon, BrandIcon, type IconName, type BrandIconName } from "./icon";
export { Image } from "./image";
export { SmartLink, isExternalHref } from "./smart-link";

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
