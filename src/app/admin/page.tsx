"use client";

import { useState, useEffect, useCallback } from "react";
import { useContent } from "@/lib/ContentContext";
import { SiteContent, defaultContent } from "@/lib/content";

type Path = (string | number)[];

function getByPath(obj: unknown, path: Path): unknown {
  let current = obj;
  for (const key of path) {
    if (current == null) return undefined;
    current = (current as Record<string, unknown>)[key as string];
  }
  return current;
}

function setByPath(obj: unknown, path: Path, value: unknown): unknown {
  if (path.length === 0) return value;
  const [head, ...rest] = path;
  const current = obj as Record<string, unknown>;
  const copy = Array.isArray(current) ? [...current] : { ...current };
  (copy as Record<string, unknown>)[head as string] = setByPath(
    (copy as Record<string, unknown>)[head as string],
    rest,
    value
  );
  return copy;
}

// ─── Field Components ───────────────────────────────────────────────

function TextField({
  label,
  value,
  onChange,
  multiline = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-neutral-400">
        {label}
      </label>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className="w-full px-3 py-2 text-sm bg-neutral-800 border border-neutral-700 rounded-lg text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/30 transition-all resize-y"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 text-sm bg-neutral-800 border border-neutral-700 rounded-lg text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/30 transition-all"
        />
      )}
    </div>
  );
}

function ArrayItemField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] uppercase text-neutral-500 w-12 shrink-0">
        {label}
      </span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 px-3 py-1.5 text-sm bg-neutral-800 border border-neutral-700 rounded-md text-neutral-100 focus:outline-none focus:border-amber-500/60 transition-all"
      />
    </div>
  );
}

// ─── Section Editor ─────────────────────────────────────────────────

