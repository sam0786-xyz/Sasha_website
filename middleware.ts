import { NextResponse, type NextRequest } from "next/server";
import { isLang, langHref, pathLangs, splitLang } from "@/lib/copy";

const COOKIE = "sasha_lang";

// Each language has its own address (/ar/jobs). The page itself lives once, at the English path:
// this rewrites to it and passes the language on, so <html lang/dir> is right on first paint.
export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const { lang, path } = splitLang(url.pathname);

  // Old "?lang=ar" links, and anything search engines saved, move permanently to the new address.
  const param = url.searchParams.get("lang");
  if (param !== null) {
    url.searchParams.delete("lang");
    url.pathname = langHref(path, isLang(param) ? param : lang);
    return NextResponse.redirect(url, 308);
  }

  // Not every page is written in Hinglish: langHref points those to Hindi.
  if (!pathLangs(path).includes(lang)) {
    url.pathname = langHref(path, lang);
    return NextResponse.redirect(url);
  }

  // The portal and the API have no translated versions.
  if (lang !== "en" && /^\/(ops|api)(\/|$)/.test(path)) {
    url.pathname = path;
    return NextResponse.redirect(url);
  }

  const headers = new Headers(req.headers);
  headers.set("x-site-lang", lang);
  if (lang === "en") return NextResponse.next({ request: { headers } });

  url.pathname = path;
  const res = NextResponse.rewrite(url, { request: { headers } });
  // Remembered so the English page can offer this language again next time.
  if (req.cookies.get(COOKIE)?.value !== lang) {
    res.cookies.set(COOKIE, lang, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  }
  return res;
}

export const config = {
  matcher: ["/((?!api|ops|_next|.*\\..*).*)"],
};
