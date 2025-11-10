import React from 'react';
import AboutContent from './src/About';
import RootLayout from '@/components/layout/RootLayout';

const AboutScreen = () => {
    return (
        <RootLayout
            currentScreen="About"
        >
            <AboutContent />
        </RootLayout>
    );
};

export default AboutScreen;