import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { colors } from "../constants/colors";

export default function ExpenseList({ expenses }) {
  if (expenses.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No expenses yet ☕</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={expenses}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <Text style={styles.description}>{item.description}</Text>
          <Text style={styles.amount}>${item.amount.toFixed(2)}</Text>

          <Text style={styles.category}>{item.category}</Text>
          <Text style={styles.date}>{item.date}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  emptyContainer: {
    padding: 20,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: colors.mocha,
  },

  item: {
    padding: 18,
    marginVertical: 10,
    marginHorizontal: 20,
    backgroundColor: colors.card,
    borderRadius: 16,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 2,
  },

  description: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.espresso,
  },
  amount: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.cinnamon,
    marginTop: 6,
  },
  category: {
    fontSize: 14,
    color: colors.mocha,
    marginTop: 6,
  },
  date: {
    fontSize: 12,
    color: colors.caramel,
    marginTop: 4,
  },
});
