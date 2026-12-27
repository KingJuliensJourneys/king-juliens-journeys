import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import Img from './Img.tsx'
import ElementorButton from './ElementorButton.tsx'
import TabPanel from './TabPanel.tsx'
import CounterArea from './CounterArea.tsx'


// Component
function JourneyAbout() {
    return <div className={"e-con-inner"}>
    	<div className={"elementor-element elementor-element-703025fb e-con-full e-flex e-con e-child"}>
    		<div className={"elementor-element elementor-element-4168fd22 elementor-widget elementor-widget-heading"} data-widget_type={"heading.default"}>
    			<div className={"elementor-widget-container"}>
    				<h2 className={"elementor-heading-title elementor-size-default"}>
    					Every journey, a story. From unforgettable safaris to memorable day trips and stress-free transfers, let’s make memories together with King Julien’s Journeys!
    				</h2>
    			</div>
    		</div>
    		<div className={"elementor-element elementor-element-1c2fe34c elementor-widget elementor-widget-text-editor"} data-widget_type={"text-editor.default"}>
    			<div className={"elementor-widget-container"}>
    				<div id={"pills-tab3Content"} className={"tab-content"}>
    					
            <TabPanel
                index={0}
                isActive={true}
                content="From seamless transfers to tailor-made multi-day adventures, we create unforgettable travel experiences, combining personalized service, local expertise and a passion for showcasing the very best of South Africa to travellers from around the world."
            />
        
    				</div>
    				<div className={"about-content-bottom"}>
    					
            <CounterArea />
        
    				</div>
    			</div>
    		</div>
    		<div className={"elementor-element elementor-element-b826728 elementor-align-left elementor-mobile-align-center elementor-widget elementor-widget-button"} data-widget_type={"button.default"}>
    			<div className={"elementor-widget-container"}>
    				<div className={"elementor-button-wrapper"}>
    					
                <ElementorButton label="MORE ABOUT US" />
            
    				</div>
    			</div>
    		</div>
    	</div>
    	<div className={"elementor-element elementor-element-4761343b elementor-widget elementor-widget-image"} data-widget_type={"image.default"}>
    		<div className={"elementor-widget-container"}>
    			<Img id="3" />
    		</div>
    	</div>
    </div>
}


export default JourneyAbout
