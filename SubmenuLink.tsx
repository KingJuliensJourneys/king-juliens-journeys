import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import Downward_chevron from './icons/Downward_chevron.tsx'


    
// Component

        function SubmenuLink({
            label,
            id,
            isAnchor = false
        }: {
            label: string;
            id: string;
            isAnchor?: boolean;
        }) {
            return (
                <a
                    className={`elementor-item${isAnchor ? ' elementor-item-anchor' : ''} has-submenu`}
                    id={id}
                >
                    {label}
                    <span className={"sub-arrow"}>
                        <Downward_chevron />
                    </span>
                </a>
            );
        }
    

export default SubmenuLink
