import React from "react";
import { useNavigate } from "react-router-dom";
import "./NavBtns.css";

export default function NavBtns({ back, next }) {
    const navigate = useNavigate();

    return (
        <div className="nav-btns">
            {back && (
                <button className="nav-btn" onClick={() => navigate(back)}>
                    <span className="nav-arrow">←</span>
                </button>
            )}

            {next && (
                <button className="nav-btn" onClick={() => navigate(next)}>
                    <span className="nav-arrow">→</span>
                </button>
            )}
        </div>
    );
}
