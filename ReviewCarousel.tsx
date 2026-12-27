import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import ReviewCarouselTrack from './ReviewCarouselTrack.tsx'
import StepNavigationButton from './StepNavigationButton.tsx'
import PaginationDot from './PaginationDot.tsx'
import CarouselTrack from './CarouselTrack.tsx'


// Component

        function ReviewCarousel({
            offset = 0,
            activeIndex = 0
        }: {
            offset?: number;
            activeIndex?: number;
        }) {
            return (
                <div className="e-con-inner">
                    <div
                        className="elementor-element elementor-element-275d13b elementor-widget elementor-widget-html"
                        data-widget_type="html.default"
                    >
                        <div className="elementor-widget-container">
                            <div className="review-carousel-container">
                                <div className="carousel-viewport">
                                    <ReviewCarouselTrack offset={offset} />
                                </div>
                                <StepNavigationButton direction="prev" />
                                <StepNavigationButton direction="next" />
                                <div className="carousel-dots" id="carouselDots">
                                    {[0, 1, 2].map((index) => (
                                        <PaginationDot
                                            key={index}
                                            isActive={index === activeIndex}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            );
        }
    

export default ReviewCarousel
