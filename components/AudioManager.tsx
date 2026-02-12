import React, { useEffect, useRef, useState } from 'react';

interface AudioManagerProps {
    isMuted: boolean;
}

const AudioManager: React.FC<AudioManagerProps> = ({ isMuted }) => {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [hasInteracted, setHasInteracted] = useState(false);

    useEffect(() => {
        try {
            const audio = new Audio('https://cdn.pixabay.com/download/audio/2022/03/15/audio_821379659b.mp3?filename=car-engine-start-and-idle-sound-effect-1.mp3');
            audio.loop = true;
            audio.volume = 0.2;
            audio.onerror = () => {
                console.warn('Audio failed to load (possibly blocked by proxy). Audio feature disabled.');
            };
            audioRef.current = audio;
        } catch (e) {
            console.warn('Audio initialization failed:', e);
        }

        const handleInteraction = () => {
            setHasInteracted(true);
            window.removeEventListener('click', handleInteraction);
        };
        window.addEventListener('click', handleInteraction);

        return () => {
            audioRef.current?.pause();
            window.removeEventListener('click', handleInteraction);
        };
    }, []);

    useEffect(() => {
        if (!audioRef.current || !hasInteracted) return;

        if (isMuted) {
            audioRef.current.pause();
        } else {
            audioRef.current.play().catch(e => console.error("Audio play failed:", e));
        }
    }, [isMuted, hasInteracted]);

    return null; // Headless component
};

export default AudioManager;
