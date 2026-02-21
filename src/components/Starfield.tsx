"use client";

import { useEffect, useRef, useCallback } from "react";

interface Star {
    x: number;
    y: number;
    size: number;
    brightness: number;
    twinkleSpeed: number;
    twinklePhase: number;
}

export default function Starfield() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const starsRef = useRef<Star[]>([]);
    const mouseRef = useRef({ x: 0, y: 0 });
    const targetRef = useRef({ x: 0, y: 0 });
    const animationRef = useRef<number>(0);

    const initStars = useCallback(() => {
        const stars: Star[] = [];
        const starCount = Math.floor((window.innerWidth * window.innerHeight) / 8000);
        const minStars = 150;
        const maxStars = 400;
        const count = Math.min(Math.max(starCount, minStars), maxStars);

        for (let i = 0; i < count; i++) {
            stars.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                size: Math.random() * 1.8 + 0.5,
                brightness: Math.random() * 0.5 + 0.3,
                twinkleSpeed: Math.random() * 0.02 + 0.005,
                twinklePhase: Math.random() * Math.PI * 2,
            });
        }
        starsRef.current = stars;
    }, []);

    const handleMouseMove = useCallback((e: MouseEvent) => {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        targetRef.current = {
            x: (e.clientX - centerX) / centerX,
            y: (e.clientY - centerY) / centerY,
        };
    }, []);

    const handleResize = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initStars();
    }, [initStars]);

    const animate = useCallback(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return;

        // Smooth mouse following
        mouseRef.current.x += (targetRef.current.x - mouseRef.current.x) * 0.05;
        mouseRef.current.y += (targetRef.current.y - mouseRef.current.y) * 0.05;

        // Clear canvas with semi-transparent black for trail effect
        ctx.fillStyle = "rgba(1, 1, 1, 0.15)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw stars
        const time = Date.now() * 0.001;
        const parallaxX = mouseRef.current.x * 25;
        const parallaxY = mouseRef.current.y * 25;

        starsRef.current.forEach((star) => {
            // Calculate parallax offset based on star size (smaller stars move more = depth effect)
            const depthFactor = star.size * 0.5;
            const offsetX = parallaxX * depthFactor;
            const offsetY = parallaxY * depthFactor;

            // Wrap stars around screen edges
            let x = ((star.x + offsetX) % canvas.width + canvas.width) % canvas.width;
            let y = ((star.y + offsetY) % canvas.height + canvas.height) % canvas.height;

            // Twinkle effect
            const twinkle = Math.sin(time * star.twinkleSpeed * 10 + star.twinklePhase);
            const alpha = star.brightness * (0.6 + twinkle * 0.4);

            // Draw star
            ctx.beginPath();
            ctx.arc(x, y, star.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(246, 246, 246, ${alpha})`;
            ctx.fill();

            // Add glow for larger stars
            if (star.size > 1.2) {
                const gradient = ctx.createRadialGradient(x, y, 0, x, y, star.size * 3);
                gradient.addColorStop(0, `rgba(200, 200, 255, ${alpha * 0.3})`);
                gradient.addColorStop(1, "rgba(200, 200, 255, 0)");
                ctx.beginPath();
                ctx.arc(x, y, star.size * 3, 0, Math.PI * 2);
                ctx.fillStyle = gradient;
                ctx.fill();
            }
        });

        animationRef.current = requestAnimationFrame(animate);
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initStars();

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("resize", handleResize);

        animationRef.current = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("resize", handleResize);
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, [animate, handleMouseMove, handleResize, initStars]);

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
            style={{ background: "transparent" }}
        />
    );
}
