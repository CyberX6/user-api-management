import Fastify from "fastify";
import { ApiError } from "./shared/http/errors";
import { usersRoutes } from "./modules/users/users.routes";
import { groupsRoutes } from "./modules/groups/groups.routes";

export function buildApp() {
  const app = Fastify({ logger: true });

  app.get("/health", async () => ({ ok: true }));

  app.setErrorHandler((err, _req, reply) => {
    if (err instanceof ApiError) {
      return reply.status(err.statusCode).send({
        error: {
          code: err.code,
          message: err.message,
          details: err.details ?? null,
        },
      });
    }

    if ((err as any)?.name === "ZodError") {
      return reply.status(400).send({
        error: {
          code: "VALIDATION_ERROR",
          message: "Invalid request",
          details: (err as any).issues,
        },
      });
    }

    app.log.error(err);
    return reply.status(500).send({
      error: {
        code: "INTERNAL_ERROR",
        message: "Unexpected error",
        details: null,
      },
    });
  });

  app.register(usersRoutes, { prefix: "/api/users" });
  app.register(groupsRoutes, { prefix: "/api/groups" });

  return app;
}
