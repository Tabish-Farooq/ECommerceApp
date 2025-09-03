import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type MainHeadingProps = {
  heading: string;
};

const MainHeading: React.FC<MainHeadingProps> = ({ heading }) => {
  return (
    <View>
      <Text style={styles.headingTxt}>{heading}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  headingTxt: {
    fontFamily: 'MontserratExtraBold',
    fontWeight: '800',
    fontSize: 36,
    marginTop:50,
    marginStart:30
  },
});

export default MainHeading;
