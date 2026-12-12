import { NextResponse } from "next/server";
import { jwtDecode } from "jwt-decode";

const PUBLIC_PATHS = ["/hcadmin/auth/", "/hcadmin/pending-approval"];

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const isPublic = PUBLIC_PATHS.some((path) => pathname.startsWith(path));
  if (isPublic) return NextResponse.next();

  const token = request.cookies.get("hc_auth_token")?.value;
  if (!token) {
    return NextResponse.redirect(new URL("/hcadmin/auth/login", request.url));
  }

  try {
    const { role, exp } = jwtDecode(token);
    if (!exp || exp * 1000 <= Date.now()) {
      return NextResponse.redirect(new URL("/hcadmin/auth/login", request.url));
    }
    if (role === "user") {
      return NextResponse.redirect(
        new URL("/hcadmin/pending-approval", request.url),
      );
    }
    if (!["admin", "superadmin"].includes(role)) {
      return NextResponse.redirect(new URL("/hcadmin/auth/login", request.url));
    }
    if (
      pathname.startsWith("/hcadmin/usermanagement") &&
      role !== "superadmin"
    ) {
      return NextResponse.redirect(new URL("/hcadmin", request.url));
    }
  } catch {
    return NextResponse.redirect(new URL("/hcadmin/auth/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/hcadmin", "/hcadmin/:path*"],
};
