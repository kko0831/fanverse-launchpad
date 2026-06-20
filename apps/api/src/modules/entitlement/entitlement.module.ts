import { Module } from "@nestjs/common";
import { EntitlementController } from "./entitlement.controller";
import { EntitlementRepository } from "./entitlement.repository";
import { EntitlementService } from "./entitlement.service";
import { PrismaService } from "../../prisma.service";

@Module({
  controllers: [EntitlementController],
  providers: [PrismaService, EntitlementRepository, EntitlementService],
  exports: [EntitlementService],
})
export class EntitlementModule {}
