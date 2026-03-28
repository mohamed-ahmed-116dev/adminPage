import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { MongoDBAdapter } from "@next-auth/mongodb-adapter";
import clientPromise from "@/lib/mongodb";
import { mongooseConnect } from "@/lib/mongoose";
import { Invite } from "@/models/Invite";

export const authOptions = {
    adapter: MongoDBAdapter(clientPromise),

    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_ID,
            clientSecret: process.env.GOOGLE_SECRET,
        }),
    ],

    callbacks: {
        // Runs before login completes
        async signIn({ user }) {
            if (!user?.email) return false;

            const client = await clientPromise;
            const db = client.db();

            // Check allowed_users (admins/superadmins)
            const allowedUser = await db
                .collection("allowed_users")
                .findOne({ email: user.email });

            if (allowedUser) {
                await db.collection("users").updateOne(
                    { email: user.email },
                    {
                        $set: {
                            email: user.email,
                            name: user.name || "",
                            image: user.image || "",
                            role: allowedUser.role,
                            emailVerified: new Date(),
                        },
                    },
                    { upsert: true }
                );
                return true;
            }

            //  Check existing normal users
            const existingUser = await db.collection("users").findOne({ email: user.email });
            if (existingUser) return true;

            //  Check invites
            const invite = await db.collection("invites").findOne({ email: user.email });
            if (invite) return true;

            // Deny access if not allowed
            return false;
        },

        // Controls what the client receives
        async session({ session }) {
            if (!session?.user?.email) return session;

            const client = await clientPromise;
            const db = client.db();

            const userInDb = await db.collection("users").findOne({ email: session.user.email });

            if (userInDb) {
                session.user.role = userInDb.role || "user";
                session.user._id = userInDb._id.toString();
            } else {
                session.user.role = "unauthorized";
            }

            return session;
        },
    },

    events: {
        // Post-login invite processing
        async signIn({ user }) {
            if (!user?.email) return;

            await mongooseConnect();

            const invite = await Invite.findOne({ email: user.email });
            if (!invite) return;

            const client = await clientPromise;
            const db = client.db();

            await db.collection("users").updateOne(
                { email: user.email },
                {
                    $set: {
                        role: invite.role,
                        emailVerified: new Date(),
                        name: user.name || "",
                        image: user.image || "",
                    },
                },
                { upsert: true }
            );

            await Invite.deleteOne({ email: user.email });
        },
    },

    pages: {
        signIn: "/auth/signin",
        error: "/auth/error",
    },
};

export default NextAuth(authOptions);
