import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    backButton: {
        fontSize: 20,
        color: '#007AFF',
        marginRight: 15,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    content: {
        flex: 1,
        padding: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 20,
        marginBottom: 10,
    },
    text: {
        fontSize: 16,
        color: '#666',
        lineHeight: 22,
        marginBottom: 15,
    },
    lastUpdated: {
        fontSize: 14,
        color: '#999',
        textAlign: 'center',
        marginTop: 30,
        fontStyle: 'italic',
    },
    introText: {
        fontSize: 16,
        color: '#666',
        lineHeight: 22,
        marginBottom: 20,
        fontStyle: 'italic',
    },
    listItem: {
        fontSize: 14,
        color: '#555',
        lineHeight: 20,
        marginBottom: 4,
        marginLeft: 8,
    },
    contactTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginTop: 24,
        marginBottom: 8,
    },
});

export default styles;