import React from 'react'
import type { JSX } from 'react/jsx-runtime'



    
// Component

        function DropdownSubmenu({ id }: { id: string }) {
            return (
                <ul
                    className="sub-menu elementor-nav-menu--dropdown sf-hidden"
                    id={id}
                    role="group"
                >
                </ul>
            )
        }
    

export default DropdownSubmenu
