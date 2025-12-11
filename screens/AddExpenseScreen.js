import React, { useState } from "react";
import { Picker } from "@react-native-picker/picker";
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity,
  StyleSheet,
  Alert
} from "react-native";
import { colors } from "../constants/colors";

export default function AddExpenseScreen({ route, navigation }) {

  const onAdd = route.params?.onAdd;

  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  const handleSave = () => {
    if (!amount || !description || !category) {
      Alert.alert("Missing info", "Please fill out all fields.");
      return;
    }

    const expense = {
      id: Date.now(),
      amount: parseFloat(amount),
      description,
      category,
      date: new Date().toISOString().split("T")[0],
    };

    if (onAdd) onAdd(expense);

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add New Expense</Text>

      <Text style={styles.label}>Amount</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Enter amount"
        placeholderTextColor={colors.mocha}
        value={amount}
        onChangeText={setAmount}
      />

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={styles.input}
        placeholder="What did you spend on?"
        placeholderTextColor={colors.mocha}
        value={description}
        onChangeText={setDescription}
      />

      <Text style={styles.label}>Category</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={category}
          onValueChange={(value) => setCategory(value)}
          style={styles.pickerText}
        >
          <Picker.Item label="Select Category" value="" />
          <Picker.Item label="Food" value="Food" />
          <Picker.Item label="Transport" value="Transport" />
          <Picker.Item label="Shopping" value="Shopping" />
          <Picker.Item label="Bills" value="Bills" />
          <Picker.Item label="Entertainment" value="Entertainment" />
          <Picker.Item label="Other" value="Other" />
        </Picker>
      </View>

      {/* Save Button */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Save Expense</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 22,
    backgroundColor: colors.bg, 
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    textAlign: "center",
    color: colors.espresso,
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.espresso,
    marginTop: 12,
  },
  input: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    marginTop: 6,
    borderWidth: 1,
    borderColor: colors.caramel,
    color: colors.espresso,
    fontSize: 16,
  },
  pickerContainer: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.caramel,
    marginTop: 6,
    marginBottom: 16,
    overflow: "hidden",
  },
  pickerText: {
  color: colors.espresso,
  fontSize: 16,
  fontWeight: "500",
},
  saveButton: {
    backgroundColor: colors.cinnamon,
    paddingVertical: 14,
    borderRadius: 18,
    marginTop: 15,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 5,
    elevation: 3,
  },
  saveButtonText: {
    textAlign: "center",
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
});
