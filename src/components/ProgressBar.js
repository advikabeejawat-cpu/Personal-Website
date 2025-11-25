import React from "react";
import "./ProgressBar.css";
import { useLocation } from "react-router-dom";

export default function ProgressBar() {
    const location = useLocation();

    // Define page order for the bar
    const pages = [
        "/",
        "/about",
        "/spotify",
        "/hobbies",
        "/timeline",
        "/travel",
        "/visionboard"
    ];

    const currentIndex = pages.indexOf(location.pathname);
    const progress =
        currentIndex === -1
            ? 0
            : ((currentIndex + 1) / pages.length) * 100;

    return (
        <div className="progress-wrapper">
            <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
            ></div>
        </div>
    );
}
