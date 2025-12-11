import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { loadExpenses, saveExpenses } from "../utils/storage";
import ExpenseList from "../components/ExpenseList";
import { colors } from "../constants/colors";

export default function HomeScreen({ route, navigation }) {
  const [expenses, setExpenses] = useState([]);

  const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);

  // Load stored expenses once
  useEffect(() => {
    async function fetchData() {
      const stored = await loadExpenses();
      setExpenses(stored);
    }
    fetchData();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Expense Tracker</Text>

      <Text style={styles.totalText}>
        Total Spent: <Text style={styles.totalNumber}>${totalSpent.toFixed(2)}</Text>
      </Text>

      <ExpenseList expenses={expenses} />

      <View style={styles.buttonContainer}>

        {/* ADD EXPENSE BUTTON */}
        <TouchableOpacity
          style={styles.addButton}
          onPress={() =>
            navigation.navigate("AddExpense", {
              onAdd: (expense) => {
                setExpenses((prev) => {
                  const updated = [...prev, expense];
                  saveExpenses(updated);
                  return updated;
                });
              },
            })
          }
        >
          <Text style={styles.addButtonText}>+ Add Expense</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg, 
    paddingTop: 60,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    textAlign: "center",
    color: colors.espresso,
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  totalText: {
    textAlign: "center",
    fontSize: 18,
    color: colors.mocha,
    marginBottom: 20,
  },
  totalNumber: {
    fontWeight: "700",
    color: colors.cinnamon, 
  },

  buttonContainer: {
    padding: 20,
  },

  addButton: {
    backgroundColor: colors.cinnamon, 
    paddingVertical: 14,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 5,
    elevation: 3,
  },
  addButtonText: {
    textAlign: "center",
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
});

