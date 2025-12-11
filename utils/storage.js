import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveExpenses = async (expenses) => {
  try {
    const jsonValue = JSON.stringify(expenses);
    await AsyncStorage.setItem('expenses', jsonValue);
  } catch (e) {
    console.log("Error saving expenses:", e);
  }
};

export const loadExpenses = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem('expenses');
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.log("Error loading expenses:", e);
    return [];
  }
};

