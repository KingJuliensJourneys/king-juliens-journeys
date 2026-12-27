import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import Img from './Img.tsx'


// Component
function PaymentOptions() {
    return <div className={"elementor-element elementor-element-e376736 e-con-full e-flex e-con e-child"}>
    	<div className={"elementor-element elementor-element-f10ddb2 elementor-widget elementor-widget-heading"} data-widget_type={"heading.default"}>
    		<div className={"elementor-widget-container"}>
    			<h4 className={"elementor-heading-title elementor-size-default"}>
    				Payment Options
    			</h4>
    		</div>
    	</div>
    	<div className={"elementor-element elementor-element-348eccc elementor-widget elementor-widget-image"} data-widget_type={"image.default"}>
    		<div className={"elementor-widget-container"}>
    			<Img id="8" />
    		</div>
    	</div>
    </div>
}


export default PaymentOptions
