"use client";
import React, { useState } from "react";
import Image from "next/image";
import { ProductGalleryProps, ProductImage } from "@/types";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css/pagination";
import "swiper/css/navigation";



const ProductGallery: React.FC<ProductGalleryProps> = ({ images }) => {
  console.log(images,);
  
  const [mainImageUrl, setMainImageUrl] = useState(images[0]?.url || "");
  const [mainImageAlt, setMainImageAlt] = useState(images[0]?.alt || "Product Image");

  if (!images || images.length === 0) {
    return <div className="text-center p-4">No product images available.</div>;
  }

  const handleThumbnailClick = (image: ProductImage) => {
    setMainImageUrl(image.url);
    setMainImageAlt(image.alt);
  };

  // Check if we have more than 5 thumbnails
  const hasManyThumbnails = images.length > 7;

  return (
    <div className="product-gallery flex flex-col lg:flex-row gap-4">
      {/* Thumbnail Section */}
      <div className="thumbnails order-2 lg:order-1">
   <Swiper
  modules={[Navigation]}
  spaceBetween={2}
  slidesPerView={5}
  direction="horizontal"
  navigation
  breakpoints={{
    490: { slidesPerView: 6, direction: "horizontal" },
    768: { slidesPerView: 8, direction: "horizontal" },
    1000: { slidesPerView: 5, direction: "vertical" },
  }}
  className="thumbs-swiper max-h-[500px] overflow-hidden"
>
  {images.map((image,i) => (
    <SwiperSlide key={i}>
      <div
        onClick={() => handleThumbnailClick(image)}
        className={`relative w-16 h-16 cursor-pointer border-2 rounded-sm transition-all duration-200 ${
          mainImageUrl === image.url
            ? "border-secondary ring-2 ring-secondary"
            : "border-gray-200 hover:border-gray-400"
        }`}
      >
        <Image
          src={image.url}
          alt={image.alt}
          fill
          style={{ objectFit: "cover" }}
          className="rounded"
        />
      </div>
    </SwiperSlide>
  ))}
</Swiper>


      </div>

      {/* Main Image View */}
      <div className="main-image-container relative w-full h-[400px] lg:h-[500px] order-1 lg:order-2">
        <Image
          src={mainImageUrl}
          alt={mainImageAlt}
          fill
          style={{ objectFit: "cover" }}
          className="rounded-lg shadow-lg"
          priority
        />
      </div>
    </div>
  );
};

export default ProductGallery;
