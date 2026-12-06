import React from "react";

export interface FrameSliderProps {
    isUsingSlider: boolean;
    onIsUsingSliderChange: (isUsingSlider: boolean) => void;
    value: number;
    onChange: (value: number) => void;
    min: number;
    max: number;
    step?: number;
}

// a "Use Frame Slider" checkbox next to a range input. While unchecked, the slider is disabled
// so the parent can autoplay through its frames
export const FrameSlider = ({
    isUsingSlider,
    onIsUsingSliderChange,
    value,
    onChange,
    min,
    max,
    step = 1,
}: FrameSliderProps) => {
    return (
        <div className="mt-2 flex flex-row items-center gap-2">
            <label className="flex items-center gap-1 whitespace-nowrap text-sm">
                <input
                    type="checkbox"
                    checked={isUsingSlider}
                    onChange={(event) => onIsUsingSliderChange(event.currentTarget.checked)}
                />
                Use Frame Slider
            </label>
            <input
                type="range"
                disabled={!isUsingSlider}
                className="w-full"
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                min={min}
                max={max}
                step={step}
            />
        </div>
    );
};
