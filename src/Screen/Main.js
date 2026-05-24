import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, TouchableOpacity, Clipboard, ToastAndroid, Platform } from 'react-native';
import Torch from 'react-native-torch';
import PureTone from 'react-native-pure-tone';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { MORSE_CODE } from '../Helpers/MorseDict.js';

// Componentes internos
import Title from '../Components/Title.js';
import WaveSetter from '../Components/WaveSetter.js';
import OutputButton from '../Components/OutputButton.js';
import MorseDecoder from '../Components/MorseDecoder.js'; // Novo componente

const DOT_DURATION = 100;
const DASH_DURATION = 300;
const INTRA_CHARACTER_GAP = 100;
const SHORT_GAP = 300;
const MEDIUM_GAP = 700;

export default function Main() {
  const [isEncoderMode, setIsEncoderMode] = useState(true); // Alternador de modo
  const [text, setText] = useState('');
  const [morse, setMorse] = useState('');
  const [isScreenFlash, setIsScreenFlash] = useState(false);

  const [frequency, setFrequency] = useState('440');
  const [isSquareWave, setIsSquareWave] = useState(true);

  // Atualiza o Morse a partir do Texto puro
  const handleTextChange = (input) => {
    setText(input);
    const converted = input
      .toUpperCase()
      .split('')
      .map(char => MORSE_CODE[char] || '')
      .join(' ')
      .replace(/\s+/g, ' ');
    setMorse(converted);
  };

  // Callback para quando o Decoder decodificar algo
  const handleMorseDecoded = (decodedText) => {
    setText(decodedText);
    // Regenera o morse limpo para os seletores de execução (Tela, som, lanterna)
    const converted = decodedText
      .toUpperCase()
      .split('')
      .map(char => MORSE_CODE[char] || '')
      .join(' ')
      .replace(/\s+/g, ' ');
    setMorse(converted);
  };

  const copyToClipboard = () => {
    if (!morse) return;
    Clipboard.setString(morse);
    if (Platform.OS === 'android') {
      ToastAndroid.show('Código Morse copiado!', ToastAndroid.SHORT);
    }
  };

  const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const playScreen = async () => {
    for (const char of morse) {
      if (char === '.') {
        setIsScreenFlash(true);
        await delay(DOT_DURATION);
        setIsScreenFlash(false);
        await delay(INTRA_CHARACTER_GAP);
      } else if (char === '-') {
        setIsScreenFlash(true);
        await delay(DASH_DURATION);
        setIsScreenFlash(false);
        await delay(INTRA_CHARACTER_GAP);
      } else if (char === ' ') {
        await delay(SHORT_GAP);
      } else if (char === '/') {
        await delay(MEDIUM_GAP);
      }
    }
  };

  const playSound = async () => {
    const freqNum = parseInt(frequency, 10) || 440;
    const waveType = isSquareWave ? 'square' : 'sine';

    for (const char of morse) {
      if (char === '.' || char === '-') {
        const duration = char === '.' ? DOT_DURATION : DASH_DURATION;
        PureTone.play(freqNum, waveType);
        await delay(duration);
        PureTone.stop();
        await delay(INTRA_CHARACTER_GAP);
      } else if (char === ' ') {
        await delay(SHORT_GAP);
      } else if (char === '/') {
        await delay(MEDIUM_GAP);
      }
    }
  };

  const playTorch = async () => {
    for (const char of morse) {
      if (char === '.') {
        Torch.switchState(true);
        await delay(DOT_DURATION);
        Torch.switchState(false);
        await delay(INTRA_CHARACTER_GAP);
      } else if (char === '-') {
        Torch.switchState(true);
        await delay(DASH_DURATION);
        Torch.switchState(false);
        await delay(INTRA_CHARACTER_GAP);
      } else if (char === ' ') {
        await delay(SHORT_GAP);
      } else if (char === '/') {
        await delay(MEDIUM_GAP);
      }
    }
    Torch.switchState(false);
  };

  return (
    <View style={[styles.container, isScreenFlash && styles.containerFlash]}>
      <Title isScreenFlash={isScreenFlash} />

      {/* Abas para alternar os modos */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, isEncoderMode && styles.activeTab]} 
          onPress={() => { setIsEncoderMode(true); setMorse(''); setText(''); }}
        >
          <Text style={[styles.tabText, isEncoderMode && styles.activeTabText]}>Texto ➔ Morse</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, !isEncoderMode && styles.activeTab]} 
          onPress={() => { setIsEncoderMode(false); setMorse(''); setText(''); }}
        >
          <Text style={[styles.tabText, !isEncoderMode && styles.activeTabText]}>Morse ➔ Texto</Text>
        </TouchableOpacity>
      </View>

      {isEncoderMode ? (
        <TextInput
          style={styles.input}
          placeholder="Digite seu texto aqui..."
          placeholderTextColor="#888"
          value={text}
          onChangeText={handleTextChange}
        />
      ) : (
        <MorseDecoder onTextDecoded={handleMorseDecoded} />
      )}

      <WaveSetter
        frequency={frequency}
        setFrequency={setFrequency}
        isSquareWave={isSquareWave}
        setIsSquareWave={setIsSquareWave}
      />

      {/* Mostra o resultado em Morse pronto para transmissão */}
      <View style={styles.morseContainer}>
        <Text style={[styles.morseText, isScreenFlash && styles.textInverted]}>
          {morse || (isEncoderMode ? '... --- ...' : '')}
        </Text>
        {morse.length > 0 && isEncoderMode && (
          <TouchableOpacity style={styles.copyButton} onPress={copyToClipboard}>
            <FontAwesome5 name="copy" size={20} color="#FFD700" />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.buttonContainer}>
        <OutputButton title="Ver na Tela" iconName="mobile-alt" onPress={playScreen} />
        <OutputButton title="Ouvir Som Sintetizado" iconName="volume-up" onPress={playSound} />
        <OutputButton title="Lanterna" iconName="flashlight" onPress={playTorch} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  containerFlash: {
    backgroundColor: '#FFFFFF',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#1E1E1E',
    borderRadius: 8,
    padding: 4,
    marginBottom: 15,
    width: '100%',
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 6,
  },
  activeTab: {
    backgroundColor: '#007AFF',
  },
  tabText: {
    color: '#888',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#FFF',
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#1E1E1E',
    color: '#FFF',
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 18,
    marginBottom: 15,
  },
  morseContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 60,
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  morseText: {
    fontSize: 22,
    color: '#FFD700',
    letterSpacing: 2,
    textAlign: 'center',
    flex: 1,
  },
  copyButton: {
    padding: 10,
    marginLeft: 10,
  },
  buttonContainer: {
    width: '100%',
    gap: 15,
  },
  textInverted: {
    color: '#000',
  },
});