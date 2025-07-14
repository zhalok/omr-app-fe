import React from "react";
import { Modal, StyleSheet, TouchableOpacity, View } from "react-native";

interface CustomModalProps {
  children: React.ReactNode;
  visible: boolean;
  setVisible: (val: boolean) => void;
}

export default function CustomModal({
  children,
  visible,
  setVisible,
}: CustomModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={() => {
        setVisible(false);
      }}
    >
      <TouchableOpacity 
        style={styles.overlay} 
        activeOpacity={1}
        onPress={() => setVisible(false)}
      >
        <TouchableOpacity activeOpacity={1}>
          <View style={styles.modalContent}>{children}</View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 15,
    minWidth: 300,
  },
});
