import { getServerSession } from "next-auth";
import { authOptions } from "@/pages/api/auth/[...nextauth]";

export async function isAdminRequest(req, res) {
    const session = await getServerSession(req, res, authOptions);

    if (!session?.user) {
        res.status(401).json({ error: "Unauthorized" });
        throw new Error("Unauthorized");
    }

    const allowedRoles = ["admin", "superadmin"];
    if (!allowedRoles.includes(session.user.role)) {
        res.status(403).json({ error: "Access Denied: Admins only" });
        throw new Error("Forbidden");
    }

    return session;
}
