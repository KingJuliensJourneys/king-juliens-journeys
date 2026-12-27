import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import IconList from './IconList.tsx'


// Component

        function IconListDescription({ text }: { text: string }) {
            return (
                <ul className={"elementor-icon-list-items"}>
                    <li className={"elementor-icon-list-item"}>
                        <span className={"elementor-icon-list-text"}>
                            {text}
                        </span>
                    </li>
                </ul>
            );
        }
    

export default IconListDescription
