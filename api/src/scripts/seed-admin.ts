import { auth } from "../lib/auth";
import { client } from "../db/database";

async function main() {
    const result = await auth.api.createUser({
        body: {
            email: "admin@example.com",
            password: "123456789",
            name: "Admin",
            role: "admin",
            data: { username: "admin" },
        },
    });

    console.log("Admin created:", result.user.id);
    await client.close();
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});