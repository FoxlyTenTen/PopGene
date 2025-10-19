import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import React, { useState } from 'react';

export default function FreqRec() {
  const [alleleFreqStr, setAlleleFreqStr] = useState<string>('');
  const [totalPopStr, setTotalPopStr] = useState<string>('');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const alleleFreq = parseFloat(alleleFreqStr);
  const totalPop = parseFloat(totalPopStr);
  const isValid = !isNaN(alleleFreq) && alleleFreq >= 0 && alleleFreq <= 1;

  const getDecimalPlaces = (): number => {
    const decimalPart = alleleFreqStr.split('.')[1];
    if (!decimalPart) return 0;
    return decimalPart.length;
  };

  const formatVariable = (value: number): number => {
    const dp = getDecimalPlaces();
    return parseFloat(value.toFixed(dp > 4 ? 4 : dp));
  };

  const a = formatVariable(1 - (isValid ? alleleFreq : 0));
  const b = formatVariable(isValid ? alleleFreq : 0);
  const c = formatVariable(a ** 2);
  const d = formatVariable(b ** 2);
  const e = formatVariable(2 * a * b);
  const f = formatVariable(c + e);

  const j = parseFloat((c * 100).toFixed(2));
  const k = parseFloat((d * 100).toFixed(2));
  const l = parseFloat((e * 100).toFixed(2));
  const m = parseFloat((j + l).toFixed(2));

  const n = isNaN(totalPop) ? 0 : totalPop;
  const o = c * n;
  const p = d * n;
  const q = e * n;
  const r = f * n;

  const wholeLabels = [
    'No. of Homozygous Dominant Individuals (np²)',
    'No. of Homozygous Recessive Individuals (nq²)',
    'No. of Heterozygous Individuals (n2pq)',
    'No. of Dominant Phenotype Individuals (nDP)'
  ];

  const data: [string, number, string, string][] = [
    ['Dominant Allele Frequency (p)', a, '1 - q', `1 - ${b} = ${a}`],
    ['Homozygous Dominant Genotype Frequency (p²)', c, 'p²', `${a}² = ${c}`],
    ['Homozygous Recessive Genotype Frequency (q²)', d, 'q²', `${b}² = ${d}`],
    ['Heterozygous Genotype Frequency (2pq)', e, '2 × p × q', `2 × ${a} × ${b} = ${e}`],
    ['Dominant Phenotype Frequency (DPF)', f, 'p² + 2pq', `${c} + ${e} = ${f}`],
    ['% Homozygous Dominant Individuals (%p²)', j, 'p² × 100', `${c} × 100 = ${j}%`],
    ['% Homozygous Recessive Individuals (%q²)', k, 'q² × 100', `${d} × 100 = ${k}%`],
    ['% Heterozygous Individuals (%2pq)', l, '2pq × 100', `${e} × 100 = ${l}%`],
    ['% Dominant Phenotype Individuals (%DP)', m, '%p² + %2pq', `${j}% + ${l}% = ${m}%`],
    ['No. of Homozygous Dominant Individuals (np²)', o, 'p² × TP', `${c} × ${n} = ${o}`],
    ['No. of Homozygous Recessive Individuals (nq²)', p, 'q² × TP', `${d} × ${n} = ${p}`],
    ['No. of Heterozygous Individuals (n2pq)', q, '2pq × TP', `${e} × ${n} = ${q}`],
    ['No. of Dominant Phenotype Individuals (nDP)', r, '(p² + 2pq) × TP', `${f} × ${n} = ${r}`],
  ];

  const sectionHeaders: { [key: number]: string } = {
    9: 'Special Case: Add Total Population (TP)',
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.inputRow}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Recessive Allele Frequency (q) (0 - 1)</Text>
            <TextInput
              style={styles.input}
              keyboardType="decimal-pad"
              value={alleleFreqStr}
              onChangeText={(text) => {
                const cleaned = text.replace(',', '.');
                if (/^\d*(\.|,)?\d*$/.test(cleaned) || cleaned === '') {
                  setAlleleFreqStr(cleaned);
                }
              }}
              placeholder="e.g. 0.6"
              placeholderTextColor="grey"
            />
          </View>
        </View>

        {data.map(([label, value, formula, explanation], index) => {
          const isSelected = selectedIndex === index;
          return (
            <View key={index}>
              {sectionHeaders[index] && (
                <View>
                  <Text style={styles.sectionHeader}>{sectionHeaders[index]}</Text>
                  <TextInput
                    style={styles.input2}
                    keyboardType="numeric"
                    value={totalPopStr}
                    onChangeText={(text) => setTotalPopStr(text)}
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
                    {isNaN(value)
                      ? '-'
                      : wholeLabels.includes(label)
                      ? Math.ceil(value).toString()
                      : label.startsWith('%')
                      ? value.toFixed(2)
                      : value.toString()}
                  </Text>
                </View>
              </TouchableOpacity>
              {isSelected && (
                <Text style={styles.explanation}>{formula}{'\n'}= {explanation}</Text>
              )}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1 },
  container: { paddingTop: 10, paddingBottom: 200 },
  inputRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    minWidth: '40%',
    justifyContent: 'space-around',
    marginHorizontal: 10,
    marginBottom: 10,
  },
  inputGroup: {
    flexBasis: '30%',
    minWidth: '90%',
    marginBottom: 10,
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