//TASK-5
//POST CARD APPLICATION LIKE TASK

import React, { useState } from 'react';
import './PostCardApp.css';

import prabhas from '../assets/Task5-images/prabhas.jpg';
import car from '../assets/Task5-images/car.jpg';

export default function PostCard(props) {

    const [isLiked, setIsLiked] = useState(false);

    const handleLike = () => {
        setIsLiked(!isLiked);
    };

    return (
        <div className="post-card">

            {/* Profile Section */}
            <div className="profile-section">
                <img
                    src={prabhas}
                    alt="Profile"
                    className="profile-img"
                />

                <h3>{props.username || "Prabhas"}</h3>
            </div>

            {/* Post Image */}
            <img
                src={car}
                alt="Nature"
                className="post-img"
            />

            {/* Like Section */}
            <div className="post-actions">

                <button onClick={handleLike} className="like-btn">
                    {isLiked ? "❤️" : "🤍"}
                </button>

                <span>
                    {isLiked ? "1 Like" : "0 Likes"}
                </span>

            </div>

            {/* Nature Caption */}
            <div className="caption-section">
                <p>
                    {props.caption || "Luxury isn't a choice, it's a lifestyle. 🔥👑"}
                </p>
            </div>

        </div>
    );
}
