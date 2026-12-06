import type { Config } from "@netlify/server";
import { eq } from "drizzle-orm";
import { db } from "../../db/index.ts";
import { kabbales } from "../../db/schema.ts";

// API REST compatible avec l'ancienne API json-server :
//   GET    /api/kabbales
//   GET    /api/kabbales/:id   ({} si introuvable, comme json-server)
//   POST   /api/kabbales
//   PUT    /api/kabbales/:id
//   DELETE /api/kabbales/:id

type KabbaleInput = {
  nom?: unknown;
  type?: unknown;
  image?: unknown;
  estInitie?: unknown;
};

function toValues(body: KabbaleInput) {
  return {
    nom: String(body.nom ?? ""),
    type: String(body.type ?? ""),
    image: String(body.image ?? ""),
    estInitie: Boolean(body.estInitie),
  };
}

export default async (req: Request) => {
  const url = new URL(req.url);
  const match = url.pathname.match(/^\/api\/kabbales\/?(\d+)?\/?$/);
  if (!match) return Response.json({ error: "Not found" }, { status: 404 });

  const id = match[1] ? Number(match[1]) : null;

  try {
    if (id === null) {
      if (req.method === "GET") {
        const rows = await db.select().from(kabbales).orderBy(kabbales.id);
        return Response.json(rows);
      }
      if (req.method === "POST") {
        const [created] = await db.insert(kabbales).values(toValues(await req.json())).returning();
        return Response.json(created, { status: 201 });
      }
      return new Response("Method not allowed", { status: 405 });
    }

    if (req.method === "GET") {
      const [row] = await db.select().from(kabbales).where(eq(kabbales.id, id));
      return Response.json(row ?? {}, { status: row ? 200 : 404 });
    }
    if (req.method === "PUT" || req.method === "PATCH") {
      const body: KabbaleInput = await req.json();
      const values = req.method === "PUT"
        ? toValues(body)
        : Object.fromEntries(Object.entries(toValues(body)).filter(([k]) => k in body));
      const [updated] = await db.update(kabbales).set(values).where(eq(kabbales.id, id)).returning();
      return Response.json(updated ?? {}, { status: updated ? 200 : 404 });
    }
    if (req.method === "DELETE") {
      await db.delete(kabbales).where(eq(kabbales.id, id));
      return Response.json({});
    }
    return new Response("Method not allowed", { status: 405 });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Erreur serveur" }, { status: 500 });
  }
};

export const config: Config = { path: "/api/*" };
