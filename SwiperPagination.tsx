import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import SwiperPaginationBullet from './SwiperPaginationBullet.tsx'


// Component

        function SwiperPagination({
            bulletCount,
            activeIndex
        }: {
            bulletCount: number;
            activeIndex: number;
        }) {
            return (
                <div className="swiper-pagination swiper-pagination-clickable swiper-pagination-bullets swiper-pagination-horizontal">
                    {Array.from({ length: bulletCount }, (_, index) => (
                        <SwiperPaginationBullet
                            key={index}
                            isActive={index === activeIndex}
                        />
                    ))}
                </div>
            );
        }
    

export default SwiperPagination
