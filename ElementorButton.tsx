import React from 'react'
import type { JSX } from 'react/jsx-runtime'



// Component

        function ElementorButton({ label }: { label: string }) {
            return (
                <a className={"elementor-button elementor-button-link elementor-size-sm"}>
                    <span className={"elementor-button-content-wrapper"}>
                        <span className={"elementor-button-text"}>
                            {label}
                        </span>
                    </span>
                </a>
            );
        }
    

export default ElementorButton
