// Creates the sign-in settings for the operations portal. Run: npm run ops:passwords
// Passwords are typed here, hidden, and never saved or sent anywhere. Paste the output into Vercel.
import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";

const PEOPLE = [
  ["Admin (info@sashagc.com)", "OPS_ADMIN_HASH"],
  ["Amzad Ali", "OPS_AMZAD_HASH"],
  ["Mohammad Naushad", "OPS_NAUSHAD_HASH"],
];

function askHidden(question) {
  return new Promise((resolve) => {
    const { stdin, stdout } = process;
    let value = "";
    stdout.write(question);
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");
    const onData = (chunk) => {
      for (const ch of chunk) {
        if (ch === "\r" || ch === "\n") {
          stdin.setRawMode(false);
          stdin.pause();
          stdin.off("data", onData);
          stdout.write("\n");
          return resolve(value);
        }
        if (ch === "\u0003") process.exit(1);
        if (ch === "\u007f") value = value.slice(0, -1);
        else value += ch;
      }
    };
    stdin.on("data", onData);
  });
}

if (!process.stdin.isTTY) {
  console.error("Run this in a terminal window, so the passwords stay hidden.");
  process.exit(1);
}

console.log("Choose a new password for each person: at least 12 characters, different from the old ones.\n");
const lines = [];
for (const [who, name] of PEOPLE) {
  let password;
  for (;;) {
    password = await askHidden(`${who} - new password: `);
    if (password.length < 12) console.log("  Too short, use at least 12 characters.");
    else if (password !== (await askHidden(`${who} - type it again: `))) console.log("  Those did not match, try again.");
    else break;
  }
  lines.push([name, Buffer.from(bcrypt.hashSync(password, 12)).toString("base64")]);
}
lines.push(["OPS_SESSION_SECRET", randomBytes(48).toString("base64url")]);

console.log("\nAdd these four in Vercel > Settings > Environment Variables (Production, marked Sensitive), then redeploy:\n");
for (const [name, value] of lines) console.log(`${name}=${value}`);
console.log("\nDo not commit these or send them to anyone.");
