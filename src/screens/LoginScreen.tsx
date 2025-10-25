import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import BrandLogo from '../components/BrandLogo';
import FormTextInput from '../components/FormTextInput';
import PrimaryButton from '../components/PrimaryButton';
import { colors } from '../theme/colors';
import { useAuth } from '../hooks/useAuth';

const schema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
});
type FormData = z.infer<typeof schema>;

export default function LoginScreen() {
  const { control, handleSubmit } = useForm<FormData>({
    defaultValues: { email: '', password: '' },
    resolver: zodResolver(schema),
  });
  const { login, loading } = useAuth();

  const onSubmit = async (data: FormData) => {
    const res = await login(data.email, data.password);
    if (res.ok) {
      // TODO: navigate to Home
      // navigation.navigate('Home');
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container}
      behavior={Platform.select({ ios: 'padding', android: undefined })}>
      <View style={styles.inner}>
        <BrandLogo />

        <View style={styles.form}>
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <>
                <FormTextInput
                  placeholder="Email"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  onChangeText={onChange}
                  value={value}
                />
                {error && <Text style={styles.error}>{error.message}</Text>}
              </>
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <>
                <FormTextInput
                  placeholder="Password"
                  secureTextEntry
                  onChangeText={onChange}
                  value={value}
                />
                {error && <Text style={styles.error}>{error.message}</Text>}
              </>
            )}
          />

          <PrimaryButton title={loading ? 'Entrando…' : 'Log in'} onPress={handleSubmit(onSubmit)} />

          <TouchableOpacity style={styles.forgot}>
            <Text style={styles.forgotText}>Forgot password?</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  inner: { flex: 1, paddingHorizontal: 24, paddingTop: 60 },
  form: { marginTop: 40 },
  error: { color: '#CC3344', marginTop: -10, marginBottom: 10 },
  forgot: { alignSelf: 'center', marginTop: 14 },
  forgotText: { color: '#7D8597', fontSize: 15 },
});
