import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

const Wishlist = memo(() => {
  return (
    <View style={styles.container}>
      <View style={styles.childContainer}>
        <Text style={styles.title}>Wishlist</Text>
        <Text style={styles.emptyText}>No items in wishlist yet</Text>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white'
  },
  childContainer: {
    flex: 1,
    marginTop: 50,
    paddingHorizontal: 20
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 20,
    color: 'black'
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
    marginTop: 100
  }
});

export default Wishlist;