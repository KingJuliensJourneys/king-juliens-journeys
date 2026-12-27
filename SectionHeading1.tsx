import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import SectionHeading from './SectionHeading.tsx'


        type SectionHeadingData = {
            wrapperClassName: string;
            dividerId?: string;
            headings: {
                elementId: string;
                text: string;
            }[];
        };
    
// Component

        function SectionHeading1({ dataId }: { dataId: string }) {
            const {
                wrapperClassName,
                dividerId,
                headings
            } = getSectionHeadingData(dataId);

            return (
                <div className={wrapperClassName}>
                    {dividerId !== undefined && (
                        <ElementorDivider elementId={dividerId} />
                    )}
                    {headings.map(({ elementId, text }) => (
                        <ElementorHeading
                            key={elementId}
                            elementId={elementId}
                            text={text}
                        />
                    ))}
                </div>
            );
        }
    

// Subcomponents

        function ElementorHeading({
            elementId,
            text
        }: {
            elementId: string;
            text: string;
        }) {
            return (
                <div
                    className={`elementor-element elementor-element-${elementId} elementor-widget elementor-widget-heading`}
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

        function ElementorDivider({
            elementId
        }: {
            elementId: string;
        }) {
            return (
                <div
                    className={`elementor-element elementor-element-${elementId} elementor-widget-divider--view-line elementor-widget elementor-widget-divider`}
                    data-widget_type="divider.default"
                >
                    <div className="elementor-widget-container">
                        <div className="elementor-divider">
                            <span className="elementor-divider-separator"></span>
                        </div>
                    </div>
                </div>
            );
        }
    


        function getSectionHeadingData(id: string | number): SectionHeadingData {
            const dataId = String(id);

            const data: Record<string, SectionHeadingData> = {
                "0": {
                    wrapperClassName:
                        "elementor-element elementor-element-2923076 e-con-full e-flex e-con e-child",
                    headings: [
                        {
                            elementId: "0852ddf",
                            text: "BEYOND THE ORDINARY, INTO THE WILD"
                        },
                        {
                            elementId: "21d9798",
                            text: "Discover Africa, Your Way"
                        }
                    ]
                },
                "1": {
                    wrapperClassName: "e-con-inner",
                    dividerId: "e5e86e0",
                    headings: [
                        {
                            elementId: "1971e68",
                            text: "Your African Adventure Starts Here"
                        },
                        {
                            elementId: "8d1fb9c",
                            text: "Discover Our Most Popular Tours"
                        }
                    ]
                },
                "2": {
                    wrapperClassName:
                        "elementor-element elementor-element-b117748 e-con-full e-flex e-con e-child",
                    headings: [
                        {
                            elementId: "ea088ae",
                            text: "Come with us to the next adventure"
                        },
                        {
                            elementId: "99c9a91",
                            text: "Discover More Destination"
                        }
                    ]
                }
            };

            return Object.prototype.hasOwnProperty.call(data, dataId)
                ? data[dataId]
                : data["0"];
        }
    

export default SectionHeading1
