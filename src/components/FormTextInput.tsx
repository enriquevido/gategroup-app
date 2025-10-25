import React from 'react';
import { TextInput, View, StyleSheet, TextInputProps } from 'react-native';
import { colors } from '../theme/colors';

export default function FormTextInput(props: TextInputProps) {
  return (
    <View style={styles.wrapper}>
      <TextInput
        placeholderTextColor={colors.placeholder}
        style={styles.input}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 8 },
  input: {
    width: '100%',
    height: 60,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 20,
    fontSize: 16,
    color: colors.text,
    backgroundColor: colors.white,
  }
});
