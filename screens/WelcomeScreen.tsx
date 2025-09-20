import React from 'react';
import { Header } from '../components/Header';
import { WelcomeCard } from '../components/WelcomeCard';

interface WelcomeScreenProps {
    onStart: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
    return (
        <div className="animate-fade-in">
            <Header />
            <WelcomeCard onStart={onStart} />
        </div>
    );
};
