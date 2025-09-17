import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';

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

interface MapViewProps {
  currentLocation: LocationCoords | null;
  locationHistory: LocationEntry[];
  selectedLocation?: LocationCoords | null;
}

const MapViewComponent: React.FC<MapViewProps> = ({ 
  currentLocation, 
  locationHistory,
  selectedLocation
}) => {
  const mapRef = useRef<MapView>(null);

  // ย้ายแผนที่ไปยังตำแหน่งปัจจุบันเมื่อมีการอัปเดต
  useEffect(() => {
    if (currentLocation && mapRef.current) {
      const region: Region = {
        latitude: currentLocation.latitude,
        longitude: currentLocation.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      };
      
      mapRef.current.animateToRegion(region, 1000);
    }
  }, [currentLocation]);

  // ย้ายแผนที่ไปยังตำแหน่งที่เลือกจากประวัติ
  useEffect(() => {
    if (selectedLocation && mapRef.current) {
      const region: Region = {
        latitude: selectedLocation.latitude,
        longitude: selectedLocation.longitude,
        latitudeDelta: 0.005, // ซูมใกล้กว่าเดิม
        longitudeDelta: 0.005,
      };
      
      mapRef.current.animateToRegion(region, 1500);
    }
  }, [selectedLocation]);

  // กำหนด region เริ่มต้น (ประเทศไทย)
  const initialRegion: Region = {
    latitude: 13.7563, // กรุงเทพฯ
    longitude: 100.5018,
    latitudeDelta: 5.0,
    longitudeDelta: 5.0,
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        🗺️ แผนที่ {selectedLocation && "(กำลังแสดงตำแหน่งที่เลือก)"}
      </Text>
      
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={initialRegion}
        showsUserLocation={true}
        showsMyLocationButton={true}
        showsCompass={true}
        showsScale={true}
      >
        {/* Marker สำหรับตำแหน่งปัจจุบัน */}
        {currentLocation && (
          <Marker
            coordinate={currentLocation}
            title="ตำแหน่งปัจจุบัน"
            description="คุณอยู่ที่นี่"
            pinColor="red"
          />
        )}

        {/* Marker พิเศษสำหรับตำแหน่งที่เลือกจากประวัติ */}
        {selectedLocation && (
          <Marker
            coordinate={selectedLocation}
            title="ตำแหน่งที่เลือก"
            description="ตำแหน่งจากประวัติการบันทึก"
            pinColor="gold"
          />
        )}

        {/* Markers สำหรับประวัติการบันทึก */}
        {locationHistory.map((location) => (
          <Marker
            key={location.id}
            coordinate={{
              latitude: location.latitude,
              longitude: location.longitude,
            }}
            title={`บันทึกเมื่อ`}
            description={location.timestamp}
            pinColor="blue"
          />
        ))}
      </MapView>

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: 'red' }]} />
          <Text style={styles.legendText}>ตำแหน่งปัจจุบัน</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: 'blue' }]} />
          <Text style={styles.legendText}>ประวัติที่บันทึก</Text>
        </View>
        {selectedLocation && (
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: 'gold' }]} />
            <Text style={styles.legendText}>ตำแหน่งที่เลือก</Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    margin: 15,
    borderRadius: 10,
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    color: '#333',
  },
  map: {
    height: 250,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10,
    backgroundColor: '#f8f8f8',
    flexWrap: 'wrap',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 5,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 5,
  },
  legendText: {
    fontSize: 12,
    color: '#666',
  },
});

export default MapViewComponent;