import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import IconList from './IconList.tsx'


    
// Component

        function IconListLink({ label }: { label: string }) {
            return (
                <a>
                    <span className={"elementor-icon-list-text"}>
                        {label}
                    </span>
                </a>
            );
        }
    

export default IconListLink
