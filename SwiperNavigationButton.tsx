import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import Left_chevron from './icons/Left_chevron.tsx'
import Right_chevron from './icons/Right_chevron.tsx'


// Component

        function SwiperNavigationButton({
            direction
        }: {
            direction: "prev" | "next";
        }) {
            return (
                <div
                    className={`elementor-swiper-button elementor-swiper-button-${direction}`}
                    role={"button"}
                    tabIndex={"0"}
                >
                    {direction === "prev" ? <Left_chevron /> : <Right_chevron />}
                </div>
            );
        }
    

export default SwiperNavigationButton
