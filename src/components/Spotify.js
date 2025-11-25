// useState = store data
// useEffect = run code when the component loads
import React, { useEffect, useState } from "react";
import Carousel from "react-bootstrap/Carousel";
import { motion } from "framer-motion";
import "../pages/Spotify.css";
import shawnBG from "../images/ShawnMendesBG.png";
import NavBtns from "./NavBtns";


function Spotify() {
    // "tracks" will store the top songs from Spotify
    // setTracks allows us to update it
    const [tracks, setTracks] = useState([]);

    // useEffect runs once when the component first loads
    useEffect(() => {

        // Spotify API credentials
        const clientId = "61bebbc445f74e469b4c137d58e9887d";
        const clientSecret = "16858729111c46f9b222334bed74c3ae";

        // STEP 1: Get an access token from Spotify
        fetch("https://accounts.spotify.com/api/token", {
            method: "POST",
            headers: {
                // Required by Spotify
                "Content-Type": "application/x-www-form-urlencoded",
                // Spotify requires: "Basic base64(clientId:clientSecret)"
                Authorization: "Basic " + btoa(clientId + ":" + clientSecret),
            },
            // This tells Spotify we just want a simple server-to-server token
            body: "grant_type=client_credentials",
        })
            // Convert the response to JSON
            .then((res) => res.json())
            .then((data) => {
                // "access_token" is needed for all future requests
                const token = data.access_token;

                // Shawn Mendes' Spotify artist ID
                const artistId = "7n2wHs1TKAczGzO7Dd2rGr";

                // STEP 2: Get the artist's top tracks using our token
                return fetch(
                    `https://api.spotify.com/v1/artists/${artistId}/top-tracks?market=US`,
                    {
                        headers: { Authorization: `Bearer ${token}` },
                    }
                );
            })
            .then((res) => res.json())
            // Save the track data into our "tracks" state variable
            .then((data) => setTracks(data.tracks))

            // If something goes wrong, log the error
            .catch((err) => console.error(err));
    }, []); // Empty array = run only once on page load


    // Component Output
    return (
        // Animated section (fades in when page loads)
        <motion.section
            className="spotify-section"
            style={{
                backgroundImage: `url(${shawnBG})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
        >
            {/* Dark overlay for readability */}
            <div className="spotify-overlay"></div>

            <div className="spotify-content">
                <h1>Shawn Mendes</h1>
                <p>My favorite artist’s top tracks</p>

                {/* If tracks haven't loaded yet, show "Loading..." */}
                {tracks.length === 0 ? (
                    <p className="loading">Loading...</p>
                ) : (
                    // If tracks are loaded, show the carousel
                    <div className="spotify-carousel-container">
                        <Carousel interval={3000} indicators={false} fade>
                            {tracks.map((track) => (
                                <Carousel.Item key={track.id}>
                                    <div className="spotify-card">
                                        {/* Track album image */}
                                        <img
                                            src={track.album.images[0].url}
                                            alt={track.name}
                                        />
                                        <div className="spotify-info">
                                            {/* Track name */}
                                            <h3>{track.name}</h3>
                                        </div>
                                    </div>
                                </Carousel.Item>
                            ))}
                        </Carousel>
                    </div>
                )}
            </div>

            {/* Navigation to other pages */}
            <NavBtns
                back="/about"
                next="/hobbies"
            />
        </motion.section>
    );
}

export default Spotify;
