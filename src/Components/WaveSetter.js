import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

export default function WaveSetter({
  frequency,
  setFrequency,
  waveType, // Alterado de isSquareWave para waveType ('sine', 'square', 'triangle')
  setWaveType,
}) {
  const waves = [
    {id: 'sine', label: 'Senoidal', icon: 'sine-wave'},
    {id: 'square', label: 'Quadrada', icon: 'square-wave'},
    {id: 'triangle', label: 'Triangular', icon: 'triangle-wave'},
  ];

  return (
    <View style={styles.configContainer}>
      {/* Campo de Frequência */}
      <View style={styles.row}>
        <View style={styles.labelWithIcon}>
          <MaterialCommunityIcons name="waveform" size={20} color="#CCC" />
          <Text style={styles.configLabel}>Frequência (Hz):</Text>
        </View>
        <TextInput
          style={styles.numericInput}
          keyboardType="numeric"
          value={frequency}
          onChangeText={setFrequency}
          maxLength={5}
        />
      </View>

      {/* Seletores de Tipo de Onda */}
      <View style={styles.waveSelectorContainer}>
        {waves.map(wave => (
          <TouchableOpacity
            key={wave.id}
            style={[
              styles.waveButton,
              waveType === wave.id && styles.activeWaveButton,
            ]}
            onPress={() => setWaveType(wave.id)}>
            <MaterialCommunityIcons
              name={wave.icon}
              size={18}
              color={waveType === wave.id ? '#FFF' : '#CCC'}
            />
            <Text
              style={[
                styles.waveButtonText,
                waveType === wave.id && styles.activeWaveButtonText,
              ]}>
              {wave.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  configContainer: {
    width: '100%',
    backgroundColor: '#1E1E1E',
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  labelWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  configLabel: {
    color: '#CCC',
    fontSize: 16,
  },
  numericInput: {
    backgroundColor: '#2A2A2A',
    color: '#FFF',
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    width: 80,
    textAlign: 'center',
    fontSize: 16,
  },
  waveSelectorContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 5,
  },
  waveButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    backgroundColor: '#2A2A2A',
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#3E3E3E',
  },
  activeWaveButton: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  waveButtonText: {
    color: '#CCC',
    fontSize: 12,
    fontWeight: '600',
  },
  activeWaveButtonText: {
    color: '#FFF',
  },
});
