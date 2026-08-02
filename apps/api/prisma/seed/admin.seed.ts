import bcrypt from "bcrypt";
import fs from "fs";
import path from "path";
import { PrismaClient, UserRole } from "../../generated/prisma";

function loadEnvFile() {
  const envPath = path.resolve(__dirname, "../../.env");
  if (!fs.existsSync(envPath)) {
    return;
  }

  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) {
      continue;
    }

    const delimiterIndex = line.indexOf("=");
    if (delimiterIndex < 1) {
      continue;
    }

    const key = line.slice(0, delimiterIndex).trim();
    let value = line.slice(delimiterIndex + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

loadEnvFile();

const prisma = new PrismaClient();

function requiredEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required env: ${name}`);
  }

  return value;
}

async function main() {
  const email = requiredEnv("ADMIN_SEED_EMAIL").toLowerCase();
  const password = requiredEnv("ADMIN_SEED_PASSWORD");
  const nickname = process.env.ADMIN_SEED_NICKNAME?.trim() || "super-admin";

  if (password.length < 8) {
    throw new Error("ADMIN_SEED_PASSWORD must be at least 8 characters.");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const result = await prisma.$transaction(async (tx) => {
    const user = await tx.user.upsert({
      where: { email },
      update: {
        nickname,
        role: UserRole.ADMIN,
      },
      create: {
        email,
        nickname,
        role: UserRole.ADMIN,
      },
    });

    await tx.authAccount.upsert({
      where: {
        provider_providerAccountId: {
          provider: "email",
          providerAccountId: email,
        },
      },
      update: {
        passwordHash,
      },
      create: {
        userId: user.id,
        provider: "email",
        providerAccountId: email,
        passwordHash,
      },
    });

    await tx.userProfile.upsert({
      where: { id: user.id },
      update: {},
      create: {
        id: user.id,
        userId: user.id,
      },
    });

    return user;
  });

  console.log("Admin seed completed.");
  console.log(`email=${result.email}`);
  console.log(`userId=${result.id}`);
  console.log(`role=${result.role}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
