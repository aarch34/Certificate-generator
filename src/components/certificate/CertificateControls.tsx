'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Image, CheckCircle, AlertCircle } from 'lucide-react';
import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';

import {
  CERTIFICATE_WIDTH,
  CERTIFICATE_HEIGHT,
  CERTIFICATE_PRINT_AREA_ID,
  formatDisplayName,
} from './CertificateTemplate';

interface CertificateControlsProps {
  certificateRef: React.RefObject<HTMLDivElement | null>;
  participantName: string;
}

// Render the full-size certificate (ignoring the on-screen preview scale) to a canvas.
const renderCertificate = (element: HTMLElement) =>
  html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#000000',
    logging: false,
    windowWidth: CERTIFICATE_WIDTH,
    windowHeight: CERTIFICATE_HEIGHT,
    onclone: (clonedDoc) => {
      const clonedArea = clonedDoc.getElementById(CERTIFICATE_PRINT_AREA_ID);
      if (clonedArea) {
        clonedArea.style.transform = 'none';
        // Clear transforms on every ancestor too, so an entrance animation still in
        // progress (e.g. a quick tap on mobile) can't shrink or shift the capture.
        for (let el = clonedArea.parentElement; el; el = el.parentElement) {
          el.style.transform = 'none';
        }
        if (clonedArea.parentElement) {
          clonedArea.parentElement.style.transform = 'none';
          clonedArea.parentElement.style.width = `${CERTIFICATE_WIDTH}px`;
          clonedArea.parentElement.style.height = `${CERTIFICATE_HEIGHT}px`;
          clonedArea.parentElement.style.borderRadius = '0';
        }
      }
    },
  });

const formatFileName = (name: string, extension: string) => {
  const cleanName = formatDisplayName(name)
    .replace(/\s+/g, '-')
    .replace(/[^a-zA-Z0-9-]/g, ''); // strip filename-unsafe characters
  return `Chess-Tournament-Participation-Certificate-${cleanName}.${extension}`;
};

export const CertificateControls: React.FC<CertificateControlsProps> = ({
  certificateRef,
  participantName,
}) => {
  const [downloadingPDF, setDownloadingPDF] = useState(false);
  const [downloadingPNG, setDownloadingPNG] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ text: string; type: 'success' | 'error' | '' }>({
    text: '',
    type: '',
  });

  const showNotification = (text: string, type: 'success' | 'error') => {
    setStatusMessage({ text, type });
    setTimeout(() => {
      setStatusMessage({ text: '', type: '' });
    }, 4000);
  };

  const handleDownloadPNG = async () => {
    if (!certificateRef.current) return;
    setDownloadingPNG(true);
    setStatusMessage({ text: 'Generating PNG image...', type: '' });

    try {
      const canvas = await renderCertificate(certificateRef.current);
      // A Blob URL downloads more reliably on phones than a multi-MB data: URL.
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error('Canvas could not be encoded as PNG');
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = formatFileName(participantName, 'png');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 10_000);

      showNotification('PNG certificate downloaded!', 'success');
    } catch (error) {
      console.error('Error generating PNG:', error);
      showNotification('Could not generate the PNG. Please try again.', 'error');
    } finally {
      setDownloadingPNG(false);
    }
  };

  const handleDownloadPDF = async () => {
    if (!certificateRef.current) return;
    setDownloadingPDF(true);
    setStatusMessage({ text: 'Generating PDF document...', type: '' });

    try {
      const canvas = await renderCertificate(certificateRef.current);
      const imgData = canvas.toDataURL('image/jpeg', 0.95);

      // The certificate is A4 landscape (297 x 210 mm), same ratio as the Canva design.
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
        compress: true,
      });
      pdf.addImage(imgData, 'JPEG', 0, 0, 297, 210, undefined, 'FAST');
      pdf.save(formatFileName(participantName, 'pdf'));

      showNotification('PDF certificate downloaded!', 'success');
    } catch (error) {
      console.error('Error generating PDF:', error);
      showNotification('Could not generate the PDF. Please try again.', 'error');
    } finally {
      setDownloadingPDF(false);
    }
  };

  const busy = downloadingPDF || downloadingPNG;

  return (
    <div className="flex flex-col items-center space-y-4 w-full max-w-md mt-6 px-4">
      {statusMessage.text && (
        <div
          className={`flex items-center space-x-2 text-sm px-4 py-2.5 rounded-full border transition-all duration-300 ${
            statusMessage.type === 'success'
              ? 'bg-[#241d14]/90 text-[#fcf6ba] border-[#d4af37]/50'
              : statusMessage.type === 'error'
                ? 'bg-red-950/80 text-rose-300 border-rose-500/30'
                : 'bg-[#17130e]/90 text-zinc-300 border-[#d4af37]/30'
          }`}
          role="status"
          aria-live="polite"
        >
          {statusMessage.type === 'success' && <CheckCircle className="w-4 h-4 text-[#d4af37]" />}
          {statusMessage.type === 'error' && <AlertCircle className="w-4 h-4 text-rose-400" />}
          {!statusMessage.type && (
            <div className="w-3.5 h-3.5 border-2 border-t-transparent border-[#d4af37] rounded-full animate-spin" />
          )}
          <span className="font-sans font-medium">{statusMessage.text}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
        {/* PDF */}
        <motion.button
          onClick={handleDownloadPDF}
          disabled={busy}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="relative group overflow-hidden rounded-xl p-[2px] transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#aa771c] via-[#fcf6ba] to-[#b38728] opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="relative flex items-center justify-center space-x-2.5 bg-[#0f0d0a] hover:bg-[#17130e] text-[#fcf6ba] px-6 py-3.5 rounded-[10px] transition-colors font-semibold font-sans tracking-wide">
            {downloadingPDF ? (
              <div className="w-5 h-5 border-2 border-t-transparent border-[#d4af37] rounded-full animate-spin" />
            ) : (
              <FileText className="w-5 h-5 text-[#d4af37]" />
            )}
            <span>Download PDF</span>
          </div>
        </motion.button>

        {/* PNG */}
        <motion.button
          onClick={handleDownloadPNG}
          disabled={busy}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="relative group overflow-hidden rounded-xl p-[2px] transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37] to-[#241d14] opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="relative flex items-center justify-center space-x-2.5 bg-[#17130e] hover:bg-[#241d14] text-[#f5efe3] px-6 py-3.5 rounded-[10px] transition-colors font-semibold font-sans tracking-wide">
            {downloadingPNG ? (
              <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin" />
            ) : (
              // eslint-disable-next-line jsx-a11y/alt-text
              <Image className="w-5 h-5 text-[#fcf6ba]" />
            )}
            <span>Download PNG</span>
          </div>
        </motion.button>
      </div>

      <span className="text-[10px] text-zinc-500 font-sans uppercase tracking-wider text-center">
        High-resolution, print-ready files &bull; Generated on your device
      </span>
    </div>
  );
};

export default CertificateControls;
