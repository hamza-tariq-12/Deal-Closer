"use client";

import Image from "next/image";
import React, { useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";

const LightboxViewer = dynamic(() => import("./LightboxViewer"), { ssr: false });

interface AssignedPropertyImagesProps {
  images: string[];
}

const AssignedPropertyImages: React.FC<AssignedPropertyImagesProps> = ({ images }) => {
  const [screen, setScreen] = useState<"sm" | "md" | "lg">("lg");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());
  const [imageLoading, setImageLoading] = useState<Set<number>>(new Set());
  const timeoutRefs = useRef<Map<number, NodeJS.Timeout>>(new Map());

  useEffect(() => {
    const updateSize = () => {
      if (window.innerWidth < 768) {
        setScreen("sm");
      } else if (window.innerWidth < 1024) {
        setScreen("md");
      } else {
        setScreen("lg");
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      timeoutRefs.current.forEach((timeout) => clearTimeout(timeout));
      timeoutRefs.current.clear();
    };
  }, []);

  const handleImageLoad = (index: number) => {
    // Clear timeout if it exists
    const timeout = timeoutRefs.current.get(index);
    if (timeout) {
      clearTimeout(timeout);
      timeoutRefs.current.delete(index);
    }

    setImageLoading(prev => {
      const newSet = new Set(prev);
      newSet.delete(index);
      return newSet;
    });
  };

  const handleImageError = (index: number) => {
    // Clear timeout if it exists
    const timeout = timeoutRefs.current.get(index);
    if (timeout) {
      clearTimeout(timeout);
      timeoutRefs.current.delete(index);
    }

    setImageErrors(prev => {
      const newSet = new Set(prev);
      newSet.add(index);
      return newSet;
    });
    setImageLoading(prev => {
      const newSet = new Set(prev);
      newSet.delete(index);
      return newSet;
    });
  };

  const handleImageStartLoad = (index: number) => {
    setImageLoading(prev => {
      const newSet = new Set(prev);
      newSet.add(index);
      return newSet;
    });

    // Set a timeout for image loading (30 seconds)
    const timeout = setTimeout(() => {
      handleImageError(index);
    }, 30000);

    timeoutRefs.current.set(index, timeout);
  };

  const visibleLargeCount = screen === "lg" ? 2 : screen === "md" ? 1 : 0;
  const visibleSmallCount = 4;
  const totalVisible = visibleLargeCount + visibleSmallCount;
  const remainingCount = Math.max(images.length - totalVisible, 0);

  const largeImages = images.slice(0, 2);
  const smallImages = images.slice(visibleLargeCount, visibleLargeCount + visibleSmallCount);

  const renderImage = (src: string, index: number, alt: string, width: number, height: number, className: string) => {
    const isError = imageErrors.has(index);
    const isLoading = imageLoading.has(index);

    if (isError) {
      return (
        <div 
          className={`${className} bg-gray-200 flex items-center justify-center text-gray-500 text-sm`}
          style={{ width: `${width}px`, height: `${height}px` }}
        >
          <div className="text-center">
            <div className="text-2xl mb-1">📷</div>
            <div>Image unavailable</div>
          </div>
        </div>
      );
    }

    return (
      <div className="relative">
        {isLoading && (
          <div 
            className={`${className} bg-gray-100 flex items-center justify-center`}
            style={{ width: `${width}px`, height: `${height}px` }}
          >
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        )}
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={`${className} ${isLoading ? 'hidden' : ''}`}
          onLoad={() => handleImageLoad(index)}
          onError={() => handleImageError(index)}
          onLoadStart={() => handleImageStartLoad(index)}
          unoptimized={true} // Disable Next.js image optimization to prevent timeout issues
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
          priority={index < 2} // Prioritize first two images
        />
      </div>
    );
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 mb-4">
        {visibleLargeCount > 0 && largeImages[0] && (
          <div className="hidden md:block" onClick={() => setLightboxIndex(0)}>
            {renderImage(
              largeImages[0],
              0,
              "Large property 1",
              420,
              380,
              "rounded-[16px] w-full h-auto object-cover cursor-pointer"
            )}
          </div>
        )}

        {visibleLargeCount > 1 && largeImages[1] && (
          <div className="hidden lg:block" onClick={() => setLightboxIndex(1)}>
            {renderImage(
              largeImages[1],
              1,
              "Large property 2",
              420,
              380,
              "rounded-[16px] w-full h-auto object-cover cursor-pointer"
            )}
          </div>
        )}

        <div className="flex flex-col gap-2">
          {[0, 1].map((row) => (
            <div key={`row-${row}`} className="flex gap-2">
              {smallImages.slice(row * 2, row * 2 + 2).map((src, idx) => {
                const overallIndex = visibleLargeCount + row * 2 + idx;
                const isLastVisible = overallIndex === totalVisible - 1 && remainingCount > 0;

                return (
                  <div
                    key={`small-${overallIndex}`}
                    className="relative cursor-pointer"
                    onClick={() => setLightboxIndex(overallIndex)}
                  >
                    {renderImage(
                      src,
                      overallIndex,
                      `Small property ${overallIndex + 1}`,
                      200,
                      170,
                      "rounded-[16px] w-[200px] h-auto object-cover"
                    )}
                    {isLastVisible && (
                      <div className="absolute inset-0 bg-black/60 rounded-[16px] flex items-center justify-center text-white text-xl font-semibold">
                        +{remainingCount}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <LightboxViewer
          images={images.map((img) => ({ image: img }))}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
};

export default AssignedPropertyImages;
