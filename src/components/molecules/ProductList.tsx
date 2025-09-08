import { Entypo } from "@expo/vector-icons";
import React from "react";
import {
    FlatList,
    ListRenderItem,
    StyleSheet,
    Text,
    View,
} from "react-native";
import Shoes from "../../../assets/images/productOne.svg";
import Woman from "../../../assets/images/woman.svg";

// ✅ Type for SVG Components
type SvgComponent = React.FC<React.ComponentProps<any>>;

// ✅ Product type
type ProductType = {
  id: number;
  Img: SvgComponent;
  heading: string;
  subHeading: string;
  price: string;
  cancelPrice: string;
  discount: string;
  rating: number;
};

// ✅ Spacing & Colors Constants
const SPACING = {
  small: 5,
  medium: 10,
  large: 20,
};

const COLORS = {
  white: "#FFFFFF",
  grey: "grey",
  discount: "#FE735C",
  star: "#EDB310",
};

const ProductList: React.FC = () => {
  const data: ProductType[] = [
    {
      id: 1,
      Img: Shoes,
      heading: "HRX by Hrithik Roshan",
      subHeading: "Stylish, durable, and comfy shoes.",
      price: "₹2499",
      cancelPrice: "₹4999",
      discount: "50%Off",
      rating: 4,
    },
    {
      id: 2,
      Img: Woman,
      heading: "Women Printed Kurta",
      subHeading:
        "Soft, breathable fabric with durable stitching for all-day comfort",
      price: "₹1500",
      cancelPrice: "₹2499",
      discount: "40%Off",
      rating: 3,
    },
    {
      id: 3,
      Img: Shoes,
      heading: "HRX by Hrithik Roshan",
      subHeading: "Stylish, durable, and comfy shoes.",
      price: "₹2499",
      cancelPrice: "₹4999",
      discount: "50%Off",
      rating: 4,
    },
    {
      id: 4,
      Img: Woman,
      heading: "Women Printed Kurta",
      subHeading:
        "Soft, breathable fabric with durable stitching for all-day comfort",
      price: "₹1500",
      cancelPrice: "₹2499",
      discount: "40%Off",
      rating: 3,
    },
  ];

  const renderEachItem: ListRenderItem<ProductType> = ({ item }) => {
    const ProductImage = item.Img;

    return (
      <View style={styles.container}>
        <View style={styles.childContainer}>
          <ProductImage />
          <Text style={styles.mainTxt}>{item.heading}</Text>
          <Text style={styles.subTxt}>{item.subHeading}</Text>

          <Text style={styles.price}>{item.price}</Text>

          <View style={styles.row}>
            <Text style={styles.cancelRs}>{item.cancelPrice}</Text>
            <Text style={styles.discount}>{item.discount}</Text>
          </View>

          {/* ⭐ Dynamic Stars */}
          <View style={styles.starsRow}>
            {Array.from({ length: 5 }).map((_, index) => (
              <Entypo
                key={index}
                name="star"
                color={index < item.rating ? COLORS.star : COLORS.grey}
                size={18}
                style={styles.star}
              />
            ))}
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.listView}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderEachItem}
        horizontal
        showsHorizontalScrollIndicator ={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 265,
    width: 170,
    backgroundColor: COLORS.white,
    elevation: 5,
    marginHorizontal: SPACING.small,
    marginTop: SPACING.large,
  },
  childContainer: {
    flex: 1,
  },
  mainTxt: {
    fontFamily: "MontserratSemiBold",
    fontSize: 15,
    fontWeight: "500",
    padding: SPACING.small,
  },
  subTxt: {
    fontFamily: "MontserratSemiBold",
    fontWeight: "200",
    fontSize: 11,
    paddingHorizontal: SPACING.small,
  },
  price: {
    fontFamily: "MontserratSemiBold",
    fontSize: 14,
    fontWeight: "700",
    marginTop: SPACING.small,
    paddingHorizontal: SPACING.small,
  },
  row: {
    flexDirection: "row",
  },
  cancelRs: {
    textDecorationLine: "line-through",
    color: COLORS.grey,
    paddingHorizontal: SPACING.small,
  },
  discount: {
    color: COLORS.discount,
  },
  starsRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  star: {
    paddingHorizontal: 2,
    marginTop: SPACING.small,
  },
  listView: {
    flex: 1,
  },
});

export default ProductList;
