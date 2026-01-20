import type { FastifyInstance } from "fastify";
import { paginationQuerySchema } from "@/shared/pagination/pagination.schema.ts";
import { GroupsService } from "./groups.service.ts";
import { removeUserParamsSchema } from "./groups.schemas.ts";
import { prisma } from "@/db/prisma.ts";

export async function groupsRoutes(app: FastifyInstance) {
  const service = new GroupsService(prisma);

  app.get("/", async (req) => {
    const query = paginationQuerySchema.parse(req.query);

    return service.getGroupsPage(query);
  });

  app.delete("/:groupId/users/:userId", async (req) => {
    const params = removeUserParamsSchema.parse(req.params);
    return service.removeUserFromGroup(params);
  });
}
