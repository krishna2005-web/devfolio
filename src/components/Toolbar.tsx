import React, { useState } from 'react';
import { Moon, Sun, Download, Link2, ArrowLeft, Check } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { motion } from 'framer-motion';

interface ToolbarProps {
  onBack: () => void;
  portfolioRef: React.RefObject<HTMLDivElement | null>;
  isDark: boolean;
  toggleTheme: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({ onBack, portfolioRef, isDark, toggleTheme }) => {
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadPDF = async () => {
    if (!portfolioRef.current) return;
    setIsDownloading(true);
    
    try {
      // Get current theme colors
      const style = getComputedStyle(document.documentElement);
      const bgColor = style.getPropertyValue('--bg-primary').trim();
      
      const canvas = await html2canvas(portfolioRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: bgColor || (isDark ? '#0a0a1a' : '#f0f2f5'),
        windowWidth: portfolioRef.current.scrollWidth,
        windowHeight: portfolioRef.current.scrollHeight,
      });
      
      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      const pdf = new jsPDF('p', 'mm', 'a4');
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`portfolio-${window.location.hash.replace('#', '') || 'github'}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Some content (like 3D effects or external images) might be blocked.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <motion.div 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 glass px-6 py-3 rounded-full flex items-center gap-4 shadow-2xl border border-[var(--border-color)]"
    >
      <button
        onClick={onBack}
        className="p-2 rounded-full hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors flex items-center gap-2 pr-4 border-r border-[var(--border-color)]"
        title="Back to Search"
      >
        <ArrowLeft size={20} />
        <span className="font-medium text-sm hidden md:block">New Search</span>
      </button>

      <button
        onClick={toggleTheme}
        className="p-2 rounded-full hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
        title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      >
        {isDark ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      <button
        onClick={copyLink}
        className="p-2 rounded-full hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
        title="Copy Link"
      >
        {copied ? <Check size={20} className="text-green-500" /> : <Link2 size={20} />}
      </button>

      <button
        onClick={downloadPDF}
        disabled={isDownloading}
        className="p-2 rounded-full hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors disabled:opacity-50"
        title="Download PDF"
      >
        <Download size={20} className={isDownloading ? "animate-pulse text-[var(--accent-color)]" : ""} />
      </button>
    </motion.div>
  );
};
