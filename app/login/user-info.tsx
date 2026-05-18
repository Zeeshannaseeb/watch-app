import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useState, useEffect } from "react";
import { router } from "expo-router";
import AsyncStorage from '@react-native-async-storage/async-storage';
export default function UserInfo() {
  const [name, setName] = useState("");


useEffect(() => {
  const checkName = async () => {
    const savedName = await AsyncStorage.getItem("userName");
    if (savedName) {
      // If name exists, skip this screen
      router.replace({
        pathname: "/profile",
        params: { name: savedName },
      });
    }
  };
  checkName();
}, []);
  const handleSubmit = async () => {
  if (!name) {
    alert("请输入姓名");
    return;
  }

  // Save name
  await AsyncStorage.setItem("userName", name);

  router.push({
    pathname: "/login/profile",
    params: { name: name },
  });
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>填写个人信息</Text>

      <TextInput
        placeholder="请输入姓名"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>提交</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 20, marginBottom: 20, textAlign: "center" },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#3b82f6",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "600" },
});