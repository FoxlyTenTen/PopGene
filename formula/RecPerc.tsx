import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import React, { useState } from 'react';

export default function RecPerc() {
  const [alleleFreqStr, setAlleleFreqStr] = useState<string>('');
  const [totalPopStr, setTotalPopStr] = useState<string>(''); // new input
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const b = parseFloat(alleleFreqStr); // % Recessive Individuals
  const l = parseFloat(totalPopStr); // total population
  const isValid = !isNaN(b) && b >= 0 && b <= 100;

  const format2DP = (value: number): number => +value.toFixed(2);

  const a = format2DP(isValid ? 100 - b : 0);
  const c = format2DP(Math.sqrt(b / 100));
  const d = format2DP(1 - c);
  const e = format2DP(d ** 2);
  const f = format2DP(c ** 2);
  const g = format2DP(2 * c * d);
  const h = format2DP(e + g);
  const i = e * 100;
  const j = f * 100;
  const k = g * 100;

  // Special case population-based values (whole integers)
  const m = isNaN(l) ? 0 : Math.round(e * l);
  const n = isNaN(l) ? 0 : Math.round(f * l);
  const o = isNaN(l) ? 0 : Math.round(g * l);
  const p = isNaN(l) ? 0 : Math.round(h * l);

  const decimalPart = alleleFreqStr.split('.')[1];
  const userDecimalPlaces = decimalPart ? decimalPart.length : 0;

  const getPercentage = (value: number): string => value.toFixed(userDecimalPlaces);
  const getFrequency = (value: number): string => value.toFixed(2);

  const wholeLabels = [
    'No. of Homozygous Dominant Individuals (np²)',
    'No. of Homozygous Recessive Individuals (nq²)',
    'No. of Heterozygous Individuals (n2pq)',
    'No. of Dominant Phenotype Individuals (nDP)',
  ];

  const data: [string, number, string, string, boolean][] = [
    ['% Dominant Individuals (%DI)', a, '100 - %RI', `100 - ${b} = ${a}`, true],
    ['Recessive Allele Frequency (q)', c, '√(%RI / 100)', `√(${b} / 100) = ${c}`, false],
    ['Dominant Allele Frequency (p)', d, '1 - q', `1 - ${c} = ${d}`, false],
    ['Homozygous Dominant Genotype Frequency (p²)', e, 'p²', `${d}² = ${e}`, false],
    ['Homozygous Recessive Genotype Frequency (q²)', f, 'q²', `${c}² = ${f}`, false],
    ['Heterozygous Genotype Frequency (2pq)', g, '2 × q × p', `2 × ${c} × ${d} = ${g}`, false],
    ['Dominant Phenotype Frequency (DPF)', h, 'p² + 2pq', `${e} + ${g} = ${h}`, false],
    ['% Homozygous Dominant Individuals (%p²)', i, 'p² × 100', `${e} × 100 = ${i}`, true],
    ['% Homozygous Recessive Individuals (%q²)', j, 'q² × 100', `${f} × 100 = ${j}`, true],
    ['% Heterozygous Individuals (%2pq)', k, '2pq × 100', `${g} × 100 = ${k}`, true],
    ['No. of Homozygous Dominant Individuals (np²)', m, 'p² × TP', `${e} × ${l} = ${m}`, false],
    ['No. of Homozygous Recessive Individuals (nq²)', n, 'q² × TP', `${f} × ${l} = ${n}`, false],
    ['No. of Heterozygous Individuals (n2pq)', o, '2pq × TP', `${g} × ${l} = ${o}`, false],
    ['No. of Dominant Phenotype Individuals (nDP)', p, 'DPF × TP', `${h} × ${l} = ${p}`, false],
  ];

  const sectionHeaders: { [key: number]: string } = {
    10: 'Special Case: Add Total Population (TP)',
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.inputRow}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>% of Recessive Individuals (%RI) (0 - 100)</Text>
            <TextInput
              style={styles.input}
              keyboardType="decimal-pad"
              value={alleleFreqStr}
              onChangeText={(text) => {
                const cleaned = text.replace(',', '.');
                if (/^(\d+)?(\.)?(\d{0,4})?$/.test(cleaned) || cleaned === '') {
                  setAlleleFreqStr(cleaned);
                }
              }}
              placeholder="e.g. 75.5"
              placeholderTextColor="grey"
            />
          </View>
        </View>

        {data.map(([label, value, formula, explanation, isPercent], index) => {
          const isSelected = selectedIndex === index;

          const displayValue = isNaN(value)
            ? '-'
            : wholeLabels.includes(label)
            ? Math.round(value).toString()
            : isPercent
            ? getPercentage(value)
            : getFrequency(value);

          return (
            <View key={index}>
              {sectionHeaders[index] && (
                <View>
                  <Text style={styles.sectionHeader}>{sectionHeaders[index]}</Text>
                  <TextInput
                    style={styles.input2}
                    keyboardType="numeric"
                    value={totalPopStr}
                    onChangeText={setTotalPopStr}
                    placeholder="e.g. 200"
                  />
                </View>
              )}
              <TouchableOpacity
                style={styles.card}
                onPress={() => setSelectedIndex(isSelected ? null : index)}
              >
                <Text style={styles.label}>{label}</Text>
                <View style={isSelected ? styles.orangeBox : styles.greenBox}>
                  <Text style={styles.boxText}>
                    {displayValue}{isPercent ? '%' : ''}
                  </Text>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 10,
    marginBottom: 20,
  },
  inputGroup: {
    flex: 1,
    marginRight: 10,
  },
  input: {
    borderWidth: 2,
    borderColor: '#FC8A06',
    borderRadius: 8,
    padding: 10,
    marginTop: 5,
  },
  input2: {
    borderWidth: 2,
    borderColor: '#FC8A06',
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
    alignSelf: 'center',
    width: '90%',
    backgroundColor: '#e0e0e0',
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
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FC8A06',
    marginTop: 20,
    marginBottom: 8,
    marginHorizontal: 10,
  },
});
