import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import Shirt from "../../../assets/images/shirt.svg"

const SearchList = () => {
  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.childContainer}>
       <Shirt/>
       <Text style={styles.mainTxt}>Mens Starry</Text>
       <Text style={styles.subTxt}>Mens Starry Sky Printed Shirt 100% Cotton Fabric</Text>
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
    container:{
        height:500,
        width:300,
    },
    childContainer:{
        width:"100%"
    },
    mainTxt:{
      fontSize:24,
      fontWeight:'500'
    },
    subTxt:{
      fontWeight:"400",
      fontSize:18
    }
})
export default SearchList