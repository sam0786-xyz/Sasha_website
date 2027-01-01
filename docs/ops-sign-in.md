# Operations portal sign-in

Passwords are never stored in the code. Each person's password is kept as a one-way hash in Vercel.

## Set or change passwords

1. In a terminal, inside the project folder, run `npm run ops:passwords`.
2. Type a new password for each person. Nothing is shown while you type.
3. Copy the four lines it prints into **Vercel > Settings > Environment Variables**, for **Production**, marked **Sensitive**:
   `OPS_ADMIN_HASH`, `OPS_AMZAD_HASH`, `OPS_NAUSHAD_HASH`, `OPS_SESSION_SECRET`.
4. Redeploy. Everyone is signed out and must use the new passwords.

Until `OPS_SESSION_SECRET` and at least one hash are set, nobody can sign in.

The old `ADMIN_PASSWORD_HASH` and `AUTH_SECRET` settings are no longer used and can be deleted.
For local work, put the same four lines in `.env.local`.
