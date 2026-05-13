export const isPublicRoutes = ['/auth(.*)','/']

export const isBypassRoutes = [
    "/api/polar/webhook",
    "/api/inngest(.*)",
    "/convex(.*)",
];

export const isProtectedRoutes = ['/dashboard(.*)']