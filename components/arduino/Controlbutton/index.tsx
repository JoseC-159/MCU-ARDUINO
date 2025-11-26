import React from 'react';
import { TouchableOpacity, Text, Image } from 'react-native';
import { styles } from './styles';

interface ControlButtonProps {
    title: string;
    icon: any;
    onPress: () => void;
    isActive?: boolean;
    disabled?: boolean;
}

const ControlButton: React.FC<ControlButtonProps> = ({
                                                         title,
                                                         icon,
                                                         onPress,
                                                         isActive = false,
                                                         disabled = false
                                                     }) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={[styles.button, isActive && styles.activeButton, disabled && styles.disabledButton]}
            disabled={disabled}
        >
            <Image
                source={icon}
                style={[styles.icon, isActive && styles.activeIcon, disabled && styles.disabledIcon]}
            />
            <Text style={[styles.text, isActive && styles.activeText, disabled && styles.disabledTitle]}>
                {title}
            </Text>
        </TouchableOpacity>
    );
};

export default ControlButton;