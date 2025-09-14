import axios from "@/api/client";
import CustomModal from "@/components/CustomModal";
import Dropdown from "@/components/Dropdown";
import RadioGroup from "@/components/RadioGroup";
import { useEffect, useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
import DocumentPicker from "react-native-document-picker";

const questionNumberOptions = ["25", "50", "100"];

export default function HomeScreen() {
  const [sessionId, setSessionId] = useState("");
  const [totalOmrPapers, setTotalOmrPapers] = useState("");
  const [selectedQuestionNumber, setSelectedQuestionNumber] = useState("");
  const [showCorrectAnswerSelectionModal, setShowCorrectAnswerSelectionModal] =
    useState(false);
  const [selectedCorrectAnswers, setSelectedCorrectAnswers] = useState<
    string[]
  >([]);

  const [enableCreateSessionButton, setEnableCreateSessionButton] =
    useState(false);
  const [selectedFiles, setSelectedFiles] = useState<any>([]);

  useEffect(() => {
    if (
      selectedCorrectAnswers.filter((answer) => answer !== "").length ===
      parseInt(selectedQuestionNumber)
    ) {
      setEnableCreateSessionButton(true);
    }
  }, [selectedCorrectAnswers, selectedQuestionNumber]);

  useEffect(() => {
    if (selectedQuestionNumber)
      setSelectedCorrectAnswers(
        Array.from({ length: Number(selectedQuestionNumber) }).map((e) => "")
      );
  }, [selectedQuestionNumber]);

  const selectFiles = async () => {
    try {
      const results = await DocumentPicker.pick({
        type: [DocumentPicker.types.images],
        allowMultiSelection: true,
      });
      setSelectedFiles(results);
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        console.log("User cancelled");
      } else {
        Alert.alert("Error", "Failed to select files");
      }
    }
  };

  const uploadFiles = async (sessionId: string) => {
    if (selectedFiles.length === 0) {
      Alert.alert("Error", "Please select files first");
      return;
    }

    const formData: any = new FormData();
    selectedFiles.forEach((file: any, index: number) => {
      formData.append("files", {
        uri: file.uri,
        type: file.type,
        name: file.name,
      });
    });

    try {
      const response = await axios.post(`/upload/${sessionId}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      Alert.alert("Success", `${selectedFiles.length} files uploaded`);
      setSelectedFiles([]);
    } catch (error) {
      console.log("file uploading error", error);
      Alert.alert("Error", "Failed to upload files");
    }
  };

  const createSession = async () => {
    try {
      const response = await axios.post("/sessions", {
        total_sheets: parseInt(totalOmrPapers),
      });
      setSessionId(response.data.id);
    } catch (error) {
      console.error("Error creating session:", error);
    }
  };

  return (
    <View
      style={{
        padding: 100,
        gap: 20,
        borderRadius: 15,
        backgroundColor: "#f8f9fa",
        margin: 20,
      }}
    >
      <Text style={{ fontSize: 16, fontWeight: "600", color: "#333" }}>
        Total Sheets
      </Text>
      <TextInput
        style={{
          borderWidth: 1,
          borderColor: "#ddd",
          padding: 15,
          borderRadius: 12,
          backgroundColor: "white",
          fontSize: 16,
        }}
        placeholder="Select total sheets"
        keyboardType="numeric"
        value={totalOmrPapers}
        onChangeText={(val) => {
          setTotalOmrPapers(val);
        }}
      />
      <Text style={{ fontSize: 16, fontWeight: "600", color: "#333" }}>
        Number of Questions
      </Text>
      <Dropdown
        placeholder="Select question number"
        options={questionNumberOptions}
        onSelect={(val) => {
          setSelectedQuestionNumber(val);
        }}
      />

      {selectedQuestionNumber && (
        <>
          <TouchableOpacity
            style={{
              backgroundColor: "#007AFF",
              padding: 15,
              borderRadius: 12,
              alignItems: "center",
            }}
            onPress={() => setShowCorrectAnswerSelectionModal(true)}
          >
            <Text style={{ color: "white", fontSize: 16, fontWeight: "600" }}>
              {`Select Correct Answers (${
                selectedCorrectAnswers.filter((answer) => answer !== "").length
              } selected)`}
            </Text>
          </TouchableOpacity>
          <CustomModal
            visible={showCorrectAnswerSelectionModal}
            setVisible={() => setShowCorrectAnswerSelectionModal(false)}
          >
            <View
              style={{
                flexDirection: "column",
                gap: 20,
                overflowY: "scroll",
                maxHeight: 400,
                borderRadius: 10,
              }}
            >
              {selectedCorrectAnswers.map((_, index) => (
                <View
                  key={index}
                  style={{
                    flexDirection: "row",
                    gap: 20,
                    justifyContent: "space-between",
                  }}
                >
                  <Text>Question No {index + 1}</Text>
                  <RadioGroup
                    selected={selectedCorrectAnswers[index]}
                    options={["a", "b", "c", "d"]}
                    onSelect={(val) => {
                      // setTotalCorrectAnswerSelected((prev) => prev + 1);
                      setSelectedCorrectAnswers((prev) => {
                        const newCorrectAnswers = [...prev];
                        newCorrectAnswers[index] = val;
                        return newCorrectAnswers;
                      });
                    }}
                  />
                </View>
              ))}
            </View>
            <Dropdown
              placeholder="Select total omr papers"
              options={questionNumberOptions}
              onSelect={(val) => {
                setSelectedQuestionNumber(val);
              }}
            />
          </CustomModal>
        </>
      )}

      <TouchableOpacity
        style={{
          backgroundColor: "#FF9500",
          padding: 15,
          borderRadius: 12,
          alignItems: "center",
        }}
        onPress={selectFiles}
      >
        <Text style={{ color: "white", fontSize: 16, fontWeight: "600" }}>
          Select Files ({selectedFiles.length})
        </Text>
      </TouchableOpacity>

      {selectedFiles.length > 0 && (
        <TouchableOpacity
          style={{
            backgroundColor: "#007AFF",
            padding: 15,
            borderRadius: 12,
            alignItems: "center",
          }}
          onPress={uploadFiles}
        >
          <Text style={{ color: "white", fontSize: 16, fontWeight: "600" }}>
            Upload {selectedFiles.length} Files
          </Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={{
          backgroundColor: enableCreateSessionButton ? "#34C759" : "#ccc",
          padding: 15,
          borderRadius: 12,
          alignItems: "center",
        }}
        disabled={!enableCreateSessionButton}
        onPress={() => {
          createSession();
        }}
      >
        <Text style={{ color: "white", fontSize: 16, fontWeight: "600" }}>
          Create Session
        </Text>
      </TouchableOpacity>
    </View>
  );
}
