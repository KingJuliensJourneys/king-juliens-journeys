import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import ImageLink from './ImageLink.tsx'


// Component

        function ImageWidgetCollection() {
            const images = [
                { elementId: "589367e", imageId: "4" },
                { elementId: "76169cd", imageId: "5" },
                { elementId: "e743cba", imageId: "6" },
                { elementId: "3825b9f", imageId: "7" }
            ];

            return (
                <div className="e-con-inner">
                    {images.map(({ elementId, imageId }) => (
                        <ImageWidget
                            key={elementId}
                            elementId={elementId}
                            imageId={imageId}
                        />
                    ))}
                </div>
            );
        }
    

// Subcomponents

        function ImageWidget({
            elementId,
            imageId
        }: {
            elementId: string;
            imageId: string;
        }) {
            return (
                <div
                    className={`elementor-element elementor-element-${elementId} elementor-widget elementor-widget-image`}
                    data-widget_type="image.default"
                >
                    <div className="elementor-widget-container">
                        <ImageLink imageId={imageId} />
                    </div>
                </div>
            );
        }
    

export default ImageWidgetCollection
