import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import Img from './Img.tsx'


    
// Component

        function ImageLink({
            imageId,
            isOverlay = false
        }: {
            imageId: string;
            isOverlay?: boolean;
        }) {
            return (
                <a
                    target={isOverlay ? "_blank" : undefined}
                    style={isOverlay ? {
                        zIndex: "2147483647",
                        position: "absolute",
                        top: "8px",
                        left: "8px",
                        width: "16px",
                        height: "16px",
                        minWidth: "16px",
                        minHeight: "16px",
                        maxWidth: "16px",
                        maxHeight: "16px"
                    } : undefined}
                >
                    <Img id={imageId} />
                </a>
            );
        }
    

export default ImageLink
