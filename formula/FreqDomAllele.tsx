import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import React, { useState } from 'react';

export default function FreqDom() {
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

  const formatVariable = (value: number): string => {
    const dp = getDecimalPlaces();
    return value.toFixed(dp > 4 ? 4 : dp);
  };

  const formatFixedPercent = (value: number): string => value.toFixed(2);

  const a = isValid ? parseFloat(formatVariable(alleleFreq)) : 0;
  const b = parseFloat(formatVariable(1 - a));
  const c = parseFloat(formatVariable(a ** 2));
  const d = parseFloat(formatVariable(b ** 2));
  const e = parseFloat(formatVariable(2 * a * b));
  const f = parseFloat(formatVariable(c + e));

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
  ['Recessive Allele Frequency (q)', b, '1 - p', `1 - ${formatVariable(a)} = ${formatVariable(b)}`],
  ['Homozygous Dominant Genotype Frequency (p²)', c, 'p²', `${formatVariable(a)}² = ${formatVariable(c)}`],
  ['Homozygous Recessive Genotype Frequency (q²)', d, 'q²', `${formatVariable(b)}² = ${formatVariable(d)}`],
  ['Heterozygous Genotype Frequency (2pq)', e, '2 × p × q', `2 × ${formatVariable(a)} × ${formatVariable(b)} = ${formatVariable(e)}`],
  ['Dominant Phenotype Frequency (DPF)', f, 'p² + 2pq', `${formatVariable(c)} + ${formatVariable(e)} = ${formatVariable(f)}`],
  ['% Homozygous Dominant Individuals (%p²)', j, 'p² × 100', `${formatVariable(c)} × 100 = ${formatFixedPercent(j)}%`],
  ['% Homozygous Recessive Individuals (%q²)', k, 'q² × 100', `${formatVariable(d)} × 100 = ${formatFixedPercent(k)}%`],
  ['% Heterozygous Individuals (%2pq)', l, '2pq × 100', `${formatVariable(e)} × 100 = ${formatFixedPercent(l)}%`],
  ['% Dominant Phenotype Individuals (%DP)', m, '%p² + %2pq', `${formatFixedPercent(j)}% + ${formatFixedPercent(l)}% = ${formatFixedPercent(m)}%`],
  ['No. of Homozygous Dominant Individuals (np²)', o, 'p² × TP', `${formatVariable(c)} × ${n} = ${o}`],
  ['No. of Homozygous Recessive Individuals (nq²)', p, 'q² × TP', `${formatVariable(d)} × ${n} = ${p}`],
  ['No. of Heterozygous Individuals (n2pq)', q, '2pq × TP', `${formatVariable(e)} × ${n} = ${q}`],
  ['No. of Dominant Phenotype Individuals (nDP)', r, '(p² + 2pq) × TP', `${formatVariable(f)} × ${n} = ${r}`],
];



  const sectionHeaders: { [key: number]: string } = {
    9: 'Special Case: Add Total Population (TP)',
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Dominant Allele Frequency Input */}
        <View style={styles.inputRow}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Dominant Allele Frequency (p) (0 - 1)</Text>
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

        {/* Result Cards */}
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
                    {isNaN(value)
                      ? '-'
                      : wholeLabels.includes(label)
                      ? Math.ceil(value).toString()
                      : label.startsWith('%')
                      ? formatFixedPercent(value)
                      : formatVariable(value)}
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
  wrapper: { flex: 1 },
  container: { paddingTop: 10, paddingBottom: 200 },
  inputRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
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
