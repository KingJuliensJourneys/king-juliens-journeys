import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import CarouselImage from './CarouselImage.tsx'


// Component

        function CarouselTrack({
            wrapperId = "swiper-wrapper-e216425a2e3ef28f",
            translateX = -1150,
            transitionDuration = 0
        }: {
            wrapperId?: string;
            translateX?: number;
            transitionDuration?: number;
        }) {
            const firstImage = "images/e88665ea-21fa-4a06-88f7-236e8c61cf88.png";
            const secondImage = "images/ccd65bfd-af8c-474e-af73-8ffbbb937cc7.png";
            const thirdImage = "images/2497b245-a19d-4f0d-9d59-00742a689d7e.png";

            return (
                <div
                    className="swiper-wrapper"
                    id={wrapperId}
                    style={{
                        cursor: "grab",
                        transitionDuration: `${transitionDuration}ms`,
                        transform: `translate3d(${translateX}px,0px,0px)`
                    }}
                >
                    <CarouselSlide
                        modifiers="swiper-slide-duplicate swiper-slide-duplicate-active"
                        imageUrl={firstImage}
                    />
                    <CarouselSlide
                        modifiers="swiper-slide-duplicate swiper-slide-duplicate-next"
                        imageUrl={secondImage}
                    />
                    <CarouselSlide
                        modifiers="swiper-slide-duplicate swiper-slide-prev"
                        imageUrl={thirdImage}
                    />
                    <CarouselSlide
                        modifiers="swiper-slide-active"
                        imageUrl={firstImage}
                    />
                    <CarouselSlide
                        modifiers="swiper-slide-next"
                        imageUrl={secondImage}
                    />
                    <CarouselSlide
                        modifiers="swiper-slide-duplicate-prev"
                        imageUrl={thirdImage}
                    />
                    <CarouselSlide
                        modifiers="swiper-slide-duplicate swiper-slide-duplicate-active"
                        imageUrl={firstImage}
                    />
                    <CarouselSlide
                        modifiers="swiper-slide-duplicate swiper-slide-duplicate-next"
                        imageUrl={secondImage}
                    />
                    <CarouselSlide
                        modifiers="swiper-slide-duplicate"
                        imageUrl={thirdImage}
                    />
                </div>
            );
        }
    

// Subcomponents

        function CarouselSlide({
            modifiers,
            imageUrl
        }: {
            modifiers: string;
            imageUrl: string;
        }) {
            return (
                <div
                    className={`swiper-slide${modifiers ? ` ${modifiers}` : ""}`}
                    role="group"
                    style={{
                        width: "373.333px",
                        marginRight: "10px"
                    }}
                >
                    <CarouselImage imageUrl={imageUrl} />
                </div>
            );
        }
    

export default CarouselTrack
