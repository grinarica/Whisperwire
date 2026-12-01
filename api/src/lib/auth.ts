import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { client } from "../db/database";
import { admin, username } from "better-auth/plugins";
import { ac, userRole, moderatorRole, adminRole } from "./permissions";
import { openAPI } from "better-auth/plugins";

export const auth = betterAuth({
    database: mongodbAdapter(client.db()),
    trustedOrigins: ["http://localhost:5173"],
    emailAndPassword: {
        enabled: true,
    },
    plugins: [
        username({
            minUsernameLength: 4,
            maxUsernameLength: 30,
        }),
        admin({
            ac,
            roles: {
                user: userRole,
                moderator: moderatorRole,
                admin: adminRole,
            },
            defaultRole: "user",
            adminRoles: ["admin"],
        }),
        openAPI()
    ],
    advanced: {
        disableCSRFCheck: true, // dev only, remove before production
    },
});