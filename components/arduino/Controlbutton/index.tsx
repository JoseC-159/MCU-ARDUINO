import React from 'react';
import { TouchableOpacity, Text, Image } from 'react-native';
import { styles } from './styles';

interface ControlButtonProps {
    title: string;
    icon: any;
    onPress: () => void;
    isActive?: boolean;
}

const ControlButton: React.FC<ControlButtonProps> = ({
                                                         title,
                                                         icon,
                                                         onPress,
                                                         isActive = false
                                                     }) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={[styles.button, isActive && styles.activeButton]}
        >
            <Image
                source={icon}
                style={[styles.icon, isActive && styles.activeIcon]}
            />
            <Text style={[styles.text, isActive && styles.activeText]}>
                {title}
            </Text>
        </TouchableOpacity>
    );
};

export default ControlButton;