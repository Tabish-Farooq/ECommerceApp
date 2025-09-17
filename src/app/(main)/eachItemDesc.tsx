// src/app/(main)/eachItemDesc.tsx
import { ProductRepository } from "@/src/repositories/productRepository";
import { Product } from "@/src/services/apiService";
import { useCartStore } from "@/src/store/cartStore";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const EachItemDesc: React.FC = () => {
  const params = useLocalSearchParams<{ id?: string }>();
  const id = params.id ? Number(params.id) : undefined;
  const [product, setProduct] = useState<Product | null>(null);
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    const load = async () => {
      if (!id) return;
      const p = await ProductRepository.getProductById(id);
      if (p) setProduct(p);
    };
    load();
  }, [id]);

  if (!product) {
    return (
      <View style={styles.center}>
        <Text>Loading product...</Text>
      </View>
    );
  }

  const ProductImage = product.Img as any;

  const productForCart = {
    id: product.id,
    heading: product.heading,
    price: product.price,
    cancelPrice: product.cancelPrice,
    discount: product.discount,
    rating: product.rating,
    Img: product.Img,
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {ProductImage ? <ProductImage width={220} height={220} /> : null}
      <Text style={styles.title}>{product.heading}</Text>
      <Text style={styles.price}>{product.price}</Text>
      {product.cancelPrice ? <Text style={styles.oldPrice}>{product.cancelPrice}</Text> : null}
      <Text style={styles.sub}>{product.subHeading}</Text>

      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => {
          addItem(productForCart);
          router.back(); // optional: go back to previous screen after adding
        }}
      >
        <Text style={{ color: "white", fontWeight: "600" }}>Add to Cart</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default EachItemDesc;

const styles = StyleSheet.create({
  container: { flexGrow: 1, alignItems: "center", padding: 20, backgroundColor: "white" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, fontWeight: "700", marginTop: 12, color: "black" },
  price: { fontSize: 20, fontWeight: "700", marginTop: 6, color: "green" },
  oldPrice: { fontSize: 14, textDecorationLine: "line-through", color: "#777", marginTop: 4 },
  sub: { fontSize: 14, color: "#444", marginTop: 10, textAlign: "center" },
  addBtn: { marginTop: 20, backgroundColor: "#1e90ff", paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8 },
});
