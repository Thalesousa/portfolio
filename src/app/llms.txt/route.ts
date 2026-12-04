import { llmsResponse } from "@/content/llms";
import { defaultLocale } from "@/i18n/config";

/** /llms.txt em pt-BR. As outras línguas ficam em /en/llms.txt e /es/llms.txt. */
export const dynamic = "force-static";

export function GET() {
  return llmsResponse(defaultLocale);
}
