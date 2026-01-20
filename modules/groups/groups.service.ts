import type { PrismaClient } from "@/generated/prisma/client";
import type { PaginationQuery } from "@/shared/pagination/pagination.schema";
import { paginated } from "@/shared/pagination/pagination";
import { notFound } from "@/shared/http/errors";

export const GroupStatus = {
  Empty: "Empty",
  NotEmpty: "NotEmpty",
} as const;

export class GroupsService {
  constructor(private readonly db: PrismaClient) {}

  async getGroupsPage({ limit, offset }: PaginationQuery) {
    const [items, total] = await Promise.all([
      this.db.group.findMany({
        take: limit,
        skip: offset,
        orderBy: { id: "asc" },
      }),
      this.db.group.count(),
    ]);

    return paginated({ items, total, limit, offset });
  }

  async removeUserFromGroup(params: { groupId: number; userId: number }) {
    const { groupId, userId } = params;

    return this.db.$transaction(async (tx) => {
      const group = await tx.group.findUnique({ where: { id: groupId } });
      if (!group) throw notFound(`Group ${groupId} not found`);

      const user = await tx.user.findUnique({ where: { id: userId } });
      if (!user) throw notFound(`User ${userId} not found`);

      const membership = await tx.userGroup.findUnique({
        where: { userId_groupId: { userId, groupId } },
      });

      if (!membership) {
        throw notFound(`User ${userId} is not a member of group ${groupId}`);
      }

      await tx.userGroup.delete({
        where: { userId_groupId: { userId, groupId } },
      });

      const membersCount = await tx.userGroup.count({
        where: { groupId },
      });
      const newStatus =
        membersCount === 0 ? GroupStatus.Empty : GroupStatus.NotEmpty;

      await tx.group.update({
        where: { id: groupId },
        data: { status: newStatus },
      });

      return {
        ok: true,
        groupId,
        userId,
        groupStatus: newStatus,
        membersCount,
      };
    });
  }
}
