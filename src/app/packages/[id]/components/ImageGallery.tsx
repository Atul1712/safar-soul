"use client"

import { useState } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

interface ImageGalleryProps {
    images: string[]
    title: string
    mainImage: string
}

export default function ImageGallery({ images, title, mainImage }: ImageGalleryProps) {
    const [selectedImage, setSelectedImage] = useState<string | null>(null)
    const [selectedImageIndex, setSelectedImageIndex] = useState(0)

    const openGallery = (index: number) => {
        setSelectedImageIndex(index)
        setSelectedImage(images?.[index] || mainImage)
    }

    const closeGallery = () => {
        setSelectedImage(null)
    }

    const goToNextImage = () => {
        if (!images) return
        const nextIndex = (selectedImageIndex + 1) % images.length
        setSelectedImageIndex(nextIndex)
        setSelectedImage(images[nextIndex])
    }

    const goToPreviousImage = () => {
        if (!images) return
        const prevIndex = selectedImageIndex === 0 ? images.length - 1 : selectedImageIndex - 1
        setSelectedImageIndex(prevIndex)
        setSelectedImage(images[prevIndex])
    }

    // Keyboard navigation
    const handleKeyDown = (e: KeyboardEvent) => {
        if (!selectedImage) return

        if (e.key === 'Escape') closeGallery()
        if (e.key === 'ArrowLeft') goToPreviousImage()
        if (e.key === 'ArrowRight') goToNextImage()
    }

    // Add keyboard listener
    if (typeof window !== 'undefined') {
        window.addEventListener('keydown', handleKeyDown as any)
    }

    return (
        <>
            {/* Image Gallery Modal */}
            {selectedImage && (
                <div className="fixed inset-0 z-50 bg-background/98 backdrop-blur-sm flex flex-col">
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b border-gray-200">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={closeGallery}
                                className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
                                aria-label="Close gallery"
                            >
                                <X className="h-5 w-5" />
                            </button>
                            <span className="text-sm text-muted-foreground">
                                {selectedImageIndex + 1} / {images?.length || 1}
                            </span>
                        </div>
                        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
                        <div className="w-10" />
                    </div>

                    {/* Main Image Area */}
                    <div className="flex-1 flex items-center justify-center p-4 relative">
                        {/* Previous Button */}
                        {images && images.length > 1 && (
                            <button
                                onClick={goToPreviousImage}
                                className="absolute left-4 p-3 rounded-full bg-background/80 backdrop-blur-sm border border-gray-200 hover:bg-muted transition-all shadow-lg z-10"
                                aria-label="Previous image"
                            >
                                <ChevronLeft className="h-6 w-6" />
                            </button>
                        )}

                        {/* Image */}
                        <img
                            src={selectedImage}
                            alt={`${title} - Image ${selectedImageIndex + 1}`}
                            className="max-w-full max-h-full object-contain rounded-lg"
                        />

                        {/* Next Button */}
                        {images && images.length > 1 && (
                            <button
                                onClick={goToNextImage}
                                className="absolute right-4 p-3 rounded-full bg-background/80 backdrop-blur-sm border border-gray-200 hover:bg-muted transition-all shadow-lg z-10"
                                aria-label="Next image"
                            >
                                <ChevronRight className="h-6 w-6" />
                            </button>
                        )}
                    </div>

                    {/* Thumbnail Strip */}
                    {images && images.length > 1 && (
                        <div className="border-t border-gray-200 p-4 bg-background/50 backdrop-blur-sm">
                            <div className="container mx-auto">
                                <div className="flex gap-2 overflow-x-auto pb-2">
                                    {images.map((img: string, index: number) => (
                                        <button
                                            key={index}
                                            onClick={() => openGallery(index)}
                                            className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${index === selectedImageIndex
                                                    ? 'border-primary shadow-lg'
                                                    : 'border-gray-200 hover:border-primary/50'
                                                }`}
                                        >
                                            <img
                                                src={img}
                                                alt={`Thumbnail ${index + 1}`}
                                                className="w-full h-full object-cover"
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Image Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 rounded-xl overflow-hidden h-[500px] sm:h-[450px]">
                <div
                    className="col-span-2 md:col-span-2 row-span-2 cursor-pointer relative group overflow-hidden"
                    onClick={() => openGallery(0)}
                >
                    <img
                        src={images?.[0] || mainImage}
                        alt={title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-background/0 group-hover:bg-background/10 transition-colors" />
                </div>
                {images?.slice(1, 5).map((img: string, index: number) => (
                    <div
                        key={index}
                        className="col-span-1 md:col-span-1 cursor-pointer relative group overflow-hidden"
                        onClick={() => openGallery(index + 1)}
                    >
                        <img
                            src={img}
                            alt={`${title} ${index + 2}`}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-background/0 group-hover:bg-background/10 transition-colors" />
                    </div>
                ))}
            </div>
        </>
    )
}
