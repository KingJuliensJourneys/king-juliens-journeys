import React from 'react'
import type { JSX } from 'react/jsx-runtime'



// Component

        function CounterArea({
            value = "\u00A0"
        }: {
            value?: string | number;
        }) {
            return (
                <div className="counter-area">
                    <div className="content">
                        <div className="number">
                            {value}
                        </div>
                    </div>
                </div>
            );
        }
    

export default CounterArea
