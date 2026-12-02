import Link from "next/link";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import { Mermaid } from "./mermaid";

// react-markdown passes its AST node as a prop; keep it off the DOM.
function omitNode<T extends { node?: unknown }>({ node, ...rest }: T) {
    void node;
    return rest;
}

// Notes are the repo owner's own files, so raw HTML in them is trusted.
export function Markdown({ children }: { children: string }) {
    return (
        <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw]}
            components={{
                a: ({ href = "", children, ...props }) => {
                    const rest = omitNode(props);
                    if (href.startsWith("/") || href.startsWith("#")) {
                        return (
                            <Link href={href} {...rest}>
                                {children}
                            </Link>
                        );
                    }
                    return (
                        <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            {...rest}
                        >
                            {children}
                        </a>
                    );
                },
                table: (props) => (
                    <div className="not-prose my-6 overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
                        <table
                            className="w-full text-left text-sm [&_td]:border-t [&_td]:border-zinc-200 [&_td]:px-3 [&_td]:py-2 [&_td]:align-top dark:[&_td]:border-zinc-800 [&_th]:bg-zinc-50 [&_th]:px-3 [&_th]:py-2 [&_th]:font-semibold dark:[&_th]:bg-zinc-900"
                            {...omitNode(props)}
                        />
                    </div>
                ),
                img: (props) => (
                    // click opens the full-size image (mind maps and screenshots need zooming)
                    <a
                        href={props.src as string}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
                        <img
                            loading="lazy"
                            decoding="async"
                            {...omitNode(props)}
                        />
                    </a>
                ),
                pre: ({ node, ...props }) => {
                    const code = node?.children[0];
                    if (
                        code?.type === "element" &&
                        code.tagName === "code" &&
                        String(code.properties.className ?? "").includes(
                            "language-mermaid",
                        )
                    ) {
                        const text = code.children
                            .map((c) => (c.type === "text" ? c.value : ""))
                            .join("");
                        return <Mermaid chart={text.trim()} />;
                    }
                    return <pre {...props} />;
                },
            }}
        >
            {children}
        </ReactMarkdown>
    );
}
