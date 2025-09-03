import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

type SubmitButtonProps = {
  title: string;
  bgColor?: string;
  textColor?: string;
  onPress: () => void;
};

const SubmitButtons: React.FC<SubmitButtonProps> = ({
  title,
  bgColor = '#F83758',
  textColor = 'white',
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={[styles.childContainer, { backgroundColor: bgColor }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.txtBtn, { color: textColor }]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  childContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 30,
    marginTop: 50,
    borderRadius: 6,
    height: 55,
    
  },
  txtBtn: {
    fontFamily: 'MontserratSemiBold',
    fontSize: 20,
  },
});

export default SubmitButtons;
