// src/components/molecules/ProductList.tsx
import { Entypo } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  FlatList,
  ListRenderItem,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { ProductRepository } from "../../repositories/productRepository";
import { Product } from "../../services/apiService";
import { useCartStore } from "../../store/cartStore";

const { width: SCREEN_W } = Dimensions.get("window");

type ProductListProps = {
  horizontal?: boolean;
  numColumns?: number;
};

const SPACING = { small: 5, medium: 10, large: 20 };
const COLORS = {
  white: "#FFFFFF",
  grey: "#BDBDBD",
  discount: "#FE735C",
  star: "#EDB310",
  primary: "#1976D2",
};

const CARD_WIDTH = 175;
const CARD_HEIGHT = 320;

const ProductList: React.FC<ProductListProps> = ({ horizontal = true, numColumns = 1 }) => {
  const [data, setData] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const addItem = useCartStore((s) => s.addItem);
  const itemsObj = useCartStore((s) => s.items);

  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.3, duration: 700, useNativeDriver: true }),
      ])
    ).start();
  }, [pulse]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const products = await ProductRepository.getProducts();
        setData(products);
      } catch (err) {
        console.error("Failed to load products", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const SkeletonItem = ({ index }: { index: number }) => {
    const animStyle = {
      opacity: pulse,
      transform: [
        {
          scale: (pulse as any).interpolate({
            inputRange: [0.3, 1],
            outputRange: [0.98, 1.01],
          }),
        },
      ],
    };

    return (
      <Animated.View key={`s-${index}`} style={[styles.container, numColumns > 1 && { width: "48%" }, animStyle]}>
        <View style={styles.imagePlaceholder}>
          <ActivityIndicator size="large" color={COLORS.grey} />
        </View>
        <View style={[styles.placeholderBar, { width: "80%", height: 16, marginTop: 10 }]} />
        <View style={[styles.placeholderBar, { width: "60%", height: 14, marginTop: 8 }]} />
      </Animated.View>
    );
  };

  const renderEachItem: ListRenderItem<Product> = ({ item }) => {
    const ProductImage = item.Img as any;
    const inCart = itemsObj && itemsObj[item.id];

    // map product -> shape expected by addItem (Omit<CartItem, 'qty'>)
    const productForCart = {
      id: item.id,
      heading: item.heading,
      price: item.price,
      cancelPrice: item.cancelPrice,
      discount: item.discount,
      rating: item.rating,
      Img: item.Img,
    };

    return (
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => router.push(`/eachItemDesc?id=${item.id}`)}
        style={[styles.container, numColumns > 1 && { width: "48%" }]}
      >
        <View style={styles.childContainer}>
          <View style={styles.imageWrapper}>
            {ProductImage ? <ProductImage width="100%" height={150} /> : <View style={{ height: 150, width: "100%", backgroundColor: "#eee" }} />}
          </View>

          <Text style={styles.mainTxt}>{item.heading}</Text>
          <Text style={styles.subTxt} numberOfLines={2}>
            {item.subHeading}
          </Text>

          <Text style={styles.price}>{item.price}</Text>

          <View style={styles.row}>
            <Text style={styles.cancelRs}>{item.cancelPrice}</Text>
            <Text style={styles.discount}>{item.discount}</Text>
          </View>

          <View style={styles.starsRow}>
            {Array.from({ length: 5 }).map((_, idx) => (
              <Entypo key={idx} name="star" color={idx < (item.rating ?? 0) ? COLORS.star : COLORS.grey} size={16} style={{ marginRight: 2 }} />
            ))}
          </View>

          {/* small add to cart button inside card (quick add) */}
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation(); // prevent card navigation when clicking add
              addItem(productForCart);
            }}
            style={styles.addBtn}
          >
            <Text style={styles.addBtnText}>{inCart ? `Add again` : "Add to Cart"}</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  if (loading) {
    const skeletonData = [1, 2, 3, 4];
    return (
      <FlatList
        data={skeletonData}
        keyExtractor={(i) => `s-${i}`}
        horizontal={horizontal}
        numColumns={numColumns}
        renderItem={({ index }) => <SkeletonItem index={index} />}
        columnWrapperStyle={numColumns > 1 ? { justifyContent: "space-between", marginBottom: SPACING.large } : undefined}
        contentContainerStyle={{ paddingHorizontal: SPACING.medium, paddingTop: SPACING.large }}
        showsHorizontalScrollIndicator={false}
      />
    );
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderEachItem}
      horizontal={horizontal}
      numColumns={numColumns}
      columnWrapperStyle={numColumns > 1 ? { justifyContent: "space-between", marginBottom: SPACING.large } : undefined}
      contentContainerStyle={{ paddingHorizontal: SPACING.medium, paddingTop: SPACING.large }}
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    height: CARD_HEIGHT,
    width: CARD_WIDTH,
    backgroundColor: COLORS.white,
    elevation: 5,
    marginBottom: SPACING.large,
    borderRadius: 10,
    padding: SPACING.small,
    marginRight: SPACING.medium,
  },
  childContainer: { flex: 1 },
  imagePlaceholder: { height: 150, width: "100%", borderRadius: 10, backgroundColor: "#EEE", justifyContent: "center", alignItems: "center" },
  imageWrapper: { height: 150, width: "100%", borderRadius: 10, overflow: "hidden", justifyContent: "center", alignItems: "center" },
  placeholderBar: { height: 12, backgroundColor: "#E6E6E6", borderRadius: 6, marginHorizontal: SPACING.small },
  mainTxt: { fontSize: 15, fontWeight: "600", paddingTop: SPACING.small, color: "black" },
  subTxt: { fontSize: 12, color: "#444" },
  price: { fontSize: 14, fontWeight: "700", marginTop: SPACING.small },
  row: { flexDirection: "row", alignItems: "center" },
  cancelRs: { textDecorationLine: "line-through", color: COLORS.grey, marginRight: 8 },
  discount: { color: COLORS.discount },
  starsRow: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  addBtn: { marginTop: 10, backgroundColor: COLORS.primary, paddingVertical: 8, borderRadius: 6, alignItems: "center" },
  addBtnText: { color: "white", fontWeight: "600" },
});

export default ProductList;
