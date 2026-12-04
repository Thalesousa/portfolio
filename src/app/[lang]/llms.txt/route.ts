import { llmsResponse } from "@/content/llms";
import { getContent } from "@/content";
import { locales } from "@/i18n/config";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function GET(_req: Request, { params }: RouteContext<"/[lang]/llms.txt">) {
  return llmsResponse(getContent((await params).lang).lang);
}
