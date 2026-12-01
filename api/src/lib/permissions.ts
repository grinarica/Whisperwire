import { createAccessControl } from "better-auth/plugins/access";
import { defaultStatements, adminAc } from "better-auth/plugins/admin/access";

export const ac = createAccessControl(defaultStatements);

// Regular user: no admin permissions
export const userRole = ac.newRole({
    user: [],
    session: [],
});

// Moderator: can view and ban users, view and revoke sessions
export const moderatorRole = ac.newRole({
    user: ["list", "ban"],
    session: ["list", "revoke"],
});

// Admin: full permissions
export const adminRole = ac.newRole({
    ...adminAc.statements,
});