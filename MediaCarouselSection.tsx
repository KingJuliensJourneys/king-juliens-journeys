import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import ElementorButton from './ElementorButton.tsx'
import SwiperNavigationButton from './SwiperNavigationButton.tsx'
import CarouselTrack from './CarouselTrack.tsx'
import SwiperPagination from './SwiperPagination.tsx'


// Component

        function MediaCarouselSection({
            wrapperId,
            translateX = -1150,
            transitionDuration = 0,
            bulletCount = 3,
            activeIndex = 0
        }: {
            wrapperId: string;
            translateX?: number;
            transitionDuration?: number;
            bulletCount?: number;
            activeIndex?: number;
        }) {
            return (
                <div className="e-con-inner">
                    <div
                        className="elementor-element elementor-element-88ee6b4 elementor-skin-carousel elementor-arrows-yes elementor-pagination-type-bullets elementor-pagination-position-outside elementor-widget elementor-widget-media-carousel e-widget-swiper"
                        data-widget_type="media-carousel.default"
                    >
                        <div className="elementor-widget-container">
                            <div className="elementor-swiper">
                                <div
                                    className="elementor-main-swiper swiper swiper-initialized swiper-horizontal swiper-pointer-events swiper-backface-hidden"
                                    role="region"
                                >
                                    <CarouselTrack
                                        wrapperId={wrapperId}
                                        translateX={translateX}
                                        transitionDuration={transitionDuration}
                                    />
                                    <SwiperNavigationButton direction="prev" />
                                    <SwiperNavigationButton direction="next" />
                                    <SwiperPagination
                                        bulletCount={bulletCount}
                                        activeIndex={activeIndex}
                                    />
                                    <span className="swiper-notification sf-hidden"></span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div
                        className="elementor-element elementor-element-69cc7da elementor-align-center elementor-widget elementor-widget-button"
                        data-widget_type="button.default"
                    >
                        <div className="elementor-widget-container">
                            <div className="elementor-button-wrapper">
                                <ElementorButton label="VIEW ALL" />
                            </div>
                        </div>
                    </div>
                </div>
            );
        }
    

export default MediaCarouselSection
