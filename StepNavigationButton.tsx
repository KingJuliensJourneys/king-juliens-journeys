import React from 'react'
import type { JSX } from 'react/jsx-runtime'



// Component

        function StepNavigationButton({
            direction
        }: {
            direction: "prev" | "next";
        }) {
            return (
                <button
                    className={`nav-btn ${direction}-btn`}
                    id={`${direction}Btn`}
                >
                    {direction === "prev" ? "‹" : "›"}
                </button>
            );
        }
    

export default StepNavigationButton
