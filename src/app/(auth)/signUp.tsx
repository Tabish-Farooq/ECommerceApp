import MainHeading from '@/src/components/atoms/MainHeading';
import InputFields from '@/src/components/molecules/InputFields';
import SubmitButtons from '@/src/components/molecules/SubmitButtons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// SVG icons
import Facebook from '../../../assets/images/Facebook.svg';
import IOS from '../../../assets/images/ios.svg';

const SignUp = () => {
     const router = useRouter();
  const handleRegisterPress = () => {
    Alert.alert("Register button tapped!");
  };

  return (
    <View style={styles.container}>
      <View style={styles.childContainer}>
        <MainHeading heading={'Create an \naccount'} />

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

          <View style={{ marginTop: 20 }}>
            <InputFields
              placeholder="Confirm Password"
              iconName="lock"
              iconLibrary="MaterialIcons"
              secureTextEntry
              isPasswordField
            />
          </View>
        </View>

        {/* Line with clickable 'Register' */}
        <Text style={styles.register}>
          By clicking the{' '}
          <Text style={styles.registerLink} onPress={handleRegisterPress}>
            Register
          </Text>{' '}
          button, you agree to the public offer
        </Text>

        <SubmitButtons 
            title="Create Account"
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
            <Text style={styles.txt}>I Already Have an Account</Text>
            <TouchableOpacity onPress={() => router.push('/signIn')}>
              <Text style={[styles.txt, { color:'#F83758', marginLeft: 5 }]}>Sign In</Text>
            </TouchableOpacity>
          </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  childContainer: {
    flex: 1,
  },
  inputArea: {
    marginTop: 30,
    marginHorizontal: 30,
  },
  register: {
    textAlign: 'center',
    marginHorizontal: 30,
    marginTop: 20,
    fontSize: 16,
    color: '#676767',
    fontFamily: 'MontserratRegular',
  },
  registerLink: {
    color: 'red',
    fontFamily: 'MontserratRegular',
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
});

export default SignUp;
