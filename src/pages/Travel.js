// React: useRef (to access the globe instance) and useEffect (runs after component loads)
import { useEffect, useRef } from "react";
import Globe from "react-globe.gl";
import { motion } from "framer-motion";
// Three.js (used to build custom 3D location pins + labels)
import * as THREE from "three";
import "../pages/Travel.css";
import travelBG from "../images/TravelBG.png";
import NavBtns from "../components/NavBtns";

// MAIN Travel Component
function Travel() {

    // Ref used to control the globe instance (rotation, camera, etc.)
    const globeRef = useRef();

    // Places you’ve visited — lat/lng coordinates + name
    const visitedPlaces = [
        { lat: 40.7128, lng: -74.0060, name: "New York" },
        { lat: 47.6062, lng: -122.3321, name: "Seattle" },
        { lat: 41.8781, lng: -87.6298, name: "Chicago" },
        { lat: 44.8408, lng: -93.2983, name: "Bloomington" },
        { lat: 38.6270, lng: -90.1994, name: "St. Louis" },
        { lat: 26.4499, lng: 74.6399, name: "Ajmer" },
        { lat: 22.7196, lng: 75.8577, name: "Indore" },
        { lat: 43.6532, lng: -79.3832, name: "Toronto" },
        { lat: 25.276987, lng: 55.296249, name: "Dubai" },
        { lat: 18.7326, lng: -87.7094, name: "Costa Maya" },
        { lat: 25.0343, lng: -77.3963, name: "Bahamas" },
        { lat: 20.42298, lng: -86.92234, name: "Cozumel" },
        { lat: 17.3850, lng: 78.4867, name: "Hyderabad" },
        { lat: 36.1699, lng: -115.1398, name: "Las Vegas" },
        { lat: 34.0522, lng: -118.2437, name: "Los Angeles" }
    ];

    // Location Pin
    const createLocationPin = () => {
        const group = new THREE.Group();

        // Build teardrop outline points
        const points = [];
        const width = 0.6;
        const height = 1.8;

        // Generate 2D curved profile to be revolved into 3D shape
        for (let i = 0; i < 20; i++) {
            const t = i / 19; // percent along curve (0–1)
            const x = Math.sin(Math.PI * t) * width;  // bulge sideways
            const y = (t - 0.5) * height;             // vertical stretch
            points.push(new THREE.Vector2(x, y));
        }

        // Turn the 2D curve into a 3D teardrop by spinning it around the Y-axis
        const latheGeo = new THREE.LatheGeometry(points, 64);
        const latheMat = new THREE.MeshStandardMaterial({
            color: "#f58ff4",
            emissive: "#f58ff4",
            emissiveIntensity: 0.65,
            roughness: 0.35,
            metalness: 0.1
        });

        const pin = new THREE.Mesh(latheGeo, latheMat);

        // Add the white circle (like the real Google Maps pin)
        const holeGeo = new THREE.CircleGeometry(0.32, 32);
        const holeMat = new THREE.MeshBasicMaterial({ color: "white" });
        const hole = new THREE.Mesh(holeGeo, holeMat);
        hole.position.z = 0.01;   // slightly forward
        hole.position.y = 0.1;
        pin.add(hole);

        // Flip pin upside down so the point faces earth
        pin.rotation.x = Math.PI;

        // Make it bigger so it's visible on the globe
        group.scale.set(2.3, 2.3, 2.3);

        group.add(pin);

        return group;
    };


    // Floating Label Above Pin (City Name)
    const createLabel = (text) => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        ctx.font = "34px Arial";
        const padding = 30;

        // Canvas width based on text width
        canvas.width = ctx.measureText(text).width + padding * 2;
        canvas.height = 70;

        ctx.font = "34px Arial";
        ctx.fillStyle = "white";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(text, canvas.width / 2, canvas.height / 2);

        // Convert canvas to texture used on a 2D sprite
        const texture = new THREE.CanvasTexture(canvas);
        const sprite = new THREE.Sprite(
            new THREE.SpriteMaterial({
                map: texture,
                transparent: true
            })
        );

        // Make the label large enough to read
        sprite.scale.set(35, 10, 1);

        return sprite;
    };


    // Setup Globe (runs only once)
    useEffect(() => {
        const globe = globeRef.current;

        // Auto rotate globe
        globe.controls().autoRotate = true;
        globe.controls().autoRotateSpeed = 1.5;

        // Viewing distance limits
        globe.controls().minDistance = 200;
        globe.controls().maxDistance = 500;

        // Ambient light (soft light everywhere)
        globe.scene().add(new THREE.AmbientLight(0xffffff, 1.2));

        // Directional light (sun-like light)
        const dir = new THREE.DirectionalLight(0xffffff, 1.3);
        dir.position.set(5, 3, 5);
        globe.scene().add(dir);
    }, []);


    return (
        <motion.section
            className="travel-section"
            style={{
                backgroundImage: `url(${travelBG})`,
                backgroundSize: "cover",
                backgroundPosition: "center"
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
        >
            <div className="travel-overlay"></div>

            <div className="travel-content">
                <h1>Some of The Places I Have Traveled</h1>

                <div className="globe-container">
                    <Globe
                        ref={globeRef}

                        // Earth textures
                        globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
                        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"

                        backgroundColor="rgba(0,0,0,0)"  // transparent background

                        // Data to place pins on the globe
                        objectsData={visitedPlaces}

                        // Create the custom 3D pin + label for each place
                        objectThreeObject={(d) => {
                            const pin = createLocationPin();
                            const label = createLabel(d.name);

                            const group = new THREE.Group();
                            group.add(pin);
                            group.add(label);

                            return group;
                        }}

                        // Disable default hover tooltip
                        objectLabel={() => ""}

                        // Position pins correctly on the globe every frame
                        objectThreeObjectUpdate={(obj, d) => {
                            const { lat, lng } = d;

                            // Slightly above the globe surface
                            const r = 1.01;
                            const { x, y, z } = globeRef.current.getCoords(lat, lng, r);

                            // Move entire group (pin + label)
                            obj.position.set(x, y, z);

                            // Make the pin face outward from the globe
                            obj.lookAt(0, 0, 0);

                            // Move label above pin
                            obj.children[1].position.set(0, 5, 0);
                        }}
                    />
                </div>
            </div>

            <NavBtns
                back="/timeline"
                next="/visionboard"
            />
        </motion.section>
    );
}

export default Travel;
