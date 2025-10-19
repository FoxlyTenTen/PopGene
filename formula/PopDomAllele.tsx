import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import React, { useState } from 'react';

export default function PopDom() {
  const [totalPop, setTotalPop] = useState<number>(0);
  const [noDominant, setNoDominant] = useState<number>(0);
  const [add1, setAdd1] = useState<number>(0);
  const [add2, setAdd2] = useState<number>(0);
  const [add3, setAdd3] = useState<number>(0);
  const [reduceHD, setReduceHD] = useState<number>(0);
  const [reduceHR, setReduceHR] = useState<number>(0);
  const [reduceHTR, setReduceHTR] = useState<number>(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const formatDecimal = (value: number) => {
    if (totalPop >= 1000) return parseFloat(value.toFixed(3));
    if (totalPop >= 100) return parseFloat(value.toFixed(2));
    if (totalPop >= 10) return parseFloat(value.toFixed(1));
    return Math.round(value);
  };

  const a = totalPop;
  const b = noDominant;
  const c = formatDecimal(a - b);
  const d = formatDecimal(Math.sqrt(c / a));
  const e = formatDecimal(1 - d);
  const f = formatDecimal(e ** 2);
  const g = formatDecimal(d ** 2);
  const h = formatDecimal(2 * d * e);
  const i = formatDecimal(f + h);
  const j = formatDecimal(f * 100);
  const k = formatDecimal(g * 100);
  const l = formatDecimal(h * 100);
  const m = Math.floor(f * a);
  const n = Math.floor(g * a);
  const o = Math.floor(h * a);

  const q = add1 * 2 + m * 2 + o;
  const total1 = Math.round((a + add1) * 2);
  const r = total1 > 0 ? formatDecimal(q / total1) : 0;
  const s = total1 > 0 ? formatDecimal((total1 - q) / total1) : 0;

  const t = add2 * 2 + n * 2 + o;
  const total2 = Math.round((a + add2) * 2);
  const u = total2 > 0 ? formatDecimal(t / total2) : 0;
  const v = total2 > 0 ? formatDecimal((total2 - t) / total2) : 0;

  const w = add3 + a;
  const total3 = Math.round(w * 2);
  const x = total3 > 0 ? formatDecimal((add3 + o + m * 2) / total3) : 0;
  const y = formatDecimal(1 - x);

  const aa = reduceHD;
  const ab = (m * 2) + o - (aa * 2);
  const ac = ((a - aa) * 2) > 0 ? formatDecimal(ab / ((a - aa) * 2)) : 0;
  const ad = formatDecimal(1 - ac);

  const ae = reduceHR;
  const af = (n * 2) + o - (ae * 2);
  const ag = ((a - ae) * 2) > 0 ? formatDecimal(af / ((a - ae) * 2)) : 0;
  const ah = formatDecimal(1 - ag);

  const ai = reduceHTR;
  const aj = a - ai;
  const ak = (aj * 2) > 0 ? formatDecimal(((m * 2) - ai + o) / (aj * 2)) : 0;
  const al = formatDecimal(1 - ak);

const data: [string, number, string, string][] = [
  ['No. of Recessive (NR)', c, 'TP - ND', `${a} - ${b} = ${c}`],
  ['Recessive Allele Freq (q)', d, '√(NR / TP)', `√(${c} / ${a}) = ${d}`],
  ['Dominant Allele Freq (p)', e, '1 - q', `1 - ${d} = ${e}`],
  ['Homozygous Dominant Genotype Freq (p²)', f, 'p²', `${e}² = ${f}`],
  ['Homozygous Recessive Genotype Freq (q²)', g, 'q²', `${d}² = ${g}`],
  ['Heterozygous Genotype Freq (2pq)', h, '2 × q × p', `2 × ${d} × ${e} = ${h}`],
  ['Dominant Phenotype Freq (DPF)', i, 'p² + 2pq', `${f} + ${h} = ${i}`],
  ['% Homozygous Dominant (%p²)', j, 'p² × 100', `${f} × 100 = ${j}`],
  ['% Homozygous Recessive (%q²)', k, 'q² × 100', `${g} × 100 = ${k}`],
  ['% Heterozygous (%2pq)', l, '2pq × 100', `${h} × 100 = ${l}`],
  ['No. of Homozygous Dominant Individuals (np²)', m, 'p² × TP', `${f} × ${a} = ${m}`],
  ['No. of Homozygous Recessive Individuals (nq²)', n, 'q² × TP', `${g} × ${a} = ${n}`],
  ['No. of Heterozygous Individuals (n2pq)', o, '2pq × TP', `${h} × ${a} = ${o}`],

  // Special Case 1
  ['Total Dom. Alleles (TDA)', q, 'addp²×2 + np²×2 + n2pq', `(${add1}×2)+(${m}×2)+${o} = ${q}`],
  ['Dominant Allele Freq (p)', r, 'TDA / ((TP + addp²) × 2)', `${q} / ((${a} + ${add1}) * 2) = ${r}`],
  ['Recessive Allele Freq (q)', s, '(((TP + addp²) × 2) - TDA) / ((TP + addp²) × 2)', `(((${a} + ${add1}) * 2) - ${q}) / ((${a} + ${add1}) * 2) = ${s}`],

  // Special Case 2
  ['Total Rec. Alleles (TRA)', t, 'addq²×2 + nq²×2 + n2pq', `(${add2}×2)+(${n}×2)+${o} = ${t}`],
  ['Recessive Allele Freq (q)', u, 'TRA / ((TP + addq²) × 2)', `${t} / ((${a} + ${add2}) * 2) = ${u}`],
  ['Dominant Allele Freq (p)', v, '(((TP + addq²) × 2) - TRA) / ((TP + addq²) × 2)', `(((${a} + ${add2}) * 2) - ${t}) / ((${a} + ${add2}) * 2) = ${v}`],

  // Special Case 3
  ['New Total Pop (NTP)', w, 'add2pq + TP', `${add3} + ${a} = ${w}`],
  ['Dominant Allele Freq (p)', x, '(add2pq + n2pq + np²×2) / (NTP × 2)', `(${add3} + ${o} + ${m}×2) / (${w} × 2) = ${x}`],
  ['Recessive Allele Freq (q)', y, '1 - p', `1 - ${x} = ${y}`],

  // Special Case 4
  ['Reduced Dom. Allele Count (rDAC)', ab, 'np²×2 + n2pq - redp²×2', `(${m}×2 + ${o}) - (${aa}×2) = ${ab}`],
  ['Dominant Allele Freq (p)', ac, 'rDAC / ((TP - redp²)×2)', `${ab} / ((${a} - ${aa})×2) = ${ac}`],
  ['Recessive Allele Freq (q)', ad, '1 - p', `1 - ${ac} = ${ad}`],

  // Special Case 5
  ['Reduced Rec. Allele Count (rRAC)', af, 'nq²×2 + n2pq - redq²×2', `(${n}×2 + ${o}) - (${ae}×2) = ${af}`],
  ['Recessive Allele Freq (q)', ag, 'rRAC / ((TP - redq²)×2)', `${af} / ((${a} - ${ae})×2) = ${ag}`],
  ['Dominant Allele Freq (p)', ah, '1 - q', `1 - ${ag} = ${ah}`],

  // Special Case 6
  ['New Total Pop (TP2)', aj, 'TP - red2pq', `${a} - ${ai} = ${aj}`],
  ['Dominant Allele Freq (p)', ak, '(np²×2 - red2pq + n2pq) / (TP2×2)', `(${m}×2 - ${ai} + ${o}) / (${aj}×2) = ${ak}`],
  ['Recessive Allele Freq (q)', al, '1 - p', `1 - ${ak} = ${al}`],
];




  const sectionHeaders: { [key: number]: string } = {
    13: 'Special Case 1: Add p² Individual (addp²)',
    16: 'Special Case 2: Add q² Individual (addq²)',
    19: 'Special Case 3: Add Heterozygous Individual (add2pq)',
    22: 'Special Case 4: Reduce p² Individual (redp²)',
    25: 'Special Case 5: Reduce q² Individual (redq²)',
    28: 'Special Case 6: Reduce Heterozygous Individual (red2pq)',
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.inputRow}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Total Population (TP)</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={totalPop === 0 ? '' : totalPop.toString()}
              onChangeText={(text) => setTotalPop(Number(text) || 0)}
              placeholder="e.g. 100"
              placeholderTextColor="grey"
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>No of Dominant (ND)</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={noDominant === 0 ? '' : noDominant.toString()}
              onChangeText={(text) => setNoDominant(Number(text) || 0)}
              placeholder="e.g. 50"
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
                  {index === 13 && <TextInput style={styles.input2} keyboardType="numeric" value={add1.toString()} onChangeText={(text) => setAdd1(Number(text))} />}
                  {index === 16 && <TextInput style={styles.input2} keyboardType="numeric" value={add2.toString()} onChangeText={(text) => setAdd2(Number(text))} />}
                  {index === 19 && <TextInput style={styles.input2} keyboardType="numeric" value={add3.toString()} onChangeText={(text) => setAdd3(Number(text))} />}
                  {index === 22 && <TextInput style={styles.input2} keyboardType="numeric" value={reduceHD.toString()} onChangeText={(text) => setReduceHD(Number(text))} />}
                  {index === 25 && <TextInput style={styles.input2} keyboardType="numeric" value={reduceHR.toString()} onChangeText={(text) => setReduceHR(Number(text))} />}
                  {index === 28 && <TextInput style={styles.input2} keyboardType="numeric" value={reduceHTR.toString()} onChangeText={(text) => setReduceHTR(Number(text))} />}
                </View>
              )}
              <TouchableOpacity style={styles.card} onPress={() => setSelectedIndex(isSelected ? null : index)}>
                <Text style={styles.label}>{label}</Text>
                <View style={isSelected ? styles.orangeBox : styles.greenBox}>
                  <Text style={styles.boxText}>{isNaN(value) ? '-' : value.toString()}</Text>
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
    minWidth: '40%',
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
    backgroundColor: '#e0e0e0'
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
