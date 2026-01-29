"use client";

interface PreviewProps {
  html: string;
}

export default function Preview({ html }: PreviewProps) {
  return (
    <div className="h-full bg-[#0a0a0a] flex flex-col">
      <div className="p-2 bg-[#1a1a1a] border-b border-[#2a2a2a]">
        <span className="text-sm text-[#a1a1a1]">预览</span>
      </div>
      <div className="flex-1 overflow-auto p-4">
        <div
          className="tiptap prose prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: html || '<p class="text-[#a1a1a1]">开始编辑以查看预览...</p>' }}
        />
      </div>
    </div>
  );
}
