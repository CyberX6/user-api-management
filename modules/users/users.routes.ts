import type { FastifyInstance } from "fastify";
import { paginationQuerySchema } from "@/shared/pagination/pagination.schema.ts";
import { UsersService } from "./users.service.ts";
import { bulkStatusUpdateBodySchema } from "./users.schemas.ts";
import { prisma } from "@/db/prisma.ts";

export async function usersRoutes(app: FastifyInstance) {
  const service = new UsersService(prisma);

  app.get("/", async (req) => {
    const query = paginationQuerySchema.parse(req.query);
    return service.getUsersPage(query);
  });

  app.patch("/statuses", async (req) => {
    const body = bulkStatusUpdateBodySchema.parse(req.body);
    return service.bulkUpdateStatuses(body);
  });
}
