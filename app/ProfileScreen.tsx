import React from 'react';
import RootLayout from '../components/layout/RootLayout';
import ProfileContent from './src/Profile/index';

const ProfileScreen: React.FC = () => {
    return (
        <RootLayout
            currentScreen="Profile"
        >
            <ProfileContent />
        </RootLayout>
    );
};

export default ProfileScreen;