import { Feather, FontAwesome, Ionicons, MaterialIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { KeyboardTypeOptions, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

type IconLibrary = 'Ionicons' | 'MaterialIcons' | 'Feather' | 'FontAwesome';

type InputFieldsProps = {
  placeholder: string;
  iconName: string;
  iconLibrary?: IconLibrary;
  keyboardType?: KeyboardTypeOptions;
  secureTextEntry?: boolean;
  isPasswordField?: boolean; // ✅ password ke liye
};

const InputFields: React.FC<InputFieldsProps> = ({
  placeholder,
  iconName,
  iconLibrary = 'Ionicons',
  keyboardType = 'default',
  secureTextEntry = false,
  isPasswordField = false,
}) => {
  const [hidePassword, setHidePassword] = useState(secureTextEntry);

  const renderIcon = () => {
    switch (iconLibrary) {
      case 'MaterialIcons':
        return <MaterialIcons name={iconName as any} size={24} color="#626262" style={styles.icon} />;
      case 'Feather':
        return <Feather name={iconName as any} size={24} color="#626262" style={styles.icon} />;
      case 'FontAwesome':
        return <FontAwesome name={iconName as any} size={24} color="#626262" style={styles.icon} />;
      default:
        return <Ionicons name={iconName as any} size={24} color="#626262" style={styles.icon} />;
    }
  };

  return (
    <View style={styles.parentContainer}>
      <View style={styles.inputContainer}>
        {renderIcon()}
        <TextInput
          style={styles.inputBox}
          placeholder={placeholder}
          placeholderTextColor="#A8A8A9"
          keyboardType={keyboardType}
          secureTextEntry={hidePassword}
        />

        {/* 👁️ Right side Eye toggle for password */}
        {isPasswordField && (
          <TouchableOpacity onPress={() => setHidePassword(!hidePassword)}>
            <Feather 
              name={hidePassword ? 'eye-off' : 'eye'} 
              size={22} 
              color="#626262" 
              style={styles.eyeIcon} 
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  parentContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F3F3',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#A8A8A9',
    height: 55,
    width: '100%',
    paddingHorizontal: 10,
  },
  icon: {
    marginRight: 10,
  },
  inputBox: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  eyeIcon: {
    marginLeft: 15,
  },
});

export default InputFields;
