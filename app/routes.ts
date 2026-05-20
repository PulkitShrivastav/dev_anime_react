import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("pages/homepage.tsx"),
    route('app', 'pages/app.tsx'),
    route('forgot-password', 'pages/forgotPassword.tsx'),
    route('verify-email/:token', 'pages/verifypage.tsx'),
    route('change-password', 'pages/changePassword.tsx')
] satisfies RouteConfig;
