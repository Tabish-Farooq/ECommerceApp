import { Entypo, Feather } from "@expo/vector-icons";
import React, { memo, useMemo } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useCartStore } from "../../store/cartStore";

const CartList: React.FC = memo(() => {
  // Get the items object directly, not as array
  const itemsObject = useCartStore((state) => state.items);
  const increment = useCartStore((state) => state.increment);
  const decrement = useCartStore((state) => state.decrement);
  const removeItem = useCartStore((state) => state.removeItem);

  // Convert to array only when items actually change
  const items = useMemo(() => {
    return Object.values(itemsObject);
  }, [itemsObject]);

  const renderEachItem = ({ item }: any) => {
    const ProductImage = item.Img;
    return (
      <View style={styles.card}>
        <View style={styles.productRow}>
          {typeof ProductImage === "function" ? (
            <ProductImage width={100} height={100} />
          ) : (
            <View style={{ width: 100, height: 100, backgroundColor: "#eee" }} />
          )}
          <View style={styles.detailsContainer}>
            <Text style={styles.productTitle}>{item.heading}</Text>
            <View style={styles.ratingRow}>
              <Text style={styles.ratingText}>{item.rating ?? "0"}</Text>
              {Array(5)
                .fill(null)
                .map((_, idx) => (
                  <Entypo
                    key={idx}
                    name="star"
                    color={idx < (item.rating ?? 0) ? "#F7B305" : "grey"}
                    size={18}
                  />
                ))}
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.priceText}>{item.price}</Text>
              {item.cancelPrice && <Text style={styles.oldPrice}>{item.cancelPrice}</Text>}
              {item.discount && <Text style={styles.offerText}>{item.discount}</Text>}
            </View>
            <View style={styles.qtyRow}>
              <TouchableOpacity onPress={() => decrement(item.id)}>
                <Feather name="minus-circle" size={22} color="black" />
              </TouchableOpacity>
              <Text style={styles.qtyText}>{item.qty}</Text>
              <TouchableOpacity onPress={() => increment(item.id)}>
                <Feather name="plus-circle" size={22} color="black" />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => removeItem(item.id)}>
                <Entypo name="trash" size={22} color="red" style={{ marginLeft: 10 }} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    );
  };

  return (
    <FlatList
      data={items}
      renderItem={renderEachItem}
      keyExtractor={(item) => item.id.toString()}
      showsVerticalScrollIndicator={false}
      ListEmptyComponent={
        <Text style={{ textAlign: "center", marginTop: 50, fontSize: 18, color: "black" }}>
          Cart is Empty
        </Text>
      }
    />
  );
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5", padding: 10 },
  card: { 
    width: "100%", 
    backgroundColor: "white", 
    borderRadius: 8, 
    elevation: 5, 
    padding: 10, 
    marginBottom: 15 
  },
  productRow: { flexDirection: "row" },
  detailsContainer: { flex: 1, marginLeft: 10 },
  productTitle: { fontSize: 15, fontWeight: "600", color: "black" },
  ratingRow: { flexDirection: "row", alignItems: "center", marginTop: 5 },
  ratingText: { fontSize: 16, fontWeight: "600", marginRight: 5, color: "black" },
  priceRow: { flexDirection: "row", alignItems: "center", marginTop: 10 },
  priceText: { fontSize: 16, fontWeight: "600", color: "black", marginRight: 10 },
  oldPrice: { 
    color: "#737373", 
    textDecorationLine: "line-through", 
    marginRight: 5 
  },
  offerText: { color: "#EB3030", fontSize: 12 },
  qtyRow: { flexDirection: "row", alignItems: "center", marginTop: 10 },
  qtyText: { 
    fontSize: 16, 
    fontWeight: "600", 
    marginHorizontal: 10, 
    color: "black" 
  },
});

export default CartList;