import * as Location from 'expo-location';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

interface LocationCoords {
  latitude: number;
  longitude: number;
}

interface LocationTrackerProps {
  onSaveLocation: (location: LocationCoords) => void;
  onLocationUpdate: (location: LocationCoords) => void;
}

const LocationTracker: React.FC<LocationTrackerProps> = ({ 
  onSaveLocation, 
  onLocationUpdate 
}) => {
  const [currentLocation, setCurrentLocation] = useState<LocationCoords | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    requestLocationPermission();
  }, []);

  const requestLocationPermission = async (): Promise<void> => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('ไม่ได้รับอนุญาต', 'กรุณาอนุญาตให้เข้าถึงตำแหน่งใน Settings');
        return;
      }
    } catch (error) {
      console.error('Permission error:', error);
    }
  };

  const getCurrentLocation = async (): Promise<void> => {
    setLoading(true);
    try {
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      
      const coords: LocationCoords = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      };
      
      setCurrentLocation(coords);
      onLocationUpdate(coords); // ส่งข้อมูลไปยัง App component
    } catch (error) {
      console.error('Location error:', error);
      Alert.alert('ข้อผิดพลาด', 'ไม่สามารถหาตำแหน่งได้');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveLocation = (): void => {
    if (currentLocation) {
      onSaveLocation(currentLocation);
    } else {
      Alert.alert('แจ้งเตือน', 'กรุณาหาตำแหน่งปัจจุบันก่อน');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📍 ตำแหน่งปัจจุบัน</Text>
      
      {currentLocation ? (
        <View style={styles.locationInfo}>
          <Text style={styles.coordText}>
            ละติจูด: {currentLocation.latitude.toFixed(6)}
          </Text>
          <Text style={styles.coordText}>
            ลองจิจูด: {currentLocation.longitude.toFixed(6)}
          </Text>
        </View>
      ) : (
        <Text style={styles.noLocationText}>
          กรุณาแตะปุ่มเพื่อหาตำแหน่งปัจจุบัน
        </Text>
      )}

      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={styles.findButton} 
          onPress={getCurrentLocation}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>🔍 หาตำแหน่งปัจจุบัน</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
          style={[
            styles.saveButton, 
            !currentLocation && styles.disabledButton
          ]} 
          onPress={handleSaveLocation}
          disabled={!currentLocation}
        >
          <Text style={styles.buttonText}>💾 บันทึกตำแหน่ง</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 10,
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  locationInfo: {
    backgroundColor: '#f8f8f8',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  coordText: {
    fontSize: 16,
    marginBottom: 5,
    color: '#555',
  },
  noLocationText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#999',
    marginBottom: 20,
    fontStyle: 'italic',
  },
  buttonContainer: {
    flexDirection: 'column',
    gap: 10,
  },
  findButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default LocationTracker;