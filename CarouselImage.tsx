import React from 'react'
import type { JSX } from 'react/jsx-runtime'



    
// Component

        function CarouselImage({ imageUrl }: { imageUrl: string }) {
            return (
                <a>
                    <div
                        className={"elementor-carousel-image"}
                        role={"img"}
                        style={{ backgroundImage: `url(${imageUrl})` }}
                    >
                    </div>
                </a>
            )
        }
    

export default CarouselImage
