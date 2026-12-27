import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import IconBox from './IconBox.tsx'


// Component

        function AdventureBenefits() {
            return (
                <div className={"e-con-inner"}>
                    <div className={"elementor-element elementor-element-505969d e-con-full e-flex e-con e-child"}>
                        <AdventureHeading elementId="aee199f">
                            {"The King Julien’s Journeys Experience​"}
                        </AdventureHeading>

                        <AdventureHeading elementId="4e753db">
                            {"What Makes Our Journeys Special?​"}
                        </AdventureHeading>

                        <AdventureFeatureRow
                            elementId="38b2c68"
                            features={[
                                {
                                    containerId: "c59efb9",
                                    widgetId: "bb53c03",
                                    dataId: "0"
                                },
                                {
                                    containerId: "9ebdcf3",
                                    widgetId: "c8e2719",
                                    dataId: "1"
                                },
                                {
                                    containerId: "dadb13b",
                                    widgetId: "572a4d1",
                                    dataId: "2"
                                }
                            ]}
                        />

                        <AdventureFeatureRow
                            elementId="b04dd87"
                            features={[
                                {
                                    containerId: "49e130e",
                                    widgetId: "132b453",
                                    dataId: "3"
                                },
                                {
                                    containerId: "b5f1ce5",
                                    widgetId: "85a381a",
                                    dataId: "4"
                                },
                                {
                                    containerId: "aa2938d",
                                    widgetId: "dae4fa7",
                                    dataId: "5"
                                }
                            ]}
                        />
                    </div>

                    <div
                        className={"elementor-element elementor-element-f4a7c3c elementor-widget elementor-widget-spacer"}
                        data-widget_type={"spacer.default"}
                    >
                        <div className={"elementor-widget-container"}>
                            <div className={"elementor-spacer"}>
                                <div className={"elementor-spacer-inner"}>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            );
        }
    

// Subcomponents

        function AdventureHeading({
            elementId,
            children
        }: {
            elementId: string;
            children: React.ReactNode;
        }) {
            return (
                <div
                    className={`elementor-element elementor-element-${elementId} elementor-widget elementor-widget-heading`}
                    data-widget_type={"heading.default"}
                >
                    <div className={"elementor-widget-container"}>
                        <h2 className={"elementor-heading-title elementor-size-default"}>
                            {children}
                        </h2>
                    </div>
                </div>
            );
        }

        function AdventureFeature({
            containerId,
            widgetId,
            dataId
        }: {
            containerId: string;
            widgetId: string;
            dataId: string;
        }) {
            return (
                <div className={`elementor-element elementor-element-${containerId} e-con-full e-flex e-con e-child`}>
                    <div
                        className={`elementor-element elementor-element-${widgetId} elementor-widget__width-initial elementor-widget-mobile__width-inherit elementor-widget-tablet__width-initial elementor-widget elementor-widget-icon-box`}
                        data-widget_type={"icon-box.default"}
                    >
                        <IconBox dataId={dataId} />
                    </div>
                </div>
            );
        }

        function AdventureFeatureRow({
            elementId,
            features
        }: {
            elementId: string;
            features: {
                containerId: string;
                widgetId: string;
                dataId: string;
            }[];
        }) {
            return (
                <div className={`elementor-element elementor-element-${elementId} e-con-full e-flex e-con e-child`}>
                    {features.map(({ containerId, widgetId, dataId }) => (
                        <AdventureFeature
                            key={containerId}
                            containerId={containerId}
                            widgetId={widgetId}
                            dataId={dataId}
                        />
                    ))}
                </div>
            );
        }
    

export default AdventureBenefits
