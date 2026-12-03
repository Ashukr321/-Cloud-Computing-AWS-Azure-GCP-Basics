// @vitest-environment node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
    assetUrl,
    CONTENT_ROOT,
    getAllDocs,
    getAssets,
    getDoc,
} from "@/lib/content";

const IMAGE = /\.(svg|png|jpe?g|webp|gif)$/i;

describe("content loader (real notes)", () => {
    const docs = getAllDocs();

    it("finds notes", () => {
        expect(docs.length).toBeGreaterThan(0);
    });

    it("has unique, URL-safe slugs and a title on every doc", () => {
        const slugs = docs.map((d) => d.slug);
        expect(new Set(slugs).size).toBe(slugs.length);
        for (const d of docs) {
            expect(d.slug).toMatch(
                /^[a-z0-9]+(-[a-z0-9]+)*(\/[a-z0-9]+(-[a-z0-9]+)*)*$/,
            );
            expect(d.title.trim()).not.toBe("");
        }
    });

    it("returns undefined for a missing doc", () => {
        expect(getDoc("does/not/exist")).toBeUndefined();
    });

    it("never titles a doc 'Concept'", () => {
        expect(docs.filter((d) => d.title === "Concept")).toEqual([]);
    });

    it("places every repo image on at least one page", () => {
        const missing = getAssets()
            .filter((a) => IMAGE.test(a))
            .filter(
                (img) =>
                    !docs.some(
                        (d) =>
                            d.images.includes(img) ||
                            d.body.includes(assetUrl(img)),
                    ),
            );
        expect(missing).toEqual([]);
    });

    it("does not serve anything from website/, .git or .claude", () => {
        const bad = getAssets().filter(
            (a) => /^(website|\.git|\.claude)\//.test(a) || a.includes(".."),
        );
        expect(bad).toEqual([]);
    });
});

// Fixture repo for the rules the real notes don't exercise.
describe("content loader (fixture)", async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "notes-"));
    const write = (rel: string, body: string) => {
        fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
        fs.writeFileSync(path.join(root, rel), body);
    };
    write(
        "README.md",
        "# My notes\n\nThe root readme becomes an overview page for the whole site.",
    );
    write(
        "01_Intro/README.md",
        "# Concept\n\nIntro text that is long enough to be a description.",
    );
    write(
        "01_Intro/basics/concept.md",
        "# Concept\n\nSee [missing](./nope.md) and [readme](../README.md).",
    );
    write("01_Intro/validation-vs-escaping.md", "");
    write(
        "01_Intro/validation.svg",
        "<svg xmlns='http://www.w3.org/2000/svg'/>",
    );
    write(
        "01_Intro/diagrams/flow.svg",
        "<svg xmlns='http://www.w3.org/2000/svg'/>",
    );
    write("website/package.json", "{}");
    write(
        "01_Intro/qa.md",
        [
            "# Q and A",
            "Body text.",
            "## Interview Questions",
            "### What is \\*S3\\*?",
            "Object storage.",
            "### Why?",
            "- a\n- b",
            "## After",
            "Kept.",
        ].join("\r\n\r\n"),
    );

    const prev = process.env.CONTENT_DIR;
    process.env.CONTENT_DIR = root;
    const { vi } = await import("vitest");
    vi.resetModules();
    const mod = await import("@/lib/content");
    process.env.CONTENT_DIR = prev;

    it("maps a README to its folder URL", () => {
        expect(mod.getDoc("intro")?.file).toBe("01_Intro/README.md");
        expect(mod.getDoc("intro")?.title).toBe("Intro");
    });

    it("gives concept.md its folder's name and maps the root README to Overview", () => {
        expect(mod.getDoc("intro/basics/concept")?.title).toBe("Basics");
        expect(mod.getDoc("intro/overview")?.title).toBe("Overview");
    });

    it("rewrites note links and turns dead links into plain text", () => {
        const body = mod.getDoc("intro/basics/concept")!.body;
        expect(body).toContain("[readme](/docs/intro)");
        expect(body).toContain("See missing and");
    });

    it("places an image on the doc whose file name contains its words", () => {
        expect(mod.getDoc("intro/validation-vs-escaping")?.images).toContain(
            "01_Intro/validation.svg",
        );
    });

    it("gives an image-only folder its own page", () => {
        expect(mod.getDoc("intro/diagrams")?.images).toEqual([
            "01_Intro/diagrams/flow.svg",
        ]);
    });

    it("lifts the Interview Questions section into structured Q&A", () => {
        const d = mod.getDoc("intro/qa")!;
        expect(d.faq).toEqual([
            { question: "What is *S3*?", answer: "Object storage." },
            { question: "Why?", answer: "- a\n- b" },
        ]);
        expect(d.body).not.toContain("Interview Questions");
        expect(d.body).toContain("## After");
    });

    it("never serves website/ files", () => {
        expect(mod.getAssets().some((a) => a.startsWith("website/"))).toBe(
            false,
        );
    });

    it("reads from the configured root", () => {
        expect(mod.CONTENT_ROOT).toBe(root);
        expect(CONTENT_ROOT).not.toBe(root);
    });
});
