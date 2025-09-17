import CartList from "@/src/components/molecules/CartList";
import { useCartStore } from "@/src/store/cartStore";
import { Feather, FontAwesome } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

const Cart = () => {
  const [address, setAddress] = useState(
    "216 St Paul's Rd, London N1 2LL, UK Contact : +44-784232"
  );
  const [isEditing, setIsEditing] = useState(false);

  // Use individual selectors for primitive values
  const totalAmount = useCartStore((state) => state.totalAmount);
  const totalItems = useCartStore((state) => state.totalItems);

  return (
    <KeyboardAvoidingView 
      style={{ flex: 1 }} 
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.container}>
        <Text style={styles.Maintxt}>Cart</Text>

        <View style={{ flexDirection: "row", marginTop: 10 }}>
          <View style={styles.addressContainer}>
            <View style={styles.addressHeader}>
              <Text style={styles.addressLabel}>Address :</Text>
              <TouchableOpacity onPress={() => setIsEditing(!isEditing)}>
                <FontAwesome name="edit" color={"black"} size={22} />
              </TouchableOpacity>
            </View>

            {isEditing ? (
              <TextInput
                style={styles.addressInput}
                value={address}
                onChangeText={setAddress}
                multiline
              />
            ) : (
              <Text style={styles.addressText}>{address}</Text>
            )}
          </View>

          <View style={styles.addButton}>
            <TouchableOpacity>
              <Feather name="plus-circle" color={"black"} size={30} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.cartContainer}>
          <CartList />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Items: {totalItems} | Total: ₹{totalAmount.toFixed(2)}
          </Text>
          <TouchableOpacity style={styles.checkoutBtn}>
            <Text style={styles.checkoutText}>Checkout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "white" 
  },
  Maintxt: { 
    fontSize: 28, 
    fontWeight: "600", 
    textAlign: "center", 
    marginTop: 50 
  },
  addressContainer: {
    width: 220, 
    height: 110, 
    backgroundColor: "white", 
    elevation: 3, 
    marginStart: 20, 
    borderRadius: 10
  },
  addressHeader: {
    flexDirection: "row", 
    alignItems: "center", 
    justifyContent: "space-between", 
    marginHorizontal: 10
  },
  addressLabel: {
    fontSize: 16, 
    fontWeight: "600", 
    padding: 10
  },
  addressInput: {
    paddingHorizontal: 20, 
    fontSize: 15,
    flex: 1,
    textAlignVertical: 'top'
  },
  addressText: {
    paddingHorizontal: 20, 
    fontSize: 15
  },
  addButton: {
    width: 79, 
    height: 110, 
    backgroundColor: "white", 
    elevation: 3, 
    marginStart: 20, 
    borderRadius: 10, 
    justifyContent: "center", 
    alignItems: "center"
  },
  cartContainer: {
    flex: 1, 
    marginHorizontal: 20, 
    marginTop: 20
  },
  footer: { 
    height: 60, 
    backgroundColor: "white", 
    borderTopWidth: 1, 
    borderColor: "#ddd", 
    flexDirection: "row", 
    alignItems: "center", 
    justifyContent: "space-between", 
    paddingHorizontal: 20 
  },
  footerText: { 
    fontSize: 16, 
    fontWeight: "600", 
    color: "black" 
  },
  checkoutBtn: { 
    backgroundColor: "#1e90ff", 
    paddingVertical: 10, 
    paddingHorizontal: 20, 
    borderRadius: 8 
  },
  checkoutText: {
    color: "white", 
    fontWeight: "600"
  }
});

export default Cart;