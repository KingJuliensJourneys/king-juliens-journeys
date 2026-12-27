import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import Menu_list from './icons/Menu_list.tsx'
import Close_cross from './icons/Close_cross.tsx'


// Component
function MenuToggle() {
    return <div className={"elementor-menu-toggle sf-hidden"} role={"button"} tabIndex={"0"}>
    	<Menu_list />
    	<Close_cross />
    </div>
}


export default MenuToggle
