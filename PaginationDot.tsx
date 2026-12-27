import React from 'react'
import type { JSX } from 'react/jsx-runtime'



    
// Component

        function PaginationDot({
            isActive = false
        }: {
            isActive?: boolean;
        }) {
            return (
                <div className={`dot${isActive ? " active" : ""}`}>
                </div>
            );
        }
    

export default PaginationDot
