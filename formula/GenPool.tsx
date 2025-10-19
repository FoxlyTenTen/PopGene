import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import React, { useState } from 'react';

export default function GenotypeStats() {
  const [hdStr, setHdStr] = useState('');
  const [htrStr, setHtrStr] = useState('');
  const [hrStr, setHrStr] = useState('');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const HDInd = parseInt(hdStr) || 0;
  const HTRInd = parseInt(htrStr) || 0;
  const HRInd = parseInt(hrStr) || 0;
  const total = HDInd + HTRInd + HRInd;

  const isValid = total > 0;

  const d = isValid ? (HDInd * 2 + HTRInd) / (2 * total) : 0; // Dominant allele freq
  const e = isValid ? (HRInd * 2 + HTRInd) / (2 * total) : 0; // Recessive allele freq
  const f = isValid ? HDInd / total : 0; // HD freq
  const g = isValid ? HRInd / total : 0; // HR freq
  const h = isValid ? HTRInd / total : 0; // HTR freq
  const i = isValid ? (HDInd + HTRInd) / total : 0; // Dominant phenotype freq
  const j = g; // Recessive phenotype freq
  const k = parseFloat((f * 100).toFixed(2)); // % HD
  const l = parseFloat((g * 100).toFixed(2)); // % HR
  const m = parseFloat((h * 100).toFixed(2)); // % HTR

  const getFormat = (value: number): string => {
    if (total >= 10 && total <= 99) return value.toFixed(1);
    if (total >= 100 && total <= 999) return value.toFixed(2);
    if (total >= 1000) return value.toFixed(3);
    return value.toFixed(0);
  };

  const data: [string, number, string, string][] = [
  ['Dominant Allele Frequency (p)', d, '(2 × p²Ind + 2pqInd) / (2 × (p²Ind + 2pqInd + q²Ind))', `(2×${HDInd} + ${HTRInd}) / (2×(${HDInd} + ${HTRInd} + ${HRInd})) = ${getFormat(d)}`],
  ['Recessive Allele Frequency (q)', e, '(2 × q²Ind + 2pqInd) / (2 × (p²Ind + 2pqInd + q²Ind))', `(2×${HRInd} + ${HTRInd}) / (2×(${HDInd} + ${HTRInd} + ${HRInd})) = ${getFormat(e)}`],
  ['Homozygous Dominant Genotype Frequency (p²)', f, 'p²Ind / (p²Ind + 2pqInd + q²Ind)', `${HDInd} / (${HDInd} + ${HTRInd} + ${HRInd}) = ${getFormat(f)}`],
  ['Homozygous Recessive Genotype Frequency (q²)', g, 'q²Ind / (p²Ind + 2pqInd + q²Ind)', `${HRInd} / (${HDInd} + ${HTRInd} + ${HRInd}) = ${getFormat(g)}`],
  ['Heterozygous Genotype Frequency (2pq)', h, '2pqInd / (p²Ind + 2pqInd + q²Ind)', `${HTRInd} / (${HDInd} + ${HTRInd} + ${HRInd}) = ${getFormat(h)}`],
  ['Dominant Phenotype Frequency (DPF)', i, '(p²Ind + 2pqInd) / (p²Ind + 2pqInd + q²Ind)', `(${HDInd} + ${HTRInd}) / (${HDInd} + ${HTRInd} + ${HRInd}) = ${getFormat(i)}`],
  ['Recessive Phenotype Frequency (RPF)', j, 'q²Ind / (p²Ind + 2pqInd + q²Ind)', `${HRInd} / (${HDInd} + ${HTRInd} + ${HRInd}) = ${getFormat(j)}`],
  ['% Homozygous Dominant (p²%)', k, 'p² × 100', `${getFormat(f)} × 100 = ${k}%`],
  ['% Homozygous Recessive (q²%)', l, 'q² × 100', `${getFormat(g)} × 100 = ${l}%`],
  ['% Heterozygous (2pq%)', m, '2pq × 100', `${getFormat(h)} × 100 = ${m}%`],
];


  return (
    <View style={styles.wrapper}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Input Fields */}
        <View style={styles.inputRow}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Homozygous Dominant Individuals (p²Ind)</Text>
            <TextInput
              style={styles.input}
              keyboardType="number-pad"
              value={hdStr}
              onChangeText={setHdStr}
              placeholder="e.g. 20"
              placeholderTextColor="grey"
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Heterozygous Individuals (2pqInd)</Text>
            <TextInput
              style={styles.input}
              keyboardType="number-pad"
              value={htrStr}
              onChangeText={setHtrStr}
              placeholder="e.g. 50"
              placeholderTextColor="grey"
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Homozygous Recessive Individuals (q²Ind)</Text>
            <TextInput
              style={styles.input}
              keyboardType="number-pad"
              value={hrStr}
              onChangeText={setHrStr}
              placeholder="e.g. 30"
              placeholderTextColor="grey"
            />
          </View>
        </View>

        {/* Output Table */}
        {data.map(([label, value, formula, explanation], index) => {
          const isSelected = selectedIndex === index;
          const isPercentage = label.includes('%');
          const displayValue = isNaN(value)
            ? '-'
            : isPercentage
            ? value.toFixed(2)
            : getFormat(value);

          return (
            <View key={index}>
              <TouchableOpacity
                style={styles.card}
                onPress={() => setSelectedIndex(isSelected ? null : index)}
              >
                <Text style={styles.label}>{label}</Text>
                <View style={isSelected ? styles.orangeBox : styles.greenBox}>
                  <Text style={styles.boxText}>{displayValue}{isPercentage ? '%' : ''}</Text>
                </View>
              </TouchableOpacity>

              {isSelected && (
                <Text style={styles.explanation}>
                  {formula}
                  {'\n'}= {explanation}
                </Text>
              )}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  container: {
    paddingTop: 10,
    paddingBottom: 200,
  },
  inputRow: {
    flexDirection: 'column',
    marginHorizontal: 10,
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 10,
  },
  input: {
    borderWidth: 2,
    borderColor: '#FC8A06',
    borderRadius: 8,
    padding: 10,
    marginTop: 5,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    backgroundColor: 'white',
    marginHorizontal: 10,
  },
  label: {
    fontWeight: 'bold',
    fontSize: 16,
    flex: 1,
  },
  orangeBox: {
    backgroundColor: '#FC8A06',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 6,
  },
  greenBox: {
    backgroundColor: '#0A883E',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 6,
  },
  boxText: {
    color: 'white',
    fontWeight: 'bold',
  },
  explanation: {
    backgroundColor: '#e0e0e0',
    padding: 10,
    marginHorizontal: 10,
    marginBottom: 15,
    borderRadius: 6,
    fontStyle: 'italic',
    color: '#333',
  },
});
