import ProfileDetails from '@/src/components/molecules/ProfileDetails';
import SubmitButtons from '@/src/components/molecules/SubmitButtons';
import { FontAwesome } from '@expo/vector-icons';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Profile from '../../../../assets/images/Profile.svg';

const ProfileScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.childContainer}>

        {/* Header Section */}
        <View style={styles.headerContainer}>
          <Text style={styles.title}>Profile</Text>

          <TouchableOpacity activeOpacity={0.5}> 
            <Profile style={styles.profileImg}/>
          </TouchableOpacity>

          <FontAwesome 
            name="pencil" 
            color="white" 
            size={18} 
            style={styles.icon}
          />

          <Text style={[styles.title, styles.sectionMargin]}>
            Personal Details
          </Text>
        </View>

        <View style={styles.details}>
          {/* Personal Details */}
          <ProfileDetails label="Email Address" value="tabishfarooq@gmail.com" />
          <ProfileDetails label="Password" value="***********" />
          <Text style={styles.changePassTxt}>Change Password</Text>

          <View style={styles.line} />

          {/* Business Address */}
          <Text style={[styles.subTitle, styles.sectionMargin]}>
            Business Address Details
          </Text>
          <ProfileDetails label="Pincode" value="202001" />
          <ProfileDetails label="Country" value="India" />
          <ProfileDetails label="State" value="U.P" />
          <ProfileDetails label="City" value="Aligarh" />

          <View style={styles.line} />

          {/* Bank Account */}
          <Text style={[styles.subTitle, styles.sectionMargin]}>
            Bank Account Details
          </Text>
          <ProfileDetails label="Bank Account Number" value="204356XXXXXXX" />
          <ProfileDetails label="Account Holder’s Name" value="Tabish Farooq" />
          <ProfileDetails label="IFSC Code" value="SBIN00428" />

          {/* Save Button */}
          <View style={styles.btnWrapper}>
            <SubmitButtons 
              title="Save"
              bgColor="#F83758"
              textColor="white"
              onPress={() => Alert.alert("Saved")}
            />
          </View>
          
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'white',
  },
  childContainer:{
    flex:1,
  },
  headerContainer:{
    marginTop:50,
  },
  title:{
    fontFamily:'MontserratRegular',
    fontSize:25,
    fontWeight:"700",
    textAlign:'center',
  },
  subTitle:{
    fontFamily:'MontserratRegular',
    fontSize:24,
    fontWeight:"700",
    textAlign:'center',
    marginBottom:20,
  },
  profileImg:{
    marginTop:10,
    alignSelf:'center',
  },
  icon:{
    position:'absolute',
    alignSelf:'center',
    top:116,
    right:136,
  },
  details:{
    marginHorizontal:30,
    marginTop:20,
  },
  changePassTxt:{
    color:'#F83758',
    fontSize:16,
    fontWeight:'400',
    position:'absolute',
    top:220,
    right:5,
  },
  line:{
    borderBottomWidth:1,
    marginTop:35,
    borderColor:'#C4C4C4',
  },
  btnWrapper: {
    width: 350,
    borderRadius: 30,
    overflow: 'hidden',
    alignSelf: 'center',
    marginBottom: 40
  },
  sectionMargin:{
    marginTop:20,
  },
})

export default ProfileScreen;
