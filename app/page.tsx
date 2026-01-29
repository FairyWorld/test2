"use client";

import { useState, useCallback } from "react";
import RichTextEditor from "@/components/RichTextEditor";
import Preview from "@/components/Preview";
import ResizableSplitPane from "@/components/ResizableSplitPane";

export default function Home() {
  const [html, setHtml] = useState("");

  const handleUpdate = useCallback((newHtml: string) => {
    setHtml(newHtml);
  }, []);

  return (
    <main className="h-screen flex flex-col bg-[#0a0a0a]">
      {/* Header */}
      <header className="flex-shrink-0 px-4 py-3 bg-[#1a1a1a] border-b border-[#2a2a2a]">
        <h1 className="text-lg font-semibold text-[#ededed]">富文本编辑器</h1>
      </header>

      {/* Editor Area */}
      <div className="flex-1 overflow-hidden">
        {/* Desktop: side by side */}
        <div className="hidden md:block h-full">
          <ResizableSplitPane
            left={<RichTextEditor onUpdate={handleUpdate} />}
            right={<Preview html={html} />}
            defaultLeftWidth={50}
            minLeftWidth={30}
            maxLeftWidth={70}
          />
        </div>

        {/* Mobile: stacked */}
        <div className="md:hidden h-full flex flex-col">
          <div className="flex-1 overflow-hidden border-b border-[#2a2a2a]">
            <RichTextEditor onUpdate={handleUpdate} />
          </div>
          <div className="flex-1 overflow-hidden">
            <Preview html={html} />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="flex-shrink-0 px-4 py-2 bg-[#1a1a1a] border-t border-[#2a2a2a] text-xs text-[#a1a1a1]">
        <span>内容已自动保存到本地存储</span>
      </footer>
    </main>
  );
}
