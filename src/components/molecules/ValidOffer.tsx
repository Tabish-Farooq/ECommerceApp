import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from "react-native";

interface ValidOfferProps {
  title?: string;
  Icon?: React.FC<any>;
  rightIcon?: React.FC<any>;
  date?: string; // expiry date
  timer?: boolean; // countdown mode
  bgColor?: string;
  containerStyle?: ViewStyle;
}

const ValidOffer: React.FC<ValidOfferProps> = ({
  title = "Deal of the Day",
  Icon,
  rightIcon: RightIcon,
  date,
  timer = false,
  bgColor = "#4392F9",
  containerStyle,
}) => {
  const [timeLeft, setTimeLeft] = useState(24 * 60 * 60); // default 24 hours in seconds

  // Countdown logic
  useEffect(() => {
    if (timer) {
      const interval = setInterval(() => {
        setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [timer]);

  // Format seconds -> 22h 55m 20s
  const formatTime = (secs: number) => {
    const hrs = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    const sec = secs % 60;
    return `${hrs}h ${mins}m ${sec}s remaining`;
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={[styles.childContainer, { backgroundColor: bgColor }]}>
        {/* Title */}
        <Text style={styles.title}>{title}</Text>

        {/* Row: Icon + Timer/Date + Right Icon */}
        <View style={styles.row}>
          <View style={styles.leftRow}>
            {Icon && <Icon />}
            <Text style={styles.dateText}>
              {timer
                ? formatTime(timeLeft)
                : date
                ? `Last Date ${date}`
                : ""}
            </Text>
          </View>

          <TouchableOpacity activeOpacity={0.7}>
            {RightIcon && <RightIcon />}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, marginTop: 30 },
  childContainer: { borderRadius: 12, padding: 12 },
  title: { fontSize: 20, color: "#FFFFFF", fontWeight: "600", marginBottom: 8 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  leftRow: { flexDirection: "row", alignItems: "center" },
  dateText: { fontSize: 15, color: "#FFFFFF", marginLeft: 6 },
});

export default ValidOffer;
