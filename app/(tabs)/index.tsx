import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import LocationHistory from "../components/LocationHistory";
import LocationTracker from "../components/LocationTracker";
import MapView from "../components/MapView";

interface LocationCoords {
  latitude: number;
  longitude: number;
}

interface LocationEntry {
  id: number;
  latitude: number;
  longitude: number;
  timestamp: string;
}

export default function Index() {
  const [locationHistory, setLocationHistory] = useState<LocationEntry[]>([]);
  const [currentLocation, setCurrentLocation] = useState<LocationCoords | null>(
    null
  );
  const [selectedLocation, setSelectedLocation] =
    useState<LocationCoords | null>(null);

  // โหลดประวัติจาก AsyncStorage เมื่อเริ่มต้น app
  useEffect(() => {
    loadLocationHistory();
  }, []);

  const loadLocationHistory = async (): Promise<void> => {
    try {
      const savedHistory = await AsyncStorage.getItem("locationHistory");
      if (savedHistory) {
        setLocationHistory(JSON.parse(savedHistory) as LocationEntry[]);
      }
    } catch (error) {
      console.error("Error loading history:", error);
    }
  };

  const saveLocationToHistory = async (
    location: LocationCoords
  ): Promise<void> => {
    try {
      const newEntry: LocationEntry = {
        id: Date.now(),
        latitude: location.latitude,
        longitude: location.longitude,
        timestamp: new Date().toLocaleString("th-TH"),
      };

      const updatedHistory = [newEntry, ...locationHistory];
      setLocationHistory(updatedHistory);

      await AsyncStorage.setItem(
        "locationHistory",
        JSON.stringify(updatedHistory)
      );
      Alert.alert("สำเร็จ", "บันทึกตำแหน่งเรียบร้อยแล้ว");
    } catch (error) {
      console.error("Error saving location:", error);
      Alert.alert("ข้อผิดพลาด", "ไม่สามารถบันทึกตำแหน่งได้");
    }
  };

  const clearHistory = async (): Promise<void> => {
    try {
      await AsyncStorage.removeItem("locationHistory");
      setLocationHistory([]);
      setSelectedLocation(null); // ล้าง selected location ด้วย
      Alert.alert("สำเร็จ", "ลบประวัติทั้งหมดแล้ว");
    } catch (error) {
      console.error("Error clearing history:", error);
    }
  };

  const handleLocationUpdate = (location: LocationCoords): void => {
    setCurrentLocation(location);
  };

  // ฟังก์ชันสำหรับเลือกดูตำแหน่งจากประวัติ
  const handleSelectLocation = (location: LocationEntry): void => {
    setSelectedLocation({
      latitude: location.latitude,
      longitude: location.longitude,
    });
  };

  // ฟังก์ชันสำหรับลบรายการเดียว
  const deleteLocationEntry = async (id: number): Promise<void> => {
    try {
      const updatedHistory = locationHistory.filter((item) => item.id !== id);
      setLocationHistory(updatedHistory);

      await AsyncStorage.setItem(
        "locationHistory",
        JSON.stringify(updatedHistory)
      );

      Alert.alert("สำเร็จ", "ลบรายการเรียบร้อยแล้ว");
    } catch (error) {
      console.error("Error deleting entry:", error);
      Alert.alert("ข้อผิดพลาด", "ไม่สามารถลบรายการได้");
    }
  };

  return (
    <View style={styles.container}>
      <LocationTracker
        onSaveLocation={saveLocationToHistory}
        onLocationUpdate={handleLocationUpdate}
      />

      <MapView
        currentLocation={currentLocation}
        locationHistory={locationHistory}
        selectedLocation={selectedLocation}
      />

      <LocationHistory
        history={locationHistory}
        onClearHistory={clearHistory}
        onSelectLocation={handleSelectLocation}
        onDeleteEntry={deleteLocationEntry}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: 50,
  },
});
