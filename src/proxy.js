import { NextResponse } from "next/server";

// This function can be marked `async` if using `await` inside
export function proxy(request) {
  // const pastUrl = new URL(request.url);

  // const age = pastUrl.searchParams.get("age");

  // let url;
  // if (age > 20) {
  //   url = new URL("/products", request.url);
  // }else {
  //   url = new URL("/users", request.url);
  // }

  // return NextResponse.redirect(url);
}

// Alternatively, you can use a default export:
// export default function proxy(request) { ... }

export const config = {
  matcher: "/about",
};
