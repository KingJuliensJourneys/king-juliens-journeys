import React from 'react'
import type { JSX } from 'react/jsx-runtime'



// Component

        function SectionHeading({ text }: { text: string }) {
            return (
                <div
                    className="elementor-element elementor-element-f87e9ef elementor-widget__width-initial elementor-widget elementor-widget-heading"
                    data-widget_type="heading.default"
                >
                    <div className="elementor-widget-container">
                        <h2 className="elementor-heading-title elementor-size-default">
                            {text}
                        </h2>
                    </div>
                </div>
            );
        }
    

export default SectionHeading
