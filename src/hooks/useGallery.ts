import { useState } from 'react';

interface UseGalleryProps {
  images: string[];
  title?: string;
}

export const useGallery = ({ images, title = '' }: UseGalleryProps) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const openGallery = (index: number) => {
    setSelectedImageIndex(index);
    setSelectedImage(images[index] || null);
  };

  const closeGallery = () => {
    setSelectedImage(null);
  };

  const goToNextImage = () => {
    if (!images || images.length === 0) return;
    const nextIndex = (selectedImageIndex + 1) % images.length;
    setSelectedImageIndex(nextIndex);
    setSelectedImage(images[nextIndex]);
  };

  const goToPreviousImage = () => {
    if (!images || images.length === 0) return;
    const prevIndex = selectedImageIndex === 0 ? images.length - 1 : selectedImageIndex - 1;
    setSelectedImageIndex(prevIndex);
    setSelectedImage(images[prevIndex]);
  };

  return {
    selectedImage,
    selectedImageIndex,
    totalImages: images?.length || 0,
    openGallery,
    closeGallery,
    goToNextImage,
    goToPreviousImage
  };
};