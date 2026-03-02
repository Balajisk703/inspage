import { useMotionValue, useSpring } from "framer-motion";
import { useCallback } from "react";

export const useMouseParallax = (stiffness = 100, damping = 30) => {
    const x = useMotionValue(0.5);
    const y = useMotionValue(0.5);

    const springConfig = { stiffness, damping };
    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    const handleMouseMove = useCallback(
        (event: React.MouseEvent | MouseEvent) => {
            const { clientX, clientY, currentTarget } = event;
            const { left, top, width, height } = (
                currentTarget as HTMLElement
            ).getBoundingClientRect();

            const mouseX = (clientX - left) / width;
            const mouseY = (clientY - top) / height;

            x.set(mouseX);
            y.set(mouseY);
        },
        [x, y]
    );

    const handleMouseLeave = useCallback(() => {
        x.set(0.5);
        y.set(0.5);
    }, [x, y]);

    return {
        mouseX: springX,
        mouseY: springY,
        handleMouseMove,
        handleMouseLeave,
    };
};
