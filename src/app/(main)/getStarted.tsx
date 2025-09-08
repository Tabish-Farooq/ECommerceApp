import SubmitButtons from '@/src/components/molecules/SubmitButtons'
import { router } from 'expo-router'
import React from 'react'
import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native'

const GetStarted = () => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={require("../../../assets/images/bg.png")}
        style={styles.bgImg}
      >
        {/* Shadow Image at bottom */}
        <Image
          source={require("../../../assets/images/shadow.png")}
          style={styles.shadowImg}
        />

        {/* Heading, Subheading and Button */}
        <View style={styles.body}>
          <Text style={styles.mainTxt}>You want Authentic, here you go!</Text>
          <Text style={styles.subTxt}>Find it here, buy it now!</Text>

          <View style={styles.btnWrapper}>
            <SubmitButtons 
              title="Get Started"
              bgColor="#F83758"
              textColor="white"
              onPress={() => router.push('/(main)/(tabs)/home')}
            />
          </View>
        </View>
      </ImageBackground>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bgImg: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
    alignItems: 'center'
  },
  body: {
    marginTop: 240,
    alignItems: 'center'
  },
  mainTxt: {
    fontSize: 50,
    color: 'white',
    fontWeight:'600',
    textAlign: 'center'
  },
  subTxt:{
    fontSize:24,
    color:'#F2F2F2',
    fontWeight:'400',
    marginBottom: 20
  },
  btnWrapper: {
    width: 350,
    borderRadius: 30,
    overflow: 'hidden',
  },
  shadowImg: {
    position: 'absolute', // bottom pe fix karne ke liye
    bottom: 0,
    width: '100%',        // adjust karo shadow height
    resizeMode: 'cover'   // pura width aur height fill kare
  }
})

export default GetStarted
