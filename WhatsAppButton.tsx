import React from 'react'
import type { JSX } from 'react/jsx-runtime'



// Component

        function WhatsAppButton({
            label = "Let Us Help"
        }: {
            label?: string;
        }) {
            return (
                <a role="button" tabIndex={0} className="qlwapp__button qlwapp__button--button">
                    <i className="qlwapp__icon qlwapp-whatsapp-icon"></i>
                    <span className="qlwapp__text">
                        {label}
                    </span>
                </a>
            );
        }
    

export default WhatsAppButton