function SectionEditor({
  title,
  sectionKey,
  content,
  onUpdate,
}: {
  title: string;
  sectionKey: keyof SiteContent;
  content: SiteContent;
  onUpdate: (path: Path, value: unknown) => void;
}) {
  const [open, setOpen] = useState(false);
  const section = content[sectionKey] as Record<string, unknown>;

  const renderField = (key: string, value: unknown, parentPath: Path) => {
    const path = [...parentPath, key];

    if (typeof value === "string") {
      const isLong = value.length > 80 || value.includes("\n");
      return (
        <TextField
          key={path.join(".")}
          label={key.replace(/([A-Z])/g, " $1").trim()}
          value={value}
          onChange={(v) => onUpdate(path, v)}
          multiline={isLong}
        />
      );
    }

    if (Array.isArray(value)) {
      // Array of strings
      if (typeof value[0] === "string" || value.length === 0) {
        return (
          <div key={path.join(".")} className="space-y-2">
            <label className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-neutral-400">
              {key.replace(/([A-Z])/g, " $1").trim()}
            </label>
            <div className="space-y-1.5">
              {(value as string[]).map((item, i) => (
                <div key={i} className="flex gap-2">
                  <ArrayItemField
                    label={`${i + 1}`}
                    value={item}
                    onChange={(v) => onUpdate([...path, i], v)}
                  />
                  <button
                    onClick={() => {
                      const newArr = [...(value as string[])];
                      newArr.splice(i, 1);
                      onUpdate(path, newArr);
                    }}
                    className="px-2 text-neutral-500 hover:text-red-400 transition-colors text-xs"
                  >
                    x
                  </button>
                </div>
              ))}
              <button
                onClick={() => onUpdate(path, [...(value as string[]), ""])}
                className="text-[11px] text-amber-500 hover:text-amber-400 transition-colors"
              >
                + Add item
              </button>
            </div>
          </div>
        );
      }

      // Array of objects
      return (
        <div key={path.join(".")} className="space-y-3">
          <label className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-neutral-400">
            {key.replace(/([A-Z])/g, " $1").trim()}
          </label>
          {(value as Record<string, unknown>[]).map((item, i) => (
            <div
              key={i}
              className="p-4 bg-neutral-800/50 border border-neutral-700/50 rounded-lg space-y-3"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-semibold uppercase text-neutral-500">
                  Item {i + 1}
                </span>
                <button
                  onClick={() => {
                    const newArr = [
                      ...(value as Record<string, unknown>[]),
                    ];
                    newArr.splice(i, 1);
                    onUpdate(path, newArr);
                  }}
                  className="text-[10px] text-neutral-500 hover:text-red-400 transition-colors"
                >
                  Remove
                </button>
              </div>
              {Object.entries(item).map(([k, v]) => {
                if (typeof v === "string") {
                  return (
                    <TextField
                      key={`${path.join(".")}.${i}.${k}`}
                      label={k.replace(/([A-Z])/g, " $1").trim()}
                      value={v}
                      onChange={(nv) => onUpdate([...path, i, k], nv)}
                      multiline={v.length > 80}
                    />
                  );
                }
                return null;
              })}
            </div>
          ))}
          <button
            onClick={() => {
              const template = (value as Record<string, unknown>[])[0];
              if (template) {
                const newItem: Record<string, unknown> = {};
                Object.keys(template).forEach((k) => {
                  newItem[k] = typeof template[k] === "string" ? "" : template[k];
                });
                onUpdate(path, [
                  ...(value as Record<string, unknown>[]),
                  newItem,
                ]);
              }
            }}
            className="text-[11px] text-amber-500 hover:text-amber-400 transition-colors"
          >
            + Add item
          </button>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="border border-neutral-800 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-neutral-800/50 transition-colors"
      >
        <span className="text-sm font-semibold text-neutral-200">{title}</span>
        <svg
          className={`w-4 h-4 text-neutral-500 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          viewBox="0 0 16 16"
          fill="none"
        >
          <path
            d="M4 6L8 10L12 6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {open && (
        <div className="px-5 pb-5 space-y-4 border-t border-neutral-800">
          <div className="pt-4 space-y-4">
            {Object.entries(section).map(([key, value]) =>
              renderField(key, value, [sectionKey])
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Admin Page ─────────────────────────────────────────────────────

const sections: { key: keyof SiteContent; title: string }[] = [
  { key: "hero", title: "Hero Section" },
  { key: "category", title: "Category Definition" },
  { key: "howItWorks", title: "How It Works" },
  { key: "playScenarios", title: "Play Scenarios" },
  { key: "ageTimeline", title: "Age Timeline" },
  { key: "philosophy", title: "Design Philosophy" },
  { key: "products", title: "Products" },
  { key: "cta", title: "Call to Action" },
];

export default function AdminPage() {
  const { content, updateContent, resetContent } = useContent();
  const [saved, setSaved] = useState(false);
  const [localContent, setLocalContent] = useState<SiteContent>(content);

  useEffect(() => {
    setLocalContent(content);
  }, [content]);

  const handleFieldUpdate = useCallback((path: Path, value: unknown) => {
    setLocalContent((prev) => setByPath(prev, path, value) as SiteContent);
    setSaved(false);
  }, []);

  const handleSave = () => {
    updateContent(localContent);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    if (window.confirm("Reset all content to defaults? This cannot be undone.")) {
      resetContent();
      setLocalContent(defaultContent);
      setSaved(false);
    }
  };

  const hasChanges = JSON.stringify(localContent) !== JSON.stringify(content);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-neutral-950/95 backdrop-blur-md border-b border-neutral-800">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              className="flex items-center gap-2 text-neutral-400 hover:text-neutral-200 transition-colors"
            >
              <svg viewBox="0 0 28 28" fill="none" className="w-5 h-5">
                <rect x="2" y="2" width="10" height="10" rx="2" fill="currentColor" />
                <rect x="16" y="2" width="10" height="10" rx="2" fill="#C4A47C" />
                <rect x="2" y="16" width="10" height="10" rx="2" fill="#C4A47C" opacity="0.5" />
                <rect x="16" y="16" width="10" height="10" rx="2" fill="currentColor" opacity="0.3" />
              </svg>
            </a>
            <div>
              <h1 className="text-sm font-semibold">Content Editor</h1>
              <p className="text-[11px] text-neutral-500">
                Edit content and preview at{" "}
                <a href="/" target="_blank" className="text-amber-500 hover:underline">
                  localhost
                </a>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleReset}
              className="px-3 py-1.5 text-[11px] font-medium text-neutral-500 hover:text-red-400 border border-neutral-800 rounded-lg hover:border-red-400/30 transition-all"
            >
              Reset All
            </button>
            <button
              onClick={handleSave}
              disabled={!hasChanges && !saved}
              className={`px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider rounded-lg transition-all ${
                saved
                  ? "bg-green-500/20 text-green-400 border border-green-500/30"
                  : hasChanges
                    ? "bg-amber-500 text-neutral-950 hover:bg-amber-400"
                    : "bg-neutral-800 text-neutral-500 cursor-not-allowed"
              }`}
            >
              {saved ? "Saved!" : "Save & Publish"}
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-8 space-y-3">
        <p className="text-[12px] text-neutral-500 mb-6">
          Changes are saved to your browser&apos;s localStorage. Open the main page in another tab to see live updates after saving.
        </p>

        {sections.map(({ key, title }) => (
          <SectionEditor
            key={key}
            title={title}
            sectionKey={key}
            content={localContent}
            onUpdate={handleFieldUpdate}
          />
        ))}
      </div>
    </div>
  );
}
