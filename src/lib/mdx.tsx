import { MDXRemote } from "next-mdx-remote/rsc";

function H2(props: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      className="mt-10 text-2xl font-semibold tracking-tight text-brand-ink"
      {...props}
    />
  );
}

function H3(props: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className="mt-8 text-xl font-semibold tracking-tight text-brand-ink"
      {...props}
    />
  );
}

function P(props: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className="mt-4 leading-7 text-brand-muted" {...props} />;
}

function A(props: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      {...props}
      className="text-brand-cyan underline underline-offset-4 hover:text-brand-cyan2 transition"
      target={props.href?.startsWith("http") ? "_blank" : props.target}
      rel={props.href?.startsWith("http") ? "noreferrer" : props.rel}
    />
  );
}

function Ul(props: React.HTMLAttributes<HTMLUListElement>) {
  return (
    <ul className="mt-4 list-disc space-y-2 pl-6 text-brand-muted" {...props} />
  );
}

function Code(props: React.HTMLAttributes<HTMLElement>) {
  return (
    <code
      className="rounded border border-brand-border bg-brand-surface2 px-1.5 py-0.5 text-[0.92em] text-brand-ink"
      {...props}
    />
  );
}

const components = { h2: H2, h3: H3, p: P, a: A, ul: Ul, code: Code };

export function RenderMdx({ source }: { source: string }) {
  return <MDXRemote source={source} components={components} />;
}
