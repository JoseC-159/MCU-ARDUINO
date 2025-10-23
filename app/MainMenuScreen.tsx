import React from 'react';
import RootLayout from '@/components/layout/RootLayout';
import MainMenuContent from './src/MainMenu';

const MainMenuScreen: React.FC = () => {
    return (
        <RootLayout
            currentScreen="MainMenu"
            userName="Usuario Ejemplo"
        >
            <MainMenuContent />
        </RootLayout>
    );
};

export default MainMenuScreen;