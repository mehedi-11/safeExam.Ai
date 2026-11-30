import React from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

export default function Modal({ isOpen, onClose, title, children, maxWidth = "max-w-lg" }) {
  if (!isOpen) return null;

  const modalContent = (
    <div className="modal-backdrop">
      <div className={`modal-content ${maxWidth} w-full relative`}>
        <div className="flex justify-between items-center bg-white dark:bg-gray-800/95 px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="font-josefin text-lg font-bold text-gray-900 dark:text-white">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="tomato-btn-outline !p-1.5 !rounded-xl"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-6 overflow-y-auto max-h-[80vh] text-gray-900 dark:text-gray-100">
          {children}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
