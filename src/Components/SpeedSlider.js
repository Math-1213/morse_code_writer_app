import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

export default function SpeedSlider({speed, setSpeed}) {
  const speedOptions = [0.5, 1.0, 1.5, 2.0, 3.0];
  const [inputValue, setInputValue] = useState(speed.toString());

  // Sincroniza o TextInput se a velocidade mudar pelos botões
  useEffect(() => {
    setInputValue(speed.toString());
  }, [speed]);

  const handleInputChange = text => {
    // Permite apenas números e um único ponto decimal
    const sanitized = text.replace(/[^0-9.]/g, '');
    setInputValue(sanitized);

    const parsed = parseFloat(sanitized);
    // Valida o intervalo desejado (ex de 0.1 a 4.0 baseado no slider antigo)
    if (!isNaN(parsed) && parsed >= 0.1 && parsed <= 4.0) {
      setSpeed(parsed);
    }
  };

  const handleBlur = () => {
    // Se o campo for deixado vazio ou inválido ao sair, resgata o valor atual
    if (!inputValue || isNaN(parseFloat(inputValue))) {
      setInputValue(speed.toString());
    } else {
      setInputValue(parseFloat(inputValue).toString());
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <View style={styles.titleGroup}>
          <FontAwesome5 name="running" size={16} color="#CCC" />
          <Text style={styles.label}>Velocidade de Reprodução:</Text>
        </View>
      </View>

      <View style={styles.optionsContainer}>
        {speedOptions.map(option => (
          <TouchableOpacity
            key={option}
            style={[
              styles.speedButton,
              speed === option && styles.activeButton,
            ]}
            onPress={() => setSpeed(option)}>
            <Text
              style={[
                styles.buttonText,
                speed === option && styles.activeButtonText,
              ]}>
              {option.toFixed(1)}x
            </Text>
          </TouchableOpacity>
        ))}

        {/* Input para velocidade personalizada */}
        <View style={styles.inputContainer}>
          <TextInput
            style={[
              styles.customInput,
              !speedOptions.includes(speed) && styles.activeInput,
            ]}
            keyboardType="numeric"
            value={inputValue}
            onChangeText={handleInputChange}
            onBlur={handleBlur}
            maxLength={3}
          />
          <Text style={styles.inputSuffix}>x</Text>
        </View>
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
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  titleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  label: {
    color: '#CCC',
    fontSize: 16,
  },
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  speedButton: {
    flex: 1,
    backgroundColor: '#2A2A2A',
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#3E3E3E',
    height: 42,
  },
  activeButton: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  buttonText: {
    color: '#CCC',
    fontSize: 14,
    fontWeight: '600',
  },
  activeButtonText: {
    color: '#FFF',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2A2A2A',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#3E3E3E',
    paddingHorizontal: 8,
    width: 65,
    height: 42,
  },
  customInput: {
    flex: 1,
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    padding: 0,
  },
  activeInput: {
    color: '#007AFF',
  },
  inputSuffix: {
    color: '#888',
    fontSize: 14,
    fontWeight: '600',
  },
});
