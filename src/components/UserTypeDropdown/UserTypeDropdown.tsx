import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  FlatList,
  SafeAreaView,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { moderateScale, scale, verticalScale } from "../../utils/Scalling";
import COLORS from "../../theme/Colors";

const USER_TYPES = [
  { id: 1, label: "Farmer (Khedut)" },
  { id: 2, label: "Retailer" },
  { id: 3, label: "Trader" },
  { id: 4, label: "Wholesaler" },
  { id: 5, label: "Distributor" },
  { id: 6, label: "Dealer" },
  { id: 7, label: "Service Provider (transport, cold storage, packaging)" },
];

export default function UserTypeDropdown({
  title = "User Type",
  value,
  onSelect,
  placeholder = "Select your type",
}) {
  const [modalVisible, setModalVisible] = useState<boolean>(false);

  const selectedLabel = USER_TYPES.find((item) => item.id === value)?.label;

  const handleSelect = (item) => {
    onSelect(item.id);
    setModalVisible(false);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.optionItem,
        value === item.id && styles.selectedOption,
      ]}
      onPress={() => handleSelect(item)}
    >
      {value === item.id && (
        <Icon
          name="check-circle"
          size={moderateScale(20)}
          color={COLORS.primary}
          style={styles.checkIcon}
        />
      )}
      <Text
        style={[
          styles.optionText,
          value === item.id && styles.selectedOptionText,
        ]}
      >
        {item.label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {title && <Text style={styles.title}>{title}</Text>}

      <TouchableOpacity
        style={styles.dropdownButton}
        onPress={() => setModalVisible(true)}
      >
        <Text
          style={[
            styles.dropdownText,
            !selectedLabel && styles.placeholderText,
          ]}
        >
          {selectedLabel || placeholder}
        </Text>
        <Icon
          name="chevron-down"
          size={moderateScale(24)}
          color={COLORS.primary}
        />
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select User Type</Text>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Icon
                name="close"
                size={moderateScale(28)}
                color={COLORS.primary}
              />
            </TouchableOpacity>
          </View>

          <FlatList
            data={USER_TYPES}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={true}
            contentContainerStyle={styles.listContent}
          />
        </SafeAreaView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: verticalScale(16),
  },

  title: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    color: "#444",
    marginBottom: verticalScale(6),
    marginLeft: scale(4),
  },

  dropdownButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    borderRadius: moderateScale(12),
    borderWidth: 1.5,
    borderColor: "#ddd",
    paddingHorizontal: scale(12),
    height: verticalScale(45),
    paddingVertical: verticalScale(10),
  },

  dropdownText: {
    fontSize: moderateScale(15),
    color: "#000",
    flex: 1,
    fontWeight: "500",
  },

  placeholderText: {
    color: "#999",
    fontWeight: "400",
  },

  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
  },

  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(16),
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  modalTitle: {
    fontSize: scale(18),
    fontWeight: "700",
    color: "#000",
  },

  listContent: {
    backgroundColor: "#fff",
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
  },

  optionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(14),
    borderRadius: moderateScale(10),
    marginVertical: verticalScale(4),
    backgroundColor: "#f5f5f5",
  },

  selectedOption: {
    backgroundColor: "#E8F5E9",
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },

  checkIcon: {
    marginRight: scale(12),
  },

  optionText: {
    fontSize: moderateScale(15),
    color: "#333",
    flex: 1,
  },

  selectedOptionText: {
    color: COLORS.primary,
    fontWeight: "600",
  },
});
