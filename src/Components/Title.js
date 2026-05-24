import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

export default function Title({ isScreenFlash }) {
  return (
    <View style={styles.headerContainer}>
      <MaterialIcons 
        name="g-translate" 
        size={32} 
        color={isScreenFlash ? '#000' : '#FFD700'} 
      />
      <Text style={[styles.title, isScreenFlash && styles.textInverted]}>
        Conversor Morse Pro
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    color: '#FFF',
    fontWeight: 'bold',
  },
  textInverted: {
    color: '#000',
  },
});