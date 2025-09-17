import { AntDesign, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React, { Suspense, useEffect, useState } from "react";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";
import Logo from "../../../../assets/images/logo.svg";

// ✅ Direct Import (Fast Load)
import SearchBar from "@/src/components/molecules/SearchBar";

// ✅ Lazy Imports (Staggered Load)
const ProductList = React.lazy(() =>
  import("@/src/components/molecules/ProductList")
);
const ValidOffer = React.lazy(() =>
  import("@/src/components/molecules/ValidOffer")
);
const CircularOne = React.lazy(() =>
  import("../../../../assets/images/circularOne.svg")
);
const CircularTwo = React.lazy(() =>
  import("../../../../assets/images/circularTwo.svg")
);
const CircularThree = React.lazy(() =>
  import("../../../../assets/images/circularThree.svg")
);
const CircularFour = React.lazy(() =>
  import("../../../../assets/images/circularFour.svg")
);
const CircularFive = React.lazy(() =>
  import("../../../../assets/images/circularFive.svg")
);
const BannerOne = React.lazy(() =>
  import("../../../../assets/images/largeImg.svg")
);

const Filter = React.lazy(() => import("../../../../assets/images/filter.svg"));
const Sort = React.lazy(() => import("../../../../assets/images/sort.svg"));
const Special = React.lazy(() =>
  import("../../../../assets/images/special.svg")
);
const Summer = React.lazy(() => import("../../../../assets/images/summer.svg"));
const Shoe = React.lazy(() => import("../../../../assets/images/shoe.svg"));
const ViewAll = React.lazy(() =>
  import("../../../../assets/images/viewAllBtn.svg")
);

// ✅ Simple Skeleton Loader
const Skeleton = ({ width, height, radius = 4 }: any) => (
  <View
    style={{
      width,
      height,
      borderRadius: radius,
      backgroundColor: "#e0e0e0",
      margin: 5,
    }}
  />
);

const Home: React.FC = () => {
  const [step, setStep] = useState(0);

  // staged rendering (every 300ms → 2 sec total screen load)
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setStep(i);
      if (i > 7) clearInterval(interval); // STEP 7 for Sponsored
    }, 300);
    return () => clearInterval(interval);
  }, []);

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
        <Suspense fallback={<Skeleton width={60} height={60} radius={30} />}>
          <SvgIcon />
        </Suspense>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* ✅ Header (Fast, no lazy) */}
      <View style={styles.fixedHeader}>
        <View style={styles.headerRow}>
          <Text style={{ fontSize: 20, fontWeight: "600" }}>MyShop</Text>
          <Logo/>
          <Ionicons name="cart-outline" size={28} color="black" />
        </View>

        <SearchBar
          placeholder="Search products here..."
          containerStyle={styles.searchBarContainer}
          inputStyle={styles.searchBarInput}
          leftIcon={<AntDesign name="search1" color="#BBBBBB" size={24} />}
          rightIcon={<Ionicons name="mic-outline" color="#BBBBBB" size={28} />}
        />
      </View>

      {/* ✅ Scrollable Content */}
      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* STEP 1 → Circular List */}
        {step >= 1 && (
          <View style={styles.eachIem}>
            <FlatList
              data={data}
              keyExtractor={(item) => item.id}
              renderItem={renderEachItem}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.flatListContent}
            />
          </View>
        )}

        {/* STEP 2 → Banner */}
        {step >= 2 && (
          <View style={styles.banner}>
            <Suspense
              fallback={<Skeleton width={"90%"} height={150} radius={10} />}
            >
              <BannerOne />
            </Suspense>
          </View>
        )}

        {/* STEP 3 → Deal of the Day */}
        {step >= 3 && (
          <Suspense fallback={<Skeleton width={"95%"} height={60} radius={8} />}>
            <ValidOffer
              title="Deal of the Day"
              Icon={() => (
                <MaterialCommunityIcons
                  name="alarm-check"
                  color="white"
                  size={22}
                />
              )}
              rightIcon={ViewAll}
              timer
              bgColor="#4392F9"
            />
          </Suspense>
        )}

        {/* STEP 4 → Products */}
        {step >= 4 && (
          <Suspense
            fallback={<Skeleton width={"95%"} height={200} radius={8} />}
          >
            <ProductList horizontal={true} numColumns={1} />
          </Suspense>
        )}

        {/* STEP 5 → Special Offers */}
        {step >= 5 && (
          <View style={styles.special}>
            <Text style={styles.specialHeading}>Special Offers</Text>
            <View style={styles.row}>
              <Suspense fallback={<Skeleton width={80} height={80} radius={8} />}>
                <Special style={styles.specialImg} />
              </Suspense>
              <Text style={styles.specialText}>
                We make sure you get the {"\n"}offer you need at best prices
              </Text>
            </View>
          </View>
        )}

        {/* STEP 6 → Trending + Summer */}
        {step >= 6 && (
          <>
            <Suspense
              fallback={<Skeleton width={"95%"} height={60} radius={8} />}
            >
              <ValidOffer
                title="Trending Products"
                Icon={() => (
                  <MaterialCommunityIcons
                    name="calendar"
                    color="white"
                    size={22}
                  />
                )}
                rightIcon={ViewAll}
                date="28/09/25"
                bgColor="#FD6E87"
              />
            </Suspense>

            <Suspense
              fallback={<Skeleton width={"95%"} height={200} radius={8} />}
            >
              <ProductList horizontal={true} numColumns={1} />
            </Suspense>

            <View style={styles.summerWrapper}>
              <Suspense
                fallback={<Skeleton width={"90%"} height={150} radius={8} />}
              >
                <Summer />
              </Suspense>
            </View>
          </>
        )}

        {/* STEP 7 → Sponsored */}
        {step >= 7 && (
          <View style={styles.sponsored}>
            <Text style={styles.sponsoredTitle}>Sponsored</Text>
            <View style={styles.sponsoredImgWrapper}>
              <Suspense
                fallback={<Skeleton width={"90%"} height={200} radius={8} />}
              >
                <Shoe />
              </Suspense>
            </View>
            <Text style={styles.sponsoredOffer}>up to 50% Off</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f8f8" },
  fixedHeader: {
    backgroundColor: "#f8f8f8",
    paddingTop: 50,
    paddingBottom: 15,
  },
  scrollArea: { flex: 1 },
  scrollContent: { paddingBottom: 20 },

  // Header
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 30,
  },
  searchBarContainer: { marginHorizontal: 30, marginTop: 20 },
  searchBarInput: { borderRadius: 10 },

  // Circular List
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
  flatListContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  // Banner
  banner: { alignItems: "center", marginTop: 20 },

  // Special Offers
  special: {
    backgroundColor: "white",
    marginVertical: 15,
    padding: 10,
  },
  specialHeading: { textAlign: "center", fontSize: 18, fontWeight: "600" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },
  specialImg: { marginRight: 10 },
  specialText: { flex: 1, fontSize: 16, textAlign: "left" },

  // Summer
  summerWrapper: { alignItems: "center", marginTop: 20 },

  // Sponsored
  sponsored: {
    width: "100%",
    backgroundColor: "white",
    marginTop: 15,
    paddingBottom: 20,
  },
  sponsoredTitle: {
    fontSize: 22,
    fontWeight: "500",
    padding: 20,
    paddingBottom: 0,
  },
  sponsoredImgWrapper: { alignItems: "center", padding: 10 },
  sponsoredOffer: { fontSize: 22, fontWeight: "500", paddingHorizontal: 20 },
});

export default Home;
