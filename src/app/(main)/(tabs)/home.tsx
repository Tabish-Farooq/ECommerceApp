import SearchBar from "@/src/components/molecules/SearchBar";
import { AntDesign, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import ProductList from "@/src/components/molecules/ProductList";
import ValidOffer from "@/src/components/molecules/ValidOffer";
import CircularFive from "../../../../assets/images/circularFive.svg";
import CircularFour from "../../../../assets/images/circularFour.svg";
import CircularOne from "../../../../assets/images/circularOne.svg";
import CircularThree from "../../../../assets/images/circularThree.svg";
import CircularTwo from "../../../../assets/images/circularTwo.svg";
import Filter from "../../../../assets/images/filter.svg";
import Image from "../../../../assets/images/image.svg";
import BannerOne from "../../../../assets/images/largeImg.svg";
import Logo from "../../../../assets/images/logo.svg";
import Sort from "../../../../assets/images/sort.svg";
import Special from "../../../../assets/images/special.svg";
import Summer from "../../../../assets/images/summer.svg";
import TopBar from "../../../../assets/images/tobBar.svg";
import ViewAll from "../../../../assets/images/viewAllBtn.svg";


const Home: React.FC = () => {
  const data = [
    { id: "1", Img: CircularOne },
    { id: "2", Img: CircularTwo },
    { id: "3", Img: CircularThree },
    { id: "4", Img: CircularFour },
    { id: "5", Img: CircularFive },
  ];

  const renderEachItem = ({ item }: { item: { id: string; Img: React.FC } }) => {
    const SvgIcon = item.Img;
    return (
      <View style={styles.circleImg}>
        <SvgIcon />
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.childContainer}>
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity>
            <TopBar />
          </TouchableOpacity>
          <Logo />
          <TouchableOpacity>
            <Image />
          </TouchableOpacity>
        </View>

        {/* SearchBar */}
        <SearchBar
          placeholder="Search products here..."
          containerStyle={{ marginHorizontal: 30, marginTop: 25 }}
          inputStyle={{ borderRadius: 10 }}
          leftIcon={<AntDesign name="search1" color="#BBBBBB" size={24} />}
          rightIcon={<Ionicons name="mic-outline" color="#BBBBBB" size={28} />}
        />

        {/* Divider */}
        <View style={styles.dividerRow}>
          <Text style={styles.allTxt}>All Featured</Text>
          <View style={styles.iconRow}>
            <TouchableOpacity>
              <Filter />
            </TouchableOpacity>
            <TouchableOpacity style={{ marginLeft: -12 }}>
              <Sort />
            </TouchableOpacity>
          </View>
        </View>

        {/* Circular List */}
        <View style={styles.eachIem}>
          <FlatList
            data={data}
            keyExtractor={(item) => item.id}
            renderItem={renderEachItem}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              flexGrow: 1,
              justifyContent: "center",
              alignItems: "center",
            }}
          />
        </View>

        {/* Banner */}
        <View style={styles.banner}>
          <TouchableOpacity activeOpacity={0.7}>
            <BannerOne />
          </TouchableOpacity>
        </View>

        {/* ✅ Deal of the Day with countdown */}
        <ValidOffer
          title="Deal of the Day"
          Icon={() => (
            <MaterialCommunityIcons name="alarm-check" color="white" size={22} />
          )}
          rightIcon={ViewAll}
          timer // countdown mode
          bgColor="#4392F9"
        />

        <ProductList />

        {/* Special Offers */}
        <View style={styles.special}>
          <Text style={styles.specialHeading}>Special Offers</Text>
          <View style={styles.row}>
            <Special style={styles.specialImg} />
            <Text style={styles.specialText}>
              We make sure you get the {"\n"}offer you need at best prices
            </Text>
          </View>
        </View>

        {/* ✅ Trending Products with calendar icon and expiry date */}
        <ValidOffer
          title="Trending Products"
          Icon={() => (
            <MaterialCommunityIcons name="calendar" color="white" size={22} />
          )}
          rightIcon={ViewAll}
          date="28/09/25" // example last week of current month
          bgColor="#FD6E87"
        />
        <ProductList/>
        <View style={{alignItems:'center',marginTop:20}}>
         <Summer/>
         
        </View>
        <Text style={[styles.allTxt,{marginHorizontal:10,marginTop:10}]}>New Arrivals </Text>
        <View>
          <Text style={[styles.allTxt,{marginHorizontal:10,marginTop:4,fontSize:18,fontWeight:'400'}]}>Summer’ 25 Collections</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f8f8" },
  childContainer: { flex: 1, marginTop: 60 },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 30,
  },
  allTxt: { fontSize: 22, fontWeight: "500" },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 30,
    marginTop: 20,
  },
  iconRow: { flexDirection: "row", marginStart: 30, alignItems: "center" },
  eachIem: {
    backgroundColor: "white",
    height: 100,
    marginTop: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  circleImg: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  banner: { alignItems: "center", marginTop: 20 },
  special: {
    backgroundColor: "white",
    marginVertical: 15,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  specialHeading: { textAlign: "center", fontSize: 18, fontWeight: "600" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 2,
  },
  specialImg: { marginRight: 10 },
  specialText: { flex: 1, fontSize: 16, textAlign: "left" },
});

export default Home;
