import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/i18n/config";

/**
 * pt-BR é servido sem prefixo: "/" e "/projetos" viram internamente "/pt-BR" e
 * "/pt-BR/projetos". Quem acessar "/pt-BR/..." é redirecionado para a URL sem prefixo,
 * para não existirem duas URLs com o mesmo conteúdo. /en e /es passam direto.
 */
export function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const first = pathname.split("/")[1] ?? "";

  if (first === defaultLocale) {
    const rest = pathname.slice(defaultLocale.length + 1) || "/";
    return NextResponse.redirect(new URL(`${rest}${search}`, req.url), 308);
  }

  if (isLocale(first)) return NextResponse.next();

  return NextResponse.rewrite(new URL(`/${defaultLocale}${pathname === "/" ? "" : pathname}${search}`, req.url));
}

export const config = {
  // Ignora arquivos (robots.txt, sitemap.xml, llms.txt, imagens...), internos do Next e API.
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
