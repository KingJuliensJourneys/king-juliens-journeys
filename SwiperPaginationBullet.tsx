import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import SwiperPagination from './SwiperPagination.tsx'


    
// Component

        function SwiperPaginationBullet({
            isActive = false
        }: {
            isActive?: boolean;
        }) {
            return (
                <span
                    className={`swiper-pagination-bullet${isActive ? " swiper-pagination-bullet-active" : ""}`}
                    tabIndex={0}
                    role={"button"}
                >
                </span>
            );
        }
    

export default SwiperPaginationBullet
