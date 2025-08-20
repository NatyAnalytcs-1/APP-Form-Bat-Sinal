import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { styles } from './BatButtonStyles';

interface BatButtonProps {
    onPress: () => void;
    title: string;
}

export function BatButton({ onPress, title }: BatButtonProps) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}