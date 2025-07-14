import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface RadioGroupProps {
  options: string[];
  selected: string;
  onSelect: (value: string) => void;
}

export default function RadioGroup({
  options,
  onSelect,
  selected,
}: RadioGroupProps) {
  const handleSelect = (value: string) => {
    onSelect(value);
  };

  return (
    <View style={styles.container}>
      {options.map((option) => (
        <TouchableOpacity
          key={option}
          style={styles.radioItem}
          onPress={() => handleSelect(option)}
        >
          <View
            style={[styles.radio, selected === option && styles.radioSelected]}
          />
          <Text>{option}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
  radioItem: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 8,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#ccc",
    marginRight: 10,
  },
  radioSelected: {
    backgroundColor: "#007AFF",
    borderColor: "#007AFF",
  },
});
