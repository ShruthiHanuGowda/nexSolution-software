import { Avatar } from '@mui/material';
import React, { useState } from 'react';

interface CustomerAvatarProps {
    name?: string;
    imageSrc?: string;
    size?: number;
}

const avatarColors = [
    '#1abc9c', // Turquoise
    '#2ecc71', // Emerald
    '#3498db', // Peter River
    '#9b59b6', // Amethyst
    '#34495e', // Wet Asphalt
    '#16a085', // Green Sea
    '#27ae60', // Nephritis
    '#2980b9', // Belize Hole
    '#8e44ad', // Wisteria
    '#2c3e50', // Midnight Blue
    '#f1c40f', // Sunflower
    '#e67e22', // Carrot
    '#e74c3c', // Alizarin
    '#f39c12', // Orange
    '#d35400', // Pumpkin
    '#c0392b', // Pomegranate
];

const getRandomNudeColor = (): string => {
    return avatarColors[Math.floor(Math.random() * avatarColors.length)];
};

const CustomerAvatar: React.FC<CustomerAvatarProps> = ({ name, imageSrc, size = 36 }) => {
    const [imageError, setImageError] = useState(false);
    const firstChar = name?.charAt(0).toUpperCase();
    const backgroundColor = React.useMemo(() => getRandomNudeColor(), [name]);

    const handleImageError = () => {
        setImageError(true);
    };

    return (
        <Avatar
            src={!imageError ? imageSrc : undefined}
            alt={name}
            sx={{
                mb: '4px',
                width: size,
                height: size,
                bgcolor: (!imageSrc || imageError) ? backgroundColor : 'transparent',
                fontSize: `${size / 2}px`,
                color: '#ffffff', // White text for contrast
            }}
            imgProps={{
                onError: handleImageError,
            }}
        >
            {(!imageSrc || imageError) && firstChar}
        </Avatar>
    );
};

export default CustomerAvatar;