import type { ServicePageData } from "./serviceTypes";
import { pe } from "./pediatricEvaluation";
import { interventionalPages } from "./svc/interventional";
import { childPages } from "./svc/child";
import { adultPages } from "./svc/adult";
import { accessPages } from "./svc/access";

export const allServicePages: ServicePageData[] = [pe, ...interventionalPages, ...childPages, ...adultPages, ...accessPages];
export const serviceIndex: Record<string, ServicePageData> = Object.fromEntries(allServicePages.map((p) => [p.slug, p]));
