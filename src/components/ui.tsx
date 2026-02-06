"use client";

import Link from "next/link";
import React from "react";

export function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        background: "rgba(231, 225, 212, 0.75)", // beige-dark tint
        color: "var(--ink-soft)",
        padding: "7px 12px",
        borderRadius: 999,
        fontSize: 12,
        border: "1px solid var(--beige-muted)",
        lineHeight: 1,
      }}
    >
      {children}
    </span>
  );
}

export function Card({
  href,
  children,
}: {
  href?: string;
  children: React.ReactNode;
}) {
  const inner = <div className="card">{children}</div>;

  if (!href) return inner;

  const isExternal = href.startsWith("http");
  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        style={{ textDecoration: "none" }}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} style={{ textDecoration: "none" }}>
      {inner}
    </Link>
  );
}

export function PrimaryButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const isExternal = href.startsWith("http");

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="button-primary"
        style={{ display: "inline-block" }}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className="button-primary"
      style={{ display: "inline-block" }}
    >
      {children}
    </Link>
  );
}

export function SecondaryButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const isExternal = href.startsWith("http");

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="button-secondary"
        style={{ display: "inline-block" }}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className="button-secondary"
      style={{ display: "inline-block" }}
    >
      {children}
    </Link>
  );
}
