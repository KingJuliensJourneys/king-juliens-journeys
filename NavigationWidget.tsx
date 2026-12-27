import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import MenuToggle from './MenuToggle.tsx'
import DropdownNavigation from './DropdownNavigation.tsx'
import NavigationMenu from './NavigationMenu.tsx'


// Component
function NavigationWidget() {
    return <div className={"elementor-element elementor-element-878cd9a elementor-nav-menu__align-center elementor-nav-menu--stretch elementor-nav-menu__text-align-center elementor-nav-menu--dropdown-tablet elementor-nav-menu--toggle elementor-nav-menu--burger elementor-widget elementor-widget-nav-menu"} data-widget_type={"nav-menu.default"}>
    	<div className={"elementor-widget-container"}>
    		<nav className={"elementor-nav-menu--main elementor-nav-menu__container elementor-nav-menu--layout-horizontal e--pointer-underline e--animation-fade"}>
    			
            <NavigationMenu />
        
    		</nav>
    		<MenuToggle />
    		<DropdownNavigation />
    	</div>
    </div>
}


export default NavigationWidget
