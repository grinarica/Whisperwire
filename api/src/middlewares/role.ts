import { createMiddleware } from "hono/factory";
import { auth } from "../lib/auth";

type Env = {
    Variables: {
        session: typeof auth.$Infer.Session | null;
    };
};

export const requireRole = (...allowedRoles: string[]) =>
    createMiddleware<Env>(async (c, next) => {
        const session = c.get("session");

        if (!session) {
            return c.json({ message: "You are not logged in!" }, 401);
        }

        const userRoles = (session.user.role ?? "user")
            .split(",")
            .map((r) => r.trim());

        const allowed = userRoles.some((r) => allowedRoles.includes(r));

        if (!allowed) {
            return c.json({ message: "You do not have permission to do this." }, 403);
        }

        await next();
    });