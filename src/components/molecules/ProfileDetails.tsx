import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface ProfileDetailsProps {
  label: string;   // upar ka heading (e.g., "Email Address")
  value: string;   // box ke andar ka text (e.g., "tabishfarooq@gmail.com")
}

const ProfileDetails: React.FC<ProfileDetailsProps> = ({ label, value }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.txt}>{label}</Text>
      
      <View style={styles.detailsContainer}>
        <Text style={styles.valueTxt}>{value}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container:{
    marginBottom:20,
    borderRadius:20
  },
  txt:{
    fontSize:16,
    color:'#000000',
    fontWeight:'300',
    marginBottom:10,
    marginStart:5
  },
  detailsContainer:{
    borderWidth:1,
    width:'100%',
    height:55,
    backgroundColor:"#F3F3F3",
    borderColor: '#A8A8A9',
    borderRadius:10,
    justifyContent:"center",
    paddingHorizontal:15,
    marginBottom:15,
  },
  valueTxt:{
    fontSize:16,
    color:'#000000',
    fontWeight:'500'
  }
});

export default ProfileDetails;
