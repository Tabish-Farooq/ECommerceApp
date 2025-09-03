import MainHeading from '@/src/components/atoms/MainHeading'
import InputFields from '@/src/components/molecules/InputFields'
import SubmitButtons from '@/src/components/molecules/SubmitButtons'
import { useRouter } from 'expo-router'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const ForgetPassword = () => {
   const router = useRouter();
  return (
    <View style={styles.container}>
      <View style={styles.childContainer}>
        {/* Heading */}
        <MainHeading heading={"Forgot\npassword?"}/>

        {/* Input Fields */}
        <View style={styles.inputArea}>
          <InputFields 
            placeholder="Enter your email address" 
            iconName="envelope" 
            iconLibrary="FontAwesome"
            keyboardType="email-address" 
          />
        </View>

        {/* Info text with red * */}
        <Text style={styles.infoText}>
          <Text style={styles.redStar}>* </Text>
          We will send you a message to set or reset   your new password
        </Text>

        {/* Submit button */}
        <SubmitButtons 
          title="Submit"
          bgColor="#F83758"
          textColor="white"
          onPress={() => router.push('/(auth)/signIn')}
        />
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
  inputArea: {
    marginTop: 30,
    marginHorizontal: 30,
  },
  infoText:{
    marginTop:15,
    marginHorizontal:30,
    fontSize:14,
    color:'#575757',
    fontFamily:'MontserratRegular',
    lineHeight:20
  },
  redStar:{
    color:'#F83758',
    fontWeight:'bold'
  }
})

export default ForgetPassword
