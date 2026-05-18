import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CreateScreen() {
  return (
    <SafeAreaView style={styles.container}>
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>创建</Text>
      </View>

      {/* Main Content */}
      <View style={styles.card}>
        
        <Text style={styles.title}>Create</Text>
        <Text style={styles.subtitle}>
          Choose what you want to create
        </Text>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Create Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Create Plan</Text>
        </TouchableOpacity>

      </View>

    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f4f8",
    padding: 12,
  },

  header: {
    backgroundColor: "#3b82f6",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 12,
  },

  headerText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },

  card: {
    backgroundColor: "#dfe4ea",
    borderRadius: 14,
    padding: 20,
    alignItems: "center",
  },

  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 6,
    color: "#2563eb",
  },

  subtitle: {
    fontSize: 14,
    color: "#555",
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#3b82f6",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginBottom: 12,
    width: "100%",
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});