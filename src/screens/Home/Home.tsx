import React, { useState } from 'react';
import { View, Text, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { styles } from './Style';

import { BatLogo } from '../../components/BatLogo/BatLogo';
import { BatTextInput } from '../../components/BatTextInput/BatTextInput';
import { BatButton } from '../../components/BatButton/BatButton';

export default function Home() {
    const [isFormVisible, setFormVisible] = useState(false);

    function handleActivateSignal() {
        setFormVisible(true);
    }

    function handleSend() {
        // Lógica para enviar o formulário
        console.log('Formulário enviado!');
        setFormVisible(false); // Opcional: volta para a tela inicial após enviar
    }

    return (
        <View style={styles.appContainer}>
            <StatusBar style="light" />

            <View style={styles.logoContainer}>
                <BatLogo />
            </View>

            { !isFormVisible ? (
                // Tela 1: Botão de Ativar
                <View style={styles.inputContainer}>
                    <BatButton onPress={handleActivateSignal} title="ATIVAR BAT SINAL" />
                </View>
            ) : (
                // Tela 2: Formulário
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.formContainer}
                >
                    <ScrollView>
                        <Text style={styles.formTitle}>Formulário</Text> 

                        <BatTextInput placeholder='Nome Completo' />
                        <BatTextInput placeholder='Telefone (Ex: 11 99999-9999)' />
                        <BatTextInput placeholder='Localização Atual' isMultiline={true} />
                        <BatTextInput placeholder='Observações' isMultiline={true} />
                        <BatButton onPress={handleSend} title="ENVIAR" />
                    </ScrollView>
                </KeyboardAvoidingView>
            )}
        </View>
    );
}