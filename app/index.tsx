import axios from "@/api/client";
import CustomModal from "@/components/CustomModal";
import Dropdown from "@/components/Dropdown";
import RadioGroup from "@/components/RadioGroup";
import { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

const questionNumberOptions = ["25", "50", "100"];

export default function HomeScreen() {
  const [sessionId, setSessionId] = useState("");
  const [selectedQuestionNumber, setSelectedQuestionNumber] = useState("");
  const [showCorrectAnswerSelectionModal, setShowCorrectAnswerSelectionModal] =
    useState(false);
  const [selectedCorrectAnswers, setSelectedCorrectAnswers] = useState<
    string[]
  >([]);

  const [enableCreateSessionButton, setEnableCreateSessionButton] =
    useState(false);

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

  const createSession = async () => {
    console.log(axios.defaults.baseURL);
    try {
      const response = await axios.post("/sessions", {
        // request body data
        total_sheets: 10,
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
          </CustomModal>
        </>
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
