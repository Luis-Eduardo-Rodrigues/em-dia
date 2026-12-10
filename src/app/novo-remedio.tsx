import { router } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import InfoNote from '../components/InfoNote';
import PrimaryButton from '../components/PrimaryButton';
import TextField from '../components/TextField';
import { useApp } from '../state/AppProvider';
import { colors, spacing } from '../theme';
import { isValidTime, maskTime } from '../utils/format';

type FormErrors = {
  name?: string;
  dose?: string;
  quantity?: string;
  time?: string;
};

export default function NovoRemedioScreen() {
  const { addMedicine } = useApp();

  const [name, setName] = useState('');
  const [dose, setDose] = useState('');
  const [quantity, setQuantity] = useState('');
  const [time, setTime] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  const clearFieldError = (field: keyof FormErrors) => {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  const handleSave = () => {
    const nextErrors: FormErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Informe o nome.';
    }
    if (!dose.trim()) {
      nextErrors.dose = 'Informe a dose.';
    }
    if (!quantity.trim()) {
      nextErrors.quantity = 'Informe a quantidade.';
    }
    if (!isValidTime(time)) {
      nextErrors.time = 'Use o formato HH:MM, de 00:00 a 23:59.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    addMedicine({
      name: name.trim(),
      dose: dose.trim(),
      quantity: quantity.trim(),
      time,
    });
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.formBlock}>
          <TextField
            label="Nome"
            value={name}
            onChangeText={(text) => {
              setName(text);
              clearFieldError('name');
            }}
            placeholder="Ex.: Vitamina D"
            error={errors.name}
          />

          <TextField
            label="Dose"
            value={dose}
            onChangeText={(text) => {
              setDose(text);
              clearFieldError('dose');
            }}
            placeholder="Ex.: 50 mg"
            error={errors.dose}
          />

          <TextField
            label="Quantidade"
            value={quantity}
            onChangeText={(text) => {
              setQuantity(text);
              clearFieldError('quantity');
            }}
            placeholder="Ex.: 1 comprimido"
            error={errors.quantity}
          />

          <TextField
            label="Horário"
            value={time}
            onChangeText={(text) => {
              setTime(maskTime(text));
              clearFieldError('time');
            }}
            placeholder="HH:MM"
            keyboardType="number-pad"
            maxLength={5}
            error={errors.time}
          />

          <PrimaryButton
            label="Salvar remédio"
            icon="check"
            variant="green"
            onPress={handleSave}
          />

          <PrimaryButton
            label="Cancelar"
            variant="softGreen"
            onPress={() => router.back()}
          />
        </View>

        <InfoNote text="O EmDia não recomenda remédios ou doses; apenas registra o que você informa." />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingVertical: spacing.xl,
    gap: spacing.lg,
  },
  formBlock: {
    paddingHorizontal: spacing.xl,
    gap: spacing.lg,
  },
});
