import React from "react";
import "./VisionBoard.css";
import background from "../images/VisionBoardBG.png";
import NavBtns from "../components/NavBtns";

// GOALS (each dot on the vision board)
//  x & y = where the dot appears on the background (in percentages)
//  color = dot color depending on category
//  details = what appears inside the tooltip on hover
const goals = [
    {
        name: "Become a Software Engineer",
        x: 12,
        y: 20,
        color: "#c376f3",
        details: "Work in tech solving real world problems"
    },
    {
        name: "Intern at Big Tech",
        x: 22,
        y: 40,
        color: "#c376f3",
        details: "Apply for internships at top companies"
    },
    {
        name: "Get a Scholarship",
        x: 15,
        y: 65,
        color: "#c376f3",
        details: "Apply to academic & CS scholarships"
    },

    {
        name: "Learn New CS Languages",
        x: 60,
        y: 38,
        color: "#71b4e8",
        details: "Expand knowledge in modern programming languages"
    },
    {
        name: "Develop an App",
        x: 55,
        y: 65,
        color: "#71b4e8",
        details: "Publish a fully functional app"
    },

    {
        name: "Publish a Book",
        x: 80,
        y: 22,
        color: "#f378f2",
        details: "Write and publish my own book"
    },
    {
        name: "Start a Personal Blog",
        x: 78,
        y: 48,
        color: "#f378f2",
        details: "Share stories and projects online"
    },
];


// CATEGORY LEGEND (shows dot colors & labels)
const categories = [
    { label: "Career", color: "#c376f3" },
    { label: "Skills", color: "#71b4e8" },
    { label: "Creative", color: "#f378f2" },
];


// Custom Lines: decide which goals connect to which
const customConnections = [
    ["Become a Software Engineer", "Intern at Big Tech"],
    ["Intern at Big Tech", "Get a Scholarship"],
    ["Get a Scholarship", "Learn New CS Languages"],
    ["Learn New CS Languages", "Develop an App"],
    ["Develop an App", "Start a Personal Blog"],
    ["Start a Personal Blog", "Publish a Book"],
    ["Publish a Book", "Become a Software Engineer"],
];


// Converts goal names → coordinates → <line /> positions
function getLines(goals) {
    return customConnections
        .map(([from, to]) => {
            const a = goals.find((g) => g.name === from);
            const b = goals.find((g) => g.name === to);

            if (!a || !b) return null;

            return {
                x1: a.x,
                y1: a.y,
                x2: b.x,
                y2: b.y,
            };
        })
        .filter(Boolean); // remove nulls
}


// MAIN VisionBoard Component
export default function VisionBoard() {

    // All lines connecting the goals
    const lines = getLines(goals);

    return (
        <div className="vision-wrapper fade-in-page">

            {/* Background image (with subtle zoom animation) */}
            <div
                className="vision-board-bg bg-zoom"
                style={{ backgroundImage: `url(${background})` }}
            ></div>


            <div className="vision-board-content">

                {/* Title */}
                <h1 className="vision-title fade-in-delay">My Vision Board</h1>


                {/* SVG (Graphics) layer behind the dots → draws all connecting lines */}
                <svg className="connection-layer fade-in-delay">
                    {lines.map((line, index) => (
                        <line
                            key={index}
                            x1={`${line.x1}%`}
                            y1={`${line.y1}%`}
                            x2={`${line.x2}%`}
                            y2={`${line.y2}%`}
                            stroke="white"
                            strokeWidth="2"
                            strokeOpacity="0.35"
                            strokeLinecap="round"
                        />
                    ))}
                </svg>


                {/* Clickable / hoverable dots */}
                {goals.map((goal, index) => (
                    <div
                        key={index}
                        className="dot glow dot-appear"
                        style={{
                            left: `${goal.x}%`,
                            top: `${goal.y}%`,
                            backgroundColor: goal.color,
                        }}
                    >
                        {/* Always-visible text under/near the dot */}
                        <span className="dot-label">{goal.name}</span>

                        {/* Tooltip that shows on hover */}
                        <div className="dot-tooltip">
                            {goal.details}
                        </div>
                    </div>
                ))}


                {/* Color Legend (Career / Skills / Creative) */}
                <div className="color-key fade-in-delay">
                    {categories.map((cat, i) => (
                        <div key={i} className="key-item">
                            <div
                                className="key-color"
                                style={{ backgroundColor: cat.color }}
                            ></div>
                            <span className="key-label">{cat.label}</span>
                        </div>
                    ))}
                </div>

            </div>

            <NavBtns
                back="/travel"
                next="/"
            />
        </div>
    );
}
