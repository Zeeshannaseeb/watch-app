import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Dashboard() {
  const [modalVisible, setModalVisible] = useState(false); // AI Modal
  const [modalThreeD, setModalThreeD] = useState(false); // 3D Modal
  const [modalVoice, setModalVoice] = useState(false); // Voice Modal
  const [prompt, setPrompt] = useState("");

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>导航栏</Text>
      </View>

      {/* Main Card */}
      <View style={styles.mainCard}>
        <View style={styles.avatarRow}>
          {/* 3D Avatar */}
          <TouchableOpacity
            style={[styles.avatar, { backgroundColor: "#ff6b6b" }]}
            onPress={() => setModalThreeD(true)}
          >
            <Text style={styles.avatarText}>3D</Text>
          </TouchableOpacity>

          {/* AI Avatar */}
          <TouchableOpacity
            style={[styles.avatar, styles.centerAvatar]}
            onPress={() => setModalVisible(true)}
          >
            <Text style={styles.avatarText}>AI</Text>
          </TouchableOpacity>

          {/* Voice Avatar */}
          <TouchableOpacity
            style={[styles.avatar, { backgroundColor: "#20c997" }]}
            onPress={() => setModalVoice(true)}
          >
            <Text style={styles.avatarText}>语音</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.aiTitle}>3D AI人物</Text>
        <Text style={styles.aiSub}>（语音控制）</Text>
      </View>

      {/* AI Modal */}
      <Modal animationType="fade" transparent={true} visible={modalVisible}>
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>输入你的AI提示</Text>
            <TextInput
              style={styles.input}
              placeholder="请输入你的问题..."
              multiline
              value={prompt}
              onChangeText={setPrompt}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.btnText}>取消</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.sendButton}
                onPress={() => {
                  console.log("AI Prompt:", prompt);
                  setModalVisible(false);
                }}
              >
                <Text style={styles.btnText}>发送</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* 3D Modal */}
      <Modal animationType="fade" transparent={true} visible={modalThreeD}>
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>3D 人物设置</Text>
            <Text style={{ marginBottom: 10 }}>
              这里可以放3D模型相关的设置或预览。
            </Text>
            <TouchableOpacity
              style={styles.sendButton}
              onPress={() => setModalThreeD(false)}
            >
              <Text style={styles.btnText}>关闭</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Voice Modal */}
      <Modal animationType="slide" transparent={true} visible={modalVoice}>
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>语音控制</Text>
            <Text style={{ marginBottom: 10 }}>
              在这里用户可以录音或使用语音控制AI。
            </Text>
            <TouchableOpacity
              style={styles.sendButton}
              onPress={() => setModalVoice(false)}
            >
              <Text style={styles.btnText}>关闭</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    marginBottom: 10,
  },
  headerText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  mainCard: {
    flex: 1,
    backgroundColor: "#dfe4ea",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  avatarRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 10,
  },
  centerAvatar: {
    backgroundColor: "#3b82f6",
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: "#6ea8ff",
  },
  avatarText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  aiTitle: {
    fontSize: 16,
    color: "#2563eb",
    fontWeight: "600",
  },
  aiSub: {
    fontSize: 12,
    color: "#2563eb",
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "85%",
    backgroundColor: "white",
    borderRadius: 15,
    padding: 20,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    minHeight: 80,
    textAlignVertical: "top",
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },
  cancelButton: {
    backgroundColor: "#6c757d",
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginRight: 5,
    alignItems: "center",
  },
  sendButton: {
    backgroundColor: "#3b82f6",
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginLeft: 5,
    alignItems: "center",
  },
  btnText: {
    color: "white",
    fontWeight: "600",
  },
});
