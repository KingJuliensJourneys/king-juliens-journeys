import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import IconListLink from './IconListLink.tsx'


        type IconListData = {
            labels: string[];
        };
    
// Component

        function IconList({ dataId }: { dataId: string }) {
            const { labels } = getIconListData(dataId);

            return (
                <ul className="elementor-icon-list-items">
                    {labels.map((label, index) => (
                        <IconListItem key={index} label={label} />
                    ))}
                </ul>
            );
        }
    

// Subcomponents

        function IconListItem({ label }: { label: string }) {
            return (
                <li className="elementor-icon-list-item">
                    <IconListLink label={label} />
                </li>
            );
        }
    


        function getIconListData(id: string): IconListData {
            const key = String(id);

            switch (key) {
                case "0":
                    return {
                        labels: [
                            "Tours",
                            "Safaris",
                            "Transfer Services",
                            "Destinations "
                        ]
                    };
                case "1":
                    return {
                        labels: [
                            "Terms & Conditions",
                            "Privacy & Cookies Policy",
                            "Cancellation Policy",
                            "Enquire or Contact Us"
                        ]
                    };
                default:
                    return {
                        labels: []
                    };
            }
        }
    

export default IconList
