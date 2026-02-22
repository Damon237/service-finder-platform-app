// app/api/auth/[...nextauth]/route.js
import NextAuth from "next-auth";

export const authOptions = {
  providers: [
    {
      id: "descope",
      name: "Descope",
      type: "oauth",
      wellKnown: "https://api.descope.com/P36htRnUNOd3Z2ZjIoD2ysfs8lHb/.well-known/openid-configuration", // ✅ No trailing space
      clientId: process.env.DESCOPE_PROJECT_ID || "P36htRnUNOd3Z2ZjIoD2ysfs8lHb",
      clientSecret: process.env.DESCOPE_ACCESS_KEY || "K36qVQF8PUgCXQPr5o8Bhxy4dfg09iEbkEKC42nKNjS5QotHCRsqUMEBwgeOvsAruGDMGJJ",
      issuer: "https://api.descope.com/P36htRnUNOd3Z2ZjIoD2ysfs8lHb", // ✅ No trailing space
      checks: ["pkce", "state"],
      authorization: {
        params: {
          scope: "openid email profile",
          response_type: "code",
        },
      },
      profile(profile) {
        return {
          id: profile.sub,
          name: profile.name ?? `${profile.given_name || ""} ${profile.family_name || ""}`.trim(),
          email: profile.email,
          image: profile.picture,
        };
      },
    },
  ],
  secret: process.env.NEXTAUTH_SECRET, // ✅ Explicitly set secret
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };