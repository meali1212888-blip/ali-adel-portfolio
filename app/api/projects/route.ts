import { NextResponse, type NextRequest } from "next/server";
import { projects } from "@/lib/projects";

/**
 * GET /api/projects
 * بيرجّع المشروعين (الساعات والعربية) بصورهم وروابطهم، والروابط كاملة على نفس الدومين.
 */

export function GET(request: NextRequest) {
  const origin = new URL(request.url).origin;
  const list = projects.map((project) => ({
    ...project,
    image: new URL(project.image, origin).toString(),
  }));

  return NextResponse.json(
    { count: list.length, projects: list },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    },
  );
}
