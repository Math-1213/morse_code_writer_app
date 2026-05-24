import React from 'react';
import { StyleSheet, Text, TextInput, View, Switch } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

export default function WaveSetter({
  frequency,
  setFrequency,
  isSquareWave,
  setIsSquareWave,
}) {
  return (
    <View style={styles.configContainer}>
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

      <View style={styles.row}>
        <View style={styles.labelWithIcon}>
          <MaterialCommunityIcons 
            name={isSquareWave ? 'vector-square' : 'sine-wave'} 
            size={20} 
            color="#CCC" 
          />
          <Text style={styles.configLabel}>
            Onda: {isSquareWave ? 'Quadrada' : 'Senoidal'}
          </Text>
        </View>
        <Switch
          value={isSquareWave}
          onValueChange={setIsSquareWave}
          trackColor={{ false: '#767577', true: '#007AFF' }}
        />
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
    flex: 1,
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
});