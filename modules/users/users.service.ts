import type { PrismaClient } from "@/generated/prisma/client";
import type { PaginationQuery } from "@/shared/pagination/pagination.schema";
import { paginated } from "@/shared/pagination/pagination";
import type { BulkStatusUpdateBody } from "./users.schemas";
import { ApiError } from "@/shared/http/errors";

export class UsersService {
  constructor(private readonly db: PrismaClient) {}

  async getUsersPage({ limit, offset }: PaginationQuery) {
    const [items, total] = await Promise.all([
      this.db.user.findMany({
        take: limit,
        skip: offset,
        orderBy: { id: "asc" },
      }),
      this.db.user.count(),
    ]);

    return paginated({ items, total, limit, offset });
  }

  async bulkUpdateStatuses(body: BulkStatusUpdateBody) {
    const unique = new Map<number, string>();
    for (const u of body.updates) unique.set(u.id, u.status);

    const updates = Array.from(unique.entries()).map(([id, status]) => ({
      id,
      status,
    }));
    const ids = updates.map((u) => u.id);

    return this.db.$transaction(
      async (tx: { $executeRawUnsafe: (arg0: string) => unknown }) => {
        try {
          const cases = updates
            .map((u) => `WHEN ${u.id} THEN '${u.status}'`)
            .join(" ");

          const sql = `
          UPDATE users
          SET status = CASE id
            ${cases}  
            ELSE status
          END
          WHERE id IN (${ids.join(",")})
        `;

          const result = await tx.$executeRawUnsafe(sql);
          return { updatedCount: Number(result) };
        } catch (e) {
          throw new ApiError(
            "INTERNAL_ERROR",
            "Failed to update user statuses",
            500,
            {
              cause: String(e),
            },
          );
        }
      },
    );
  }
}
