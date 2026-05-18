import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("pages/login-signup.tsx"),
    route('app', 'pages/app.tsx'),
    route('forgot-password', 'pages/forgotPassword.tsx')
] satisfies RouteConfig;
