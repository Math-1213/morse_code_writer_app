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
  ScrollView,
  KeyboardAvoidingView,
  NativeModules,
} from 'react-native';
import Torch from 'react-native-torch';

// import {playTone} from 'react-native-pure-tone';
const {ToneGenerator} = NativeModules;

import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import {MORSE_CODE} from '../Helpers/MorseDict.js';

// Componentes internos
import Title from '../Components/Title.js';
import WaveSetter from '../Components/WaveSetter.js';
import OutputButton from '../Components/OutputButton.js';
import MorseDecoder from '../Components/MorseDecoder.js';
import SpeedSlider from '../Components/SpeedSlider.js';

// Tempos base originais (Velocidade 1.0x)
const BASE_DOT_DURATION = 100;
const BASE_DASH_DURATION = 300;
const BASE_INTRA_CHARACTER_GAP = 100;
const BASE_SHORT_GAP = 300;
const BASE_MEDIUM_GAP = 700;

export default function Main() {
  const [isEncoderMode, setIsEncoderMode] = useState(true);
  const [text, setText] = useState('');
  const [morse, setMorse] = useState('');
  const [isScreenFlash, setIsScreenFlash] = useState(false);

  const [isPlayingSound, setIsPlayingSound] = useState(false);
  const [isPlayingTorch, setIsPlayingTorch] = useState(false);
  const [isPlayingScreen, setIsPlayingScreen] = useState(false);

  const [frequency, setFrequency] = useState('440');
  const [waveType, setWaveType] = useState('square');
  const [speed, setSpeed] = useState(1.0); // Estado da velocidade (0.1 até 4.0)

  const handleTextChange = input => {
    setText(input);
    const converted = input
      .toUpperCase()
      .split('')
      .map(char => MORSE_CODE[char] || '')
      .join(' ')
      .replace(/\s+/g, ' ');
    setMorse(converted);
  };

  const handleMorseDecoded = decodedText => {
    setText(decodedText);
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

  const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

  // Funções auxiliares para calcular o tempo ajustado baseado no slider
  const getDotDuration = () => BASE_DOT_DURATION / speed;
  const getDashDuration = () => BASE_DASH_DURATION / speed;
  const getIntraGap = () => BASE_INTRA_CHARACTER_GAP / speed;
  const getShortGap = () => BASE_SHORT_GAP / speed;
  const getMediumGap = () => BASE_MEDIUM_GAP / speed;

  const playScreen = async () => {
    if (isPlayingScreen) return;
    setIsPlayingScreen(true);
    try {
      for (const char of morse) {
        if (char === '.') {
          setIsScreenFlash(true);
          await delay(getDotDuration());
          setIsScreenFlash(false);
          await delay(getIntraGap());
        } else if (char === '-') {
          setIsScreenFlash(true);
          await delay(getDashDuration());
          setIsScreenFlash(false);
          await delay(getIntraGap());
        } else if (char === ' ') {
          await delay(getShortGap());
        } else if (char === '/') {
          await delay(getMediumGap());
        }
      }
    } catch (error) {
      console.error('Erro ao tocar flash da tela:', error);
    } finally {
      setIsScreenFlash(false);
      setIsPlayingScreen(false);
    }
  };

  const playSound = async () => {
    if (isPlayingSound || !morse) return;
    setIsPlayingSound(true);

    const freqNum = parseInt(frequency, 10) || 440;

    // Inicializa o AudioTrack nativo uma única vez
    ToneGenerator.start();

    try {
      for (const char of morse) {
        if (char === '.' || char === '-') {
          const duration = char === '.' ? getDotDuration() : getDashDuration();

          // Envia o sinal para o buffer nativo que já está aberto
          ToneGenerator.playTone(freqNum, waveType, duration);

          // Aguarda o tempo do bipe mais o intervalo
          await delay(duration + getIntraGap());
        } else if (char === ' ') {
          await delay(getShortGap());
        } else if (char === '/') {
          await delay(getMediumGap());
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      // Finaliza e libera o AudioTrack do Android
      ToneGenerator.stop();
      setIsPlayingSound(false);
    }
  };

  const playTorch = async () => {
    if (isPlayingTorch || !morse) return;
    setIsPlayingTorch(true);
    try {
      for (const char of morse) {
        if (char === '.') {
          Torch.switchState(true);
          await delay(getDotDuration());
          Torch.switchState(false);
          await delay(getIntraGap());
        } else if (char === '-') {
          Torch.switchState(true);
          await delay(getDashDuration());
          Torch.switchState(false);
          await delay(getIntraGap());
        } else if (char === ' ') {
          await delay(getShortGap());
        } else if (char === '/') {
          await delay(getMediumGap());
        }
      }
    } catch (error) {
      console.error('Erro ao tocar flash da câmera:', error);
    } finally {
      Torch.switchState(false);
      setIsPlayingTorch(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, isScreenFlash && styles.containerFlash]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <Title isScreenFlash={isScreenFlash} />

        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, isEncoderMode && styles.activeTab]}
            onPress={() => {
              setIsEncoderMode(true);
              setMorse('');
              setText('');
            }}>
            <Text
              style={[styles.tabText, isEncoderMode && styles.activeTabText]}>
              Texto ➔ Morse
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, !isEncoderMode && styles.activeTab]}
            onPress={() => {
              setIsEncoderMode(false);
              setMorse('');
              setText('');
            }}>
            <Text
              style={[styles.tabText, !isEncoderMode && styles.activeTabText]}>
              Morse ➔ Texto
            </Text>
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
          waveType={waveType}
          setWaveType={setWaveType}
        />

        <SpeedSlider speed={speed} setSpeed={setSpeed} />

        <View style={styles.morseContainer}>
          <Text
            style={[styles.morseText, isScreenFlash && styles.textInverted]}>
            {morse}
          </Text>
          {morse.length > 0 && isEncoderMode && (
            <TouchableOpacity
              style={styles.copyButton}
              onPress={copyToClipboard}>
              <FontAwesome5 name="copy" size={20} color="#FFD700" />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.buttonContainer}>
          <OutputButton
            title="Ver na Tela"
            iconName="mobile-alt"
            onPress={playScreen}
            disabled={isPlayingScreen}
          />
          <OutputButton
            title="Ouvir Som"
            iconName="volume-up"
            onPress={playSound}
            disabled={isPlayingSound}
          />
          <OutputButton
            title="Lanterna"
            iconName="lightbulb"
            onPress={playTorch}
            disabled={isPlayingTorch}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  containerFlash: {
    backgroundColor: '#FFFFFF',
  },
  scrollContainer: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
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
