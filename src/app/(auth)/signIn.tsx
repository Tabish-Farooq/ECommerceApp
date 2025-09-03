import MainHeading from '@/src/components/atoms/MainHeading'
import InputFields from '@/src/components/molecules/InputFields'
import SubmitButtons from '@/src/components/molecules/SubmitButtons'
import { useRouter } from 'expo-router'
import React from 'react'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

// SVG icons
import Facebook from '../../../assets/images/Facebook.svg'
import IOS from '../../../assets/images/ios.svg'

const SignIn = () => {
  const router = useRouter();

  return (
    <View style={styles.parentContainer}>
      <View style={styles.childContainer}>
        <View style={styles.innerChildContainer}>

          {/* Heading */}
          <MainHeading heading={"Welcome \nBack !"}/>

          {/* Input Fields */}
          <View style={styles.inputArea}>
            <InputFields 
              placeholder="Username or Email" 
              iconName="person-sharp" 
              iconLibrary="Ionicons"
              keyboardType="email-address" 
            />

            <View style={{ marginTop: 20 }}>
              <InputFields 
                placeholder="Password" 
                iconName="lock" 
                iconLibrary="MaterialIcons"
                secureTextEntry 
                isPasswordField
              />
            </View>
          </View>

          {/* Forgot Password */}
          <TouchableOpacity 
            style={styles.forgotContainer} 
            onPress={() => router.push('/forgetPassword')}
          >
            <Text style={styles.forgetPassword}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* Login Button */}
          <SubmitButtons 
            title="Login"
            bgColor="#F83758"
            textColor="white"
            onPress={() => router.push('/(main)/getStarted')}
          />

          {/* OR Continue */}
          <View style={styles.medTxt}>
            <Text style={styles.txt}>- OR Continue with -</Text>
          </View>

          {/* Social Icons */}
          <View style={styles.socialContainer}>
            <TouchableOpacity style={styles.socialBtn}>
                <Image source={require("../../../assets/images/Google.png")}/>
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialBtn}><IOS /></TouchableOpacity>
            <TouchableOpacity style={styles.socialBtn}><Facebook /></TouchableOpacity>
          </View>

          {/* Sign Up Section */}
          <View style={styles.signupContainer}>
            <Text style={styles.txt}>Create an Account</Text>
            <TouchableOpacity onPress={() => router.push('/signUp')}>
              <Text style={[styles.txt, { color:'#F83758', marginLeft: 5 }]}>Sign Up</Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  parentContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
  childContainer:{
    flex:1,
  },
  innerChildContainer:{
    flex:1,
  },
  inputArea:{
    marginTop: 30,
    marginHorizontal:30
  },
  forgotContainer:{
    alignSelf: 'flex-end',
    marginRight: 30,
    marginTop: 10,
  },
  forgetPassword:{
    fontFamily: 'MontserratRegular',
    fontWeight: '200',
    color: '#F83758',
  },
  medTxt:{
    marginTop: 40,
    alignItems: 'center',
  },
  txt:{
    color:'#575757',
    fontSize:16,
    fontFamily:'MontserratRegular',
  },
  socialContainer:{
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
  },
  socialBtn:{
    marginHorizontal: 5,
  },
  signupContainer:{
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
  }
})

export default SignIn
