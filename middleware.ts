import { NextRequest, NextResponse } from "next/server";

const publicRoutes = ["/", "/signup", "/login"];

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const token = request.cookies.get("token");

    const isPublicRoute = publicRoutes.includes(pathname);

    if(token && isPublicRoute){
        return NextResponse.redirect(new URL("/chat", request.url));
    }

    if(!token && !isPublicRoute){
        return NextResponse.redirect(new URL("/login", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/",
        "/signup",
        "/login",
        "/chat"
    ]
};