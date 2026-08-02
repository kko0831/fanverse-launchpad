import { Injectable, OnModuleInit } from "@nestjs/common";
import * as fs from "fs";
import * as path from "path";

const prismaClientCandidates = [
  path.resolve(__dirname, "..", "..", "..", "generated", "prisma"),
  path.resolve(__dirname, "..", "..", "generated", "prisma"),
  path.resolve(__dirname, "..", "generated", "prisma"),
].filter((candidate) => fs.existsSync(candidate));

if (prismaClientCandidates.length === 0) {
  throw new Error("Prisma client generation not found for API runtime");
}

const { PrismaClient } = require(
  prismaClientCandidates[0],
) as typeof import("../generated/prisma");

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
