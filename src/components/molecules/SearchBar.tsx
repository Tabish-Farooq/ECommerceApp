import React from "react";
import {
    StyleSheet,
    TextInput,
    TextStyle,
    View,
    ViewStyle,
} from "react-native";

type SearchBarProps = {
  placeholder?: string;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
};

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = "Search any Product...",
  containerStyle,
  inputStyle,
  leftIcon,
  rightIcon,
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      {/* Left Icon */}
      {leftIcon && <View style={styles.icon}>{leftIcon}</View>}

      {/* TextInput */}
      <TextInput
        style={[styles.searchBar, inputStyle]}
        placeholder={placeholder}
        placeholderTextColor="#999"
      />

      {/* Right Icon */}
      {rightIcon && <View style={styles.icon}>{rightIcon}</View>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",      // ✅ ek hi row mai sab
    alignItems: "center",      // ✅ vertical center
    height: 55,
    backgroundColor: "#fff",
    borderRadius: 10,
    elevation: 0.5,
    paddingHorizontal: 10,
  },
  searchBar: {
    flex: 1,                   // ✅ full width input between icons
    fontSize: 16,
    paddingVertical: 0,        // ✅ vertically align
    color: "#000",
  },
  icon: {
    marginHorizontal: 5,       // ✅ thoda gap icons ke liye
  },
});

export default SearchBar;
