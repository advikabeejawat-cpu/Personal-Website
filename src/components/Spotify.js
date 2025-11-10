import React, { useEffect, useState } from 'react';
import Carousel from 'react-bootstrap/Carousel';

function Spotify() {
    const [tracks, setTracks] = useState([]);

    useEffect(() => {
        const clientId = '61bebbc445f74e469b4c137d58e9887d';
        const clientSecret = '16858729111c46f9b222334bed74c3ae';

        // Get token using Client Credentials
        fetch('https://accounts.spotify.com/api/token', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                Authorization:
                    'Basic ' + btoa(clientId + ':' + clientSecret),
            },
            body: 'grant_type=client_credentials',
        })
            .then((res) => res.json())
            .then((data) => {
                const token = data.access_token;

                // Replace with a public artist ID
                const artistId = '7n2wHs1TKAczGzO7Dd2rGr';
                return fetch(
                    `https://api.spotify.com/v1/artists/${artistId}/top-tracks?market=US`,
                    {
                        headers: { Authorization: `Bearer ${token}` },
                    }
                );
            })
            .then((res) => res.json())
            .then((data) => setTracks(data.tracks))
            .catch((err) => console.error(err));
    }, []);

    return (
        <div style={{ maxWidth: '400px', margin: '0 auto', textAlign: 'center', paddingTop: '120px' }}>
            <h2>My Favorite Artist's Top Tracks</h2>
            {tracks.length === 0 ? (
                <p>Loading...</p>
            ) : (
                <Carousel>
                    {tracks.map((track) => (
                        <Carousel.Item key={track.id}>
                            <img
                                className="d-block mx-auto"
                                src={track.album.images[0].url}
                                alt={track.name}
                                style={{ width: '100%', height: 'auto' }}
                            />
                            <Carousel.Caption>
                                <h5>{track.name}</h5>
                                <p>{track.artists.map((a) => a.name).join(', ')}</p>
                            </Carousel.Caption>
                        </Carousel.Item>
                    ))}
                </Carousel>
            )}
        </div>
    );
}

export default Spotify;
