"use client";

import { NodeViewWrapper, NodeViewProps } from "@tiptap/react";
import { useState, useRef, useCallback, useEffect } from "react";

export default function ResizableImage({ node, updateAttributes, selected }: NodeViewProps) {
  const [isResizing, setIsResizing] = useState(false);
  const [resizeDirection, setResizeDirection] = useState<string | null>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const startPos = useRef({ x: 0, y: 0, width: 0, height: 0 });

  const { src, alt, width, height } = node.attrs;

  const handleMouseDown = useCallback(
    (e: React.MouseEvent, direction: string) => {
      e.preventDefault();
      e.stopPropagation();
      setIsResizing(true);
      setResizeDirection(direction);

      const img = imageRef.current;
      if (img) {
        startPos.current = {
          x: e.clientX,
          y: e.clientY,
          width: img.offsetWidth,
          height: img.offsetHeight,
        };
      }
    },
    []
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isResizing || !resizeDirection) return;

      const deltaX = e.clientX - startPos.current.x;
      const deltaY = e.clientY - startPos.current.y;

      let newWidth = startPos.current.width;
      let newHeight = startPos.current.height;

      // Maintain aspect ratio
      const aspectRatio = startPos.current.width / startPos.current.height;

      switch (resizeDirection) {
        case "se": // bottom-right
          newWidth = Math.max(50, startPos.current.width + deltaX);
          newHeight = newWidth / aspectRatio;
          break;
        case "sw": // bottom-left
          newWidth = Math.max(50, startPos.current.width - deltaX);
          newHeight = newWidth / aspectRatio;
          break;
        case "ne": // top-right
          newWidth = Math.max(50, startPos.current.width + deltaX);
          newHeight = newWidth / aspectRatio;
          break;
        case "nw": // top-left
          newWidth = Math.max(50, startPos.current.width - deltaX);
          newHeight = newWidth / aspectRatio;
          break;
        case "e": // right
          newWidth = Math.max(50, startPos.current.width + deltaX);
          newHeight = newWidth / aspectRatio;
          break;
        case "w": // left
          newWidth = Math.max(50, startPos.current.width - deltaX);
          newHeight = newWidth / aspectRatio;
          break;
      }

      updateAttributes({
        width: Math.round(newWidth),
        height: Math.round(newHeight),
      });
    },
    [isResizing, resizeDirection, updateAttributes]
  );

  const handleMouseUp = useCallback(() => {
    setIsResizing(false);
    setResizeDirection(null);
  }, []);

  useEffect(() => {
    if (isResizing) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "nwse-resize";
      document.body.style.userSelect = "none";
    } else {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
  }, [isResizing, handleMouseMove, handleMouseUp]);

  return (
    <NodeViewWrapper className="my-4" style={{ display: "inline-block" }}>
      <div className="relative inline-block">
        <img
          ref={imageRef}
          src={src}
          alt={alt || ""}
          width={width || undefined}
          height={height || undefined}
          className={`max-w-full rounded-lg block ${
            selected ? "outline outline-2 outline-[#3b82f6]" : ""
          }`}
          style={{
            width: width ? `${width}px` : "auto",
            height: height ? `${height}px` : "auto",
          }}
          draggable={false}
        />

        {/* Resize handles - only show when selected */}
        {selected && (
          <>
            {/* Corner handles */}
            <div
              className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-[#3b82f6] rounded-full cursor-nw-resize hover:scale-125 transition-transform"
              onMouseDown={(e) => handleMouseDown(e, "nw")}
            />
            <div
              className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-[#3b82f6] rounded-full cursor-ne-resize hover:scale-125 transition-transform"
              onMouseDown={(e) => handleMouseDown(e, "ne")}
            />
            <div
              className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-[#3b82f6] rounded-full cursor-sw-resize hover:scale-125 transition-transform"
              onMouseDown={(e) => handleMouseDown(e, "sw")}
            />
            <div
              className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-[#3b82f6] rounded-full cursor-se-resize hover:scale-125 transition-transform"
              onMouseDown={(e) => handleMouseDown(e, "se")}
            />

            {/* Edge handles */}
            <div
              className="absolute top-1/2 -left-1 w-2 h-6 bg-[#3b82f6] rounded-full cursor-w-resize -translate-y-1/2 hover:scale-110 transition-transform"
              onMouseDown={(e) => handleMouseDown(e, "w")}
            />
            <div
              className="absolute top-1/2 -right-1 w-2 h-6 bg-[#3b82f6] rounded-full cursor-e-resize -translate-y-1/2 hover:scale-110 transition-transform"
              onMouseDown={(e) => handleMouseDown(e, "e")}
            />
          </>
        )}
      </div>

      {/* Size indicator when resizing */}
      {isResizing && width && height && (
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-[#1a1a1a] text-[#ededed] text-xs px-2 py-1 rounded whitespace-nowrap">
          {width} × {height}
        </div>
      )}
    </NodeViewWrapper>
  );
}
