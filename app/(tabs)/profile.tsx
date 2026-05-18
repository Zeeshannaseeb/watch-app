import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";

export default function CreateScreen() {
  const router = useRouter();

  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(60);
  const [isTimerActive, setIsTimerActive] = useState(false);

  // Check login when screen opens
  useFocusEffect(
    useCallback(() => {
      const checkLogin = async () => {
        const isLoggedIn = await AsyncStorage.getItem("isLoggedIn");
        const name = await AsyncStorage.getItem("userName");

        if (isLoggedIn === "true") {
          if (name) {
            router.replace("/login/profile");
          } else {
            router.replace("/login/user-info");
          }
        }
      };

      checkLogin();
    }, [])
  );

  // Send OTP
  const handleSendOtp = () => {
    if (!phone) {
      alert("请输入手机号码");
      return;
    }

    const chinaPhoneRegex = /^1[3-9]\d{9}$/;

    if (!chinaPhoneRegex.test(phone)) {
      alert("请输入正确的中国手机号码");
      return;
    }

    setTimer(60);
    setIsTimerActive(true);

    alert("测试OTP: 9999");
  };

  // OTP timer countdown
  useEffect(() => {
    let interval:any;

    if (isTimerActive && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setIsTimerActive(false);
    }

    return () => clearInterval(interval);
  }, [isTimerActive, timer]);

  // Verify OTP
  const handleVerify = async () => {
    if (!otp) {
      alert("请输入验证码");
      return;
    }

    if (otp !== "9999") {
      alert("验证码不正确");
      return;
    }

    // Save login state
    await AsyncStorage.setItem("isLoggedIn", "true");

    alert("验证成功！");

    router.replace("/login/user-info");
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>手机注册</Text>
      </View>

      {/* Card */}
      <View style={styles.card}>
        <Text style={styles.title}>手机号验证</Text>

        {/* Phone input */}
        <TextInput
          placeholder="请输入手机号码"
          style={styles.phoneInput}
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />

        {/* OTP input */}
        <View style={styles.otpRow}>
          <TextInput
            placeholder="请输入验证码"
            style={styles.otpInput}
            keyboardType="numeric"
            value={otp}
            onChangeText={setOtp}
          />

          <TouchableOpacity
            style={[
              styles.otpButton,
              isTimerActive && styles.otpButtonDisabled,
            ]}
            onPress={handleSendOtp}
            disabled={isTimerActive}
          >
            <Text style={styles.otpButtonText}>
              {isTimerActive ? `${timer}s` : "发送验证码"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Verify button */}
        <TouchableOpacity style={styles.button} onPress={handleVerify}>
          <Text style={styles.buttonText}>验证</Text>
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
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
    textAlign: "center",
    color: "#2563eb",
  },
  phoneInput: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  otpRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  otpInput: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginRight: 8,
  },
  otpButton: {
    backgroundColor: "#3b82f6",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  otpButtonDisabled: {
    backgroundColor: "#999",
  },
  otpButtonText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  button: {
    backgroundColor: "#3b82f6",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});