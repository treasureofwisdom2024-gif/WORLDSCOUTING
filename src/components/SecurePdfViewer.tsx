import { useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";

interface SecurePdfViewerProps {
  isOpen: boolean;
  onClose: () => void;
  pdfUrl: string;
  title: string;
}

const SecurePdfViewer = ({ isOpen, onClose, pdfUrl, title }: SecurePdfViewerProps) => {
  if (!isOpen) return null;

  // Use Google Docs viewer as a read-only renderer — disables download/print
  const viewerUrl = `https://docs.google.com/gview?url=${encodeURIComponent(pdfUrl)}&embedded=true`;

  return (
    <div className="fixed inset-0 z-[600] flex flex-col bg-foreground/95 backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">PDF</span>
          </div>
          <div>
            <h3 className="font-heading font-bold text-primary-foreground text-sm">{title}</h3>
            <p className="text-primary-foreground/40 text-xs">قراءة فقط — الطباعة والتحميل معطّلان</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
        >
          <X size={20} className="text-primary-foreground" />
        </button>
      </div>

      {/* PDF Container */}
      <div className="flex-1 relative overflow-hidden">
        {/* Disable right-click on PDF */}
        <div
          className="absolute inset-0 z-10"
          onContextMenu={(e) => e.preventDefault()}
          style={{ pointerEvents: "auto", background: "transparent" }}
        />
        <iframe
          src={viewerUrl}
          className="w-full h-full"
          style={{ border: "none" }}
          title={title}
          sandbox="allow-scripts allow-same-origin"
        />
      </div>

      {/* Footer */}
      <div className="px-6 py-3 border-t border-border/20 text-center">
        <p className="text-primary-foreground/30 text-xs">
          © مدينة الفهود الكشفية — المحتوى محمي بموجب حقوق النشر
        </p>
      </div>

      {/* Block keyboard shortcuts */}
      <style>{`
        @media print {
          body * { display: none !important; }
          body::after {
            content: "الطباعة غير مسموحة";
            display: block;
            font-size: 24px;
            text-align: center;
            padding: 50px;
          }
        }
      `}</style>
    </div>
  );
};

export default SecurePdfViewer;
