import React from 'react';
import {
    Alert,
    FlatList,
    ListRenderItem,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

// Define types
interface LocationEntry {
    id: number;
    latitude: number;
    longitude: number;
    timestamp: string;
}

interface LocationHistoryProps {
    history: LocationEntry[];
    onClearHistory: () => void;
    onSelectLocation: (location: LocationEntry) => void;
    onDeleteEntry: (id: number) => void;
}

const LocationHistory: React.FC<LocationHistoryProps> = ({ 
    history, 
    onClearHistory, 
    onSelectLocation, 
    onDeleteEntry 
}) => {
    const handleClearHistory = (): void => {
        Alert.alert(
            'ยืนยันการลบ',
            'คุณต้องการลบประวัติทั้งหมดใช่หรือไม่?',
            [
                { text: 'ยกเลิก', style: 'cancel' },
                { text: 'ลบ', style: 'destructive', onPress: onClearHistory }
            ]
        );
    };

    const handleDeleteEntry = (id: number, timestamp: string): void => {
        Alert.alert(
            'ยืนยันการลบ',
            `คุณต้องการลบรายการ "${timestamp}" ใช่หรือไม่?`,
            [
                { text: 'ยกเลิก', style: 'cancel' },
                { text: 'ลบ', style: 'destructive', onPress: () => onDeleteEntry(id) }
            ]
        );
    };

    const renderHistoryItem: ListRenderItem<LocationEntry> = ({ item }) => (
        <View style={styles.historyItem}>
            <View style={styles.itemHeader}>
                <Text style={styles.timestampText}>{item.timestamp}</Text>
                <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleDeleteEntry(item.id, item.timestamp)}
                >
                    <Text style={styles.deleteButtonText}>🗑️</Text>
                </TouchableOpacity>
            </View>
            
            <Text style={styles.coordText}>
                📍 {item.latitude.toFixed(6)}, {item.longitude.toFixed(6)}
            </Text>
            
            <View style={styles.actionButtons}>
                <TouchableOpacity
                    style={styles.viewButton}
                    onPress={() => onSelectLocation(item)}
                >
                    <Text style={styles.viewButtonText}>🗺️ ดูบนแผนที่</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                    style={styles.copyButton}
                    onPress={() => {
                        // Copy coordinates to clipboard (ถ้าต้องการ)
                        Alert.alert(
                            'พิกัด',
                            `${item.latitude.toFixed(6)}, ${item.longitude.toFixed(6)}`,
                            [{ text: 'ตกลง' }]
                        );
                    }}
                >
                    <Text style={styles.copyButtonText}>📋 คัดลอก</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>📝 ประวัติการบันทึก ({history.length})</Text>
                {history.length > 0 && (
                    <TouchableOpacity
                        style={styles.clearButton}
                        onPress={handleClearHistory}
                    >
                        <Text style={styles.clearButtonText}>🗑️ ลบทั้งหมด</Text>
                    </TouchableOpacity>
                )}
            </View>

            {history.length > 0 ? (
                <FlatList<LocationEntry>
                    data={history}
                    keyExtractor={(item: LocationEntry) => item.id.toString()}
                    renderItem={renderHistoryItem}
                    style={styles.list}
                    showsVerticalScrollIndicator={false}
                />
            ) : (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>ยังไม่มีประวัติการบันทึก</Text>
                    <Text style={styles.emptySubText}>
                        กรุณาหาตำแหน่งและบันทึกเพื่อดูประวัติ
                    </Text>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        margin: 15,
        borderRadius: 10,
        elevation: 3,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    clearButton: {
        backgroundColor: '#ff4444',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
    },
    clearButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: 'bold',
    },
    list: {
        flex: 1,
    },
    historyItem: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    itemHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 5,
    },
    timestampText: {
        fontSize: 14,
        color: '#666',
        flex: 1,
    },
    deleteButton: {
        padding: 5,
    },
    deleteButtonText: {
        fontSize: 16,
    },
    coordText: {
        fontSize: 16,
        color: '#333',
        marginBottom: 10,
    },
    actionButtons: {
        flexDirection: 'row',
        gap: 10,
    },
    viewButton: {
        backgroundColor: '#2196F3',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 6,
        flex: 1,
    },
    viewButtonText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    copyButton: {
        backgroundColor: '#4CAF50',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 6,
        flex: 1,
    },
    copyButtonText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
    },
    emptyText: {
        fontSize: 18,
        color: '#999',
        marginBottom: 10,
    },
    emptySubText: {
        fontSize: 14,
        color: '#ccc',
        textAlign: 'center',
    },
});

export default LocationHistory;