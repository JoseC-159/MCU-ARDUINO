import React from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import { styles } from './styles';

interface BottomBarProps {
    currentScreen: string;
    onHomePress: () => void;
    onStatusPress: () => void;
}

const BottomBar: React.FC<BottomBarProps> = ({
                                                 currentScreen,
                                                 onHomePress,
                                                 onStatusPress
                                             }) => {
    return (
        <View style={styles.container}>
            <TouchableOpacity
                onPress={onHomePress}
                style={[
                    styles.button,
                    currentScreen === 'MainMenu' && styles.activeButton
                ]}
            >
                <Image
                    source={require('@/assets/icons/home.png')}
                    style={[
                        styles.icon,
                        currentScreen === 'MainMenu' && styles.activeIcon
                    ]}
                />
            </TouchableOpacity>

            <TouchableOpacity
                onPress={onStatusPress}
                style={[
                    styles.button,
                    currentScreen === 'StatusMenu' && styles.activeButton
                ]}
            >
                <Image
                    source={require('@/assets/icons/status.png')}
                    style={[
                        styles.icon,
                        currentScreen === 'StatusMenu' && styles.activeIcon
                    ]}
                />
            </TouchableOpacity>
        </View>
    );
};

export default BottomBar;