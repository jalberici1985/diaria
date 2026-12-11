// Genera los valores para ADMIN_PASSWORD_HASH y SESSION_SECRET.
// Uso: npm run admin:clave   (pide la contraseña sin mostrarla en pantalla)
import { randomBytes } from "node:crypto";
import { createInterface } from "node:readline";
import { hashPassword } from "../lib/auth/token";

const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
// ocultar lo que se escribe
(rl as unknown as { _writeToOutput: (s: string) => void })._writeToOutput = (s: string) => {
  if (s.includes("Contraseña")) process.stdout.write(s);
};
rl.question("Contraseña de administrador (mínimo 12 caracteres): ", (pw) => {
  rl.close();
  process.stdout.write("\n");
  if (pw.length < 12) {
    console.error("La contraseña es demasiado corta.");
    process.exit(1);
  }
  console.log("\nAgregá estas líneas a .env.local (y en Vercel, a Environment Variables):\n");
  console.log(`ADMIN_PASSWORD_HASH=${hashPassword(pw)}`);
  console.log(`SESSION_SECRET=${randomBytes(32).toString("hex")}`);
});
