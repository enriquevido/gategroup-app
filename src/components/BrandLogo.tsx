import React from 'react';
import { Image, ImageProps, StyleSheet } from 'react-native';

export default function BrandLogo(props: Partial<ImageProps>) {
  return (
    <Image
      source={require('../assets/logo/gategroup.png')}
      style={[styles.logo, props.style]}
      resizeMode="contain"
      accessible accessibilityLabel="GateGroup logo"
    />
  );
}
const styles = StyleSheet.create({
  logo: { width: 300, height: 160, alignSelf: 'center' },
});
