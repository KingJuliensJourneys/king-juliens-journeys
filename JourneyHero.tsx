import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import ElementorButton from './ElementorButton.tsx'


// Component

        function JourneyHero() {
            return (
                <div className="elementor-element elementor-element-05793bb e-con-full e-flex e-con e-child">
                    <HeroHeading
                        widgetClasses="elementor-element-25b6701 elementor-hidden-mobile elementor-widget elementor-widget-heading animated fadeIn"
                        level="h2"
                        text={"Discover More. Worry Less. Enjoy Every Moment."}
                    />
                    <HeroHeading
                        widgetClasses="elementor-element-5a068b0 elementor-widget elementor-widget-heading animated fadeInUp"
                        level="h5"
                        text={"We take you beyond the ordinary, uncovering hidden gems and creating unforgettable experiences along the way."}
                    />
                    <div
                        className="elementor-element elementor-element-57e90f0 elementor-align-center elementor-widget elementor-widget-button"
                        data-widget_type="button.default"
                    >
                        <div className="elementor-widget-container">
                            <div className="elementor-button-wrapper">
                                <ElementorButton label="Explore Tours" />
                            </div>
                        </div>
                    </div>
                </div>
            );
        }
    

// Subcomponents

        function HeroHeading({
            widgetClasses,
            level: Heading,
            text
        }: {
            widgetClasses: string;
            level: "h2" | "h5";
            text: string;
        }) {
            return (
                <div
                    className={`elementor-element ${widgetClasses}`}
                    data-widget_type="heading.default"
                >
                    <div className="elementor-widget-container">
                        <Heading className="elementor-heading-title elementor-size-default">
                            {text}
                        </Heading>
                    </div>
                </div>
            );
        }
    

export default JourneyHero
