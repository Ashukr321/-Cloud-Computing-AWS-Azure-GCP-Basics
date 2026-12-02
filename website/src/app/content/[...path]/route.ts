import { getAssets, readAsset } from "@/lib/content";

// Only files listed here are servable; any other path (../, website/, .git) is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
    return getAssets().map((p) => ({ path: p.split("/") }));
}

const TYPES: Record<string, string> = {
    svg: "image/svg+xml",
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    webp: "image/webp",
    gif: "image/gif",
    html: "text/html; charset=utf-8",
};

export async function GET(
    _req: Request,
    { params }: { params: Promise<{ path: string[] }> },
) {
    const { path } = await params;
    const assets = getAssets();
    // params may arrive raw or URL-encoded depending on how the route was reached
    const repoPath = [
        path.join("/"),
        path.map((s) => decodeURIComponent(s)).join("/"),
    ].find((p) => assets.includes(p));
    if (!repoPath) return new Response("Not found", { status: 404 });
    const ext = repoPath.split(".").pop()!.toLowerCase();
    return new Response(new Uint8Array(readAsset(repoPath)), {
        headers: {
            "Content-Type": TYPES[ext] ?? "application/octet-stream",
            "Cache-Control": "public, max-age=31536000, immutable",
        },
    });
}
