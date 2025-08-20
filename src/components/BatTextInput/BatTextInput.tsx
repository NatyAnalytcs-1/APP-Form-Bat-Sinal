import React from 'react';
import { TextInput } from 'react-native';
import { styles } from './BatTextInputStyles';

interface BatTextInputProps {
    placeholder: string;
    isMultiline?: boolean;
}

export function BatTextInput({ placeholder, isMultiline = false }: BatTextInputProps) {
  return (
    <TextInput
        style={isMultiline ? styles.inputMultiline : styles.input}
        placeholder={placeholder}
        multiline={isMultiline}
    />
  );
}