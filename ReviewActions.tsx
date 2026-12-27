import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import ElementorButton from './ElementorButton.tsx'
import ElementorSpacerInner from './ElementorSpacerInner.tsx'


// Component

        function ReviewActions() {
            return (
                <div className="e-con-inner">
                    <ReviewAction
                        containerId="0d4b947"
                        spacerId="f27f356"
                        buttonId="a24f5b4"
                        label="VIEW ALL REVIEWS"
                    />
                    <ReviewAction
                        containerId="3038fe6"
                        spacerId="65dc03e"
                        buttonId="2bd5e78"
                        label="LEAVE A REVIEW"
                    />
                </div>
            );
        }
    

// Subcomponents

        function ReviewAction({
            containerId,
            spacerId,
            buttonId,
            label
        }: {
            containerId: string;
            spacerId: string;
            buttonId: string;
            label: string;
        }) {
            return (
                <div className={`elementor-element elementor-element-${containerId} e-con-full e-flex e-con e-child`}>
                    <div
                        className={`elementor-element elementor-element-${spacerId} elementor-widget elementor-widget-spacer`}
                        data-widget_type="spacer.default"
                    >
                        <div className="elementor-widget-container">
                            <div className="elementor-spacer">
                                <ElementorSpacerInner />
                            </div>
                        </div>
                    </div>
                    <div
                        className={`elementor-element elementor-element-${buttonId} elementor-align-center elementor-widget elementor-widget-button`}
                        data-widget_type="button.default"
                    >
                        <div className="elementor-widget-container">
                            <div className="elementor-button-wrapper">
                                <ElementorButton label={label} />
                            </div>
                        </div>
                    </div>
                </div>
            );
        }
    

export default ReviewActions
