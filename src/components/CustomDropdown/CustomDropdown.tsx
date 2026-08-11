import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  FlatList,
  SafeAreaView,
  TextInput,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { moderateScale, scale, verticalScale } from "../../utils/Scalling";
import COLORS from "../../theme/Colors";

export default function CustomDropdown({
  title = "Select Option",
  placeholder = "Choose an option",
  data = [],
  value,
  onSelect,
  searchable = true,
  disabled = false,
  displayKey = "name",
  valueKey = "id",
}: {
  title?: string;
  placeholder?: string;
  data?: any[];
  value?: any;
  onSelect: (value: any) => void;
  searchable?: boolean;
  disabled?: boolean;
  displayKey?: string;
  valueKey?: string;
}) {
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [searchText, setSearchText] = useState<string>("");

  const selectedLabel = data.find((item) => item[valueKey] === value)?.[displayKey];

  // Filter data based on search
  const filteredData = data.filter((item) =>
    String(item[displayKey] ?? '')
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );

  const handleSelect = (item) => {
    onSelect(item[valueKey]);
    setModalVisible(false);
    setSearchText("");
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.optionItem,
        value === item[valueKey] && styles.selectedOption,
      ]}
      onPress={() => handleSelect(item)}
    >
      {value === item[valueKey] && (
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
          value === item[valueKey] && styles.selectedOptionText,
        ]}
      >
        {item[displayKey]}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {title && <Text style={styles.title}>{title}</Text>}

      <TouchableOpacity
        style={[styles.dropdownButton, disabled && styles.disabledButton]}
        onPress={() => !disabled && setModalVisible(true)}
        disabled={disabled}
      >
        <Text
          style={[
            styles.dropdownText,
            !selectedLabel && styles.placeholderText,
            disabled && styles.disabledText,
          ]}
        >
          {selectedLabel || placeholder}
        </Text>
        <Icon
          name="chevron-down"
          size={moderateScale(24)}
          color={disabled ? COLORS.grey : COLORS.primary}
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
            <Text style={styles.modalTitle}>{title}</Text>
            <TouchableOpacity onPress={() => {
              setModalVisible(false);
              setSearchText("");
            }}>
              <Icon
                name="close"
                size={moderateScale(28)}
                color={COLORS.primary}
              />
            </TouchableOpacity>
          </View>

          {searchable && (
            <View style={styles.searchContainer}>
              <Icon
                name="magnify"
                size={moderateScale(20)}
                color={COLORS.grey}
                style={styles.searchIcon}
              />
              <TextInput
                style={styles.searchInput}
                placeholder={`Search ${title.toLowerCase()}...`}
                placeholderTextColor={COLORS.grey}
                value={searchText}
                onChangeText={setSearchText}
              />
              {searchText !== "" && (
                <TouchableOpacity onPress={() => setSearchText("")}>
                  <Icon
                    name="close-circle"
                    size={moderateScale(20)}
                    color={COLORS.grey}
                  />
                </TouchableOpacity>
              )}
            </View>
          )}

          <FlatList
            data={filteredData}
            renderItem={renderItem}
            keyExtractor={(item) => item[valueKey].toString()}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Icon
                  name="inbox"
                  size={moderateScale(50)}
                  color={COLORS.grey}
                />
                <Text style={styles.emptyText}>No options found</Text>
              </View>
            }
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
    fontWeight: "600",
    color: COLORS.black,
    marginBottom: verticalScale(8),
  },
  dropdownButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: COLORS.lightGrey,
    borderRadius: moderateScale(8),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(14),
    backgroundColor: COLORS.white,
  },
  disabledButton: {
    backgroundColor: COLORS.lightGrey,
    opacity: 0.6,
  },
  disabledText: {
    color: COLORS.grey,
  },
  dropdownText: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    color: COLORS.black,
    flex: 1,
  },
  placeholderText: {
    color: COLORS.grey,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(16),
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGrey,
  },
  modalTitle: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: COLORS.black,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: scale(16),
    marginVertical: verticalScale(12),
    paddingHorizontal: scale(12),
    borderWidth: 1,
    borderColor: COLORS.lightGrey,
    borderRadius: moderateScale(8),
    backgroundColor: COLORS.lightGrey,
  },
  searchIcon: {
    marginRight: scale(8),
  },
  searchInput: {
    flex: 1,
    fontSize: moderateScale(14),
    color: COLORS.black,
    paddingVertical: verticalScale(10),
  },
  listContainer: {
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(8),
  },
  optionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(14),
    paddingHorizontal: scale(12),
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGrey,
  },
  selectedOption: {
    backgroundColor: COLORS.primary + "15",
  },
  checkIcon: {
    marginRight: scale(12),
  },
  optionText: {
    fontSize: moderateScale(14),
    color: COLORS.black,
    fontWeight: "500",
  },
  selectedOptionText: {
    color: COLORS.primary,
    fontWeight: "600",
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: verticalScale(40),
  },
  emptyText: {
    fontSize: moderateScale(14),
    color: COLORS.grey,
    marginTop: verticalScale(8),
  },
});
