'use client';

import { useState } from 'react';
import { MdOutlineKeyboardArrowLeft, MdOutlineKeyboardArrowRight } from 'react-icons/md';
import { IoMdClose } from 'react-icons/io';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

type ImageItem = {
  image: string;
  alt?: string;
};

interface LightboxViewerProps {
  images: ImageItem[];
  initialIndex: number;
  onClose: () => void;
}

const LightboxViewer: React.FC<LightboxViewerProps> = ({ images, initialIndex, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState<number>(initialIndex);

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50" onClick={onClose}>
      <button
        className="absolute top-4 right-4 text-white text-3xl p-2"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
      >
        <IoMdClose />
      </button>

      <button className="absolute left-4 text-white text-4xl p-2" onClick={showPrev}>
        <MdOutlineKeyboardArrowLeft size={40} />
      </button>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={currentIndex}
          className="relative max-h-[90vh] max-w-[90vw] w-auto"
          initial={{ x: 500, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -500, opacity: 0 }}
          transition={{ duration: 0.4 }}
            onClick={e => e.stopPropagation()} 
        >
          <Image
            src={images[currentIndex].image}
            alt={images[currentIndex].alt ?? `Slide ${currentIndex + 1}`}
            width={900} // You can adjust these sizes
            height={600}
            className="object-contain"
            priority
          />
        </motion.div>
      </AnimatePresence>

      <button className="absolute right-4 text-white text-4xl p-2" onClick={showNext}>
        <MdOutlineKeyboardArrowRight size={40} />
      </button>

      <div className="absolute bottom-4 right-4 text-white text-sm">
        {currentIndex + 1} / {images.length}
      </div>
    </div>
  );
};

export default LightboxViewer;
