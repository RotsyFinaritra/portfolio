import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h2: ({ children }) => (
          <h2 className="text-2xl font-bold font-mono mt-10 mb-4 text-foreground">
            <span className="text-accent"># </span>
            {children}
          </h2>
        ),
        h3: ({ children }) => (
          <h3 className="text-xl font-semibold font-mono mt-8 mb-3 text-foreground">
            <span className="text-muted">## </span>
            {children}
          </h3>
        ),
        p: ({ children }) => (
          <p className="text-muted leading-relaxed mb-4">{children}</p>
        ),
        ul: ({ children }) => (
          <ul className="space-y-2 mb-6 ml-4">{children}</ul>
        ),
        li: ({ children }) => (
          <li className="text-muted leading-relaxed flex items-start gap-2">
            <span className="text-accent mt-1.5 text-xs">▸</span>
            <span>{children}</span>
          </li>
        ),
        strong: ({ children }) => (
          <strong className="font-semibold text-foreground">{children}</strong>
        ),
        a: ({ href, children }) => (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:text-accent-secondary underline underline-offset-4 transition-colors"
          >
            {children}
          </a>
        ),
        code: ({ children, className }) => {
          const isBlock = className?.includes("language-");
          if (isBlock) {
            return (
              <code className="block bg-surface border border-border rounded-lg p-4 font-mono text-sm text-accent overflow-x-auto my-4">
                {children}
              </code>
            );
          }
          return (
            <code className="bg-surface border border-border rounded px-1.5 py-0.5 font-mono text-sm text-accent">
              {children}
            </code>
          );
        },
        pre: ({ children }) => <pre className="my-4">{children}</pre>,
        blockquote: ({ children }) => (
          <blockquote className="border-l-2 border-accent pl-4 my-4 text-muted italic">
            {children}
          </blockquote>
        ),
        hr: () => <hr className="border-border my-8" />,
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
