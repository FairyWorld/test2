"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import Highlight from "@tiptap/extension-highlight";
import { useEffect } from "react";
import Toolbar from "./Toolbar";
import ResizableImageExtension from "./ResizableImageExtension";

interface RichTextEditorProps {
  onUpdate: (html: string) => void;
  initialContent?: string;
}

const STORAGE_KEY = "rich-text-editor-content";

export default function RichTextEditor({ onUpdate, initialContent }: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-blue-500 underline",
        },
      }),
      ResizableImageExtension.configure({
        HTMLAttributes: {
          class: "max-w-full rounded-lg",
        },
      }),
      Placeholder.configure({
        placeholder: "开始编辑...",
      }),
      Underline,
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Highlight.configure({
        multicolor: false,
      }),
    ],
    content: initialContent || "",
    editorProps: {
      attributes: {
        class: "tiptap prose prose-invert max-w-none p-4 min-h-full focus:outline-none",
      },
    },
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      onUpdate(html);
      // Save to localStorage
      try {
        localStorage.setItem(STORAGE_KEY, html);
      } catch (e) {
        console.error("Failed to save to localStorage:", e);
      }
    },
    immediatelyRender: false,
  });

  // Load from localStorage on mount
  useEffect(() => {
    if (editor && !initialContent) {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          editor.commands.setContent(saved);
          onUpdate(saved);
        }
      } catch (e) {
        console.error("Failed to load from localStorage:", e);
      }
    }
  }, [editor, initialContent, onUpdate]);

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a]">
      <Toolbar editor={editor} />
      <div className="flex-1 overflow-auto">
        <EditorContent editor={editor} className="h-full" />
      </div>
    </div>
  );
}

export { STORAGE_KEY };
