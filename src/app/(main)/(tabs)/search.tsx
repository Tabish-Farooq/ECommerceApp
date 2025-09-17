import ProductList from '@/src/components/molecules/ProductList';
import SearchBar from '@/src/components/molecules/SearchBar';
import { AntDesign, Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Image from "../../../../assets/images/image.svg";
import Logo from "../../../../assets/images/logo.svg";
import TopBar from "../../../../assets/images/tobBar.svg";

const search = () => {
  return (
    <View style={styles.container}>
            {/* ✅ Fixed Header + SearchBar */}
            <View style={styles.fixedHeader}>
              <View style={styles.headerRow}>
                <TouchableOpacity>
                  <TopBar />
                </TouchableOpacity>
                <Logo />
                <TouchableOpacity>
                  <Image />
                </TouchableOpacity>
              </View>
      
              <SearchBar
                placeholder="Search products here..."
                containerStyle={styles.searchBarContainer}
                inputStyle={styles.searchBarInput}
                leftIcon={<AntDesign name="search1" color="#BBBBBB" size={24} />}
                rightIcon={<Ionicons name="mic-outline" color="#BBBBBB" size={28} />}
              />
            </View>
      <View style={styles.childContainer}> 
       <ProductList horizontal={false} numColumns={2} />

      </View>
       
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'white'
  },
  childContainer:{
    flex:1,
    
  },
  fixedHeader: {
    backgroundColor: "#f8f8f8",
    paddingTop: 50,
    paddingBottom: 15,
  },
  // Header
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 30,
  },
  searchBarContainer: { marginHorizontal: 30, marginTop: 20 },
  searchBarInput: { borderRadius: 10 },
})
export default search