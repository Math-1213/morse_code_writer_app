import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

export default function Title({isScreenFlash}) {
  return (
    <View style={styles.headerContainer}>
      {/* <Entypo
        name="dot-single"
        size={32}
        color={isScreenFlash ? '#000' : '#FFD700'}
      />
      <AntDesign
        name="minus"
        size={32}
        color={isScreenFlash ? '#000' : '#FFD700'}
      /> */}
      <Text style={[styles.icon, {color: isScreenFlash ? '#000' : '#FFD700'}]}>
        -- --- .-. ... .
      </Text>
      <Text style={[styles.title, isScreenFlash && styles.textInverted]}>
        Código Morse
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
  icon: {
    fontSize: 10,
    fontWeight: 'bold',
  },
});
