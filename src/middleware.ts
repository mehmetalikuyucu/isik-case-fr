import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  const accessToken = req.cookies.get("accessToken")?.value;
  const refreshToken = req.cookies.get("refreshToken")?.value;

    if (!accessToken && !refreshToken) {
        console.log("No access token and no refresh token");
        return NextResponse.redirect(new URL("/auth", req.url));
    }
    
    if (!accessToken && refreshToken) {
        console.log("No access token but refresh token exists");
        console.log("Refreshing token...",process.env.NEXT_PUBLIC_BASE_URL);
        console.log("Refresh Token:", refreshToken);
        const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/auth/refresh-token`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            mode: "cors",
            body: JSON.stringify({ refreshToken: refreshToken }),
        });

        if (res.ok) {
            const data = await res.json();
            console.log("Refresh response:", data);
            
            const setCookieHeader = res.headers.get('set-cookie');
            
            if (data.accessToken) {
                const response = NextResponse.next();
                
                response.cookies.set("accessToken", data.accessToken, { 
                    httpOnly: true, 
                    path: '/', 
                    sameSite: 'strict',
                    maxAge: 15 * 60 
                });
                
                console.log("Access token set in middleware cookie");
                return response;
            }
            
            return NextResponse.next();
        } else {
            console.log("Refresh token failed, redirecting to login");
            return NextResponse.redirect(new URL("/auth", req.url));
        }
    }


  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*"]
};