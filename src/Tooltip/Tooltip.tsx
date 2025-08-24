import React from "react";
import "./Tooltip.css";

interface TooltipProps{
    imageUrl: string;
    position: {x: number, y: number}
    isVisible: boolean
}

export const Tooltip: React.FC<TooltipProps> = ({
    imageUrl,
    position,
    isVisible
}) => {
    if(!isVisible) return null;

    return (
        <div
            className="tooltip"
            style={{
                position: 'fixed',
                top: position.y,
                left: position.x,
                zIndex: 1000,
                pointerEvents: 'none'
            }}
        >
            <img 
                src={imageUrl} 
                alt="Увеличенное фото" 
                className="tooltip-image"
            />
        </div>
    )
}