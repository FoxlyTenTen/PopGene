import { View, Text, Image, StyleSheet } from 'react-native';
import React from 'react';

export default function Header() {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.avatarContainer}>
        <Image
          source={require('../assets/images/kolejMatrikulasi.jpg')}
          style={styles.avatar}
        />
        
        
      </View>
      <View style={styles.titleContainer}>
        <Image
          source={require('../assets/images/chromosom.png')}
          style={styles.avatar}
        />
        <Text style={styles.titleText}>PopGene Calculator</Text>
        
      </View>
      
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 100,
    width: '100%',
    backgroundColor: '#FC8A06', // orange background for the left side
  },
  avatarContainer: {
    flexDirection: 'row',
    width: '20%',
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FC8A06',
    gap: 5
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 10,
  },
  titleContainer: {
    flex: 1,
    flexDirection: 'row',
    height: '100%',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingLeft: 20,
    gap: 20,
    backgroundColor: '#028643', // green
  },
  titleText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
