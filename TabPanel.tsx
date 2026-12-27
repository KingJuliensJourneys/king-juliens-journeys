import React from 'react'
import type { JSX } from 'react/jsx-runtime'



// Component

        function TabPanel({
            index,
            isActive,
            content
        }: {
            index: number;
            isActive: boolean;
            content: string;
        }) {
            return (
                <div
                    id={`content-${index}`}
                    className={`tab-pane fade${isActive ? " show active" : ""}`}
                    role="tabpanel"
                >
                    {content}
                </div>
            );
        }
    

export default TabPanel
