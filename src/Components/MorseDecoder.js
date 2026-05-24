import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  Clipboard,
  ToastAndroid,
  Platform,
} from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import {MORSE_CODE} from '../Helpers/MorseDict.js';

// Cria o dicionário reverso dinamicamente { '.-': 'A', '-...': 'B', ... }
const REVERSE_MORSE_CODE = Object.entries(MORSE_CODE).reduce(
  (acc, [key, value]) => {
    if (value) acc[value] = key;
    return acc;
  },
  {},
);

export default function MorseDecoder({onTextDecoded}) {
  const [morseInput, setMorseInput] = useState('');
  const [decodedText, setDecodedText] = useState('');

  const handleMorseChange = input => {
    // Permite apenas caracteres válidos de morse (ponto, traço, espaço e barra)
    const sanitized = input.replace(/[^.\-\s\/]/g, '');
    setMorseInput(sanitized);

    if (!sanitized.trim()) {
      setDecodedText('');
      return;
    }

    // O caractere '/' separa palavras, espaços simples separam letras
    const words = sanitized.split('/');
    const translated = words
      .map(word =>
        word
          .trim()
          .split(' ')
          .map(letter => REVERSE_MORSE_CODE[letter] || '?')
          .join(''),
      )
      .join(' ');

    setDecodedText(translated);
    if (onTextDecoded) onTextDecoded(translated);
  };

  const copyToClipboard = () => {
    if (!decodedText) return;
    Clipboard.setString(decodedText);
    if (Platform.OS === 'android') {
      ToastAndroid.show('Texto copiado!', ToastAndroid.SHORT);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Cole o código Morse aqui (ex: ... --- ...)"
        placeholderTextColor="#888"
        value={morseInput}
        onChangeText={handleMorseChange}
        autoCapitalize="none"
        autoCorrect={false}
      />

      <View style={styles.resultContainer}>
        <Text style={styles.resultText}>
          {decodedText || 'O texto traduzido aparecerá aqui'}
        </Text>
        {decodedText.length > 0 && (
          <TouchableOpacity style={styles.copyButton} onPress={copyToClipboard}>
            <FontAwesome5 name="copy" size={18} color="#007AFF" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#1E1E1E',
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 45,
    backgroundColor: '#2A2A2A',
    color: '#FFD700', // Destaca que a entrada é Morse
    borderRadius: 6,
    paddingHorizontal: 12,
    fontSize: 16,
    marginBottom: 10,
    letterSpacing: 2,
  },
  resultContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2A2A2A',
    borderRadius: 6,
    padding: 12,
    minHeight: 45,
  },
  resultText: {
    color: '#FFF',
    fontSize: 16,
    flex: 1,
  },
  copyButton: {
    paddingLeft: 10,
  },
});
