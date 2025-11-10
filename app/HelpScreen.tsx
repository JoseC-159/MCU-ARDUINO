import React from 'react';
import HelpContent from './src/Help';
import RootLayout from '@/components/layout/RootLayout';

const HelpScreen = () => {
    return (
        <RootLayout
            currentScreen="Help"
        >
            <HelpContent />
        </RootLayout>
    );
};

export default HelpScreen;