import React from 'react'
import type { JSX } from 'react/jsx-runtime'



// Component

        function FooterCopyright({ year }: { year: number }) {
            return (
                <div className="e-con-inner">
                    <div
                        className="elementor-element elementor-element-32bb67d7 elementor-widget elementor-widget-heading"
                        data-widget_type="heading.default"
                    >
                        <div className="elementor-widget-container">
                            <p className="elementor-heading-title elementor-size-default">
                                {`© ${year} King Julien’s Journeys. All Rights Reserved.`}
                            </p>
                        </div>
                    </div>
                </div>
            );
        }
    

export default FooterCopyright
