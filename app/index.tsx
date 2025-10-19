import { Text, View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from '../components/header';
import PopDom from '../formula/PopDomAllele';
import PopRec from '../formula/PopRecAllele';
import FreqDom from '../formula/FreqDomAllele';
import FreqRec from '../formula/FreqRecAllele';
import DomPerc from '../formula/DomPerc';
import RecPerc from '../formula/RecPerc';
import GenPool from "@/formula/GenPool";
import { useState } from "react";

export default function Index() {
  const [tap, setTap] = useState("pop_dom");

  const buttons = [
    { key: 'pop_dom', label: 'Population & Dominant Individual' },
    { key: 'pop_rec', label: 'Population & Recessive Individual' },
    { key: 'freq_dom', label: 'Frequency of Dominant Allele' },
    { key: 'freq_rec', label: 'Frequency of Recessive Allele' },
    { key: 'dominant_perc', label: '% of Dominant individual' },
    { key: 'recessive_perc', label: '% of Recessive individual' },
    { key: 'gen_pool', label: 'Gene Pool' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Header />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollArea}>
        <View style={styles.formContainer}>
          {buttons.map(({ key, label }) => (
            <TouchableOpacity
              key={key}
              style={[
                styles.popdomallele,
                { backgroundColor: tap === key ? '#FC8A06' : '#0A883E' }
              ]}
              onPress={() => setTap(key)}
            >
              <Text style={styles.text} numberOfLines={2} adjustsFontSizeToFit>
                {label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Scrollable formula area only */}
      <ScrollView style={styles.formulaContainer}>
        {tap === "pop_dom" && <PopDom />}
        {tap === "pop_rec" && <PopRec />}
        {tap === "freq_dom" && <FreqDom />}
        {tap === "freq_rec" && <FreqRec />}
        {tap === "dominant_perc" && <DomPerc />}
        {tap === "recessive_perc" && <RecPerc />}
        {tap === "gen_pool" && <GenPool />}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {},
  scrollArea: {
    marginTop: 20,
    paddingBottom: 30
  },
  formContainer: {
    flexDirection: 'row',
    paddingHorizontal: 10,
  },
  formulaContainer: {
    marginTop: 10,
    marginBottom: 50,
  },
  popdomallele: {
    minWidth: 140,
    maxWidth: 160,
    paddingHorizontal: 10,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    borderRadius: 8,
  },
  text: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    flexWrap: 'wrap'
  }
});
