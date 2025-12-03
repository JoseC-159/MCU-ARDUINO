import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    //Estos son los mismos estilos que hay en 'Terms'.
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    backButton: {
        fontSize: 24,
        color: '#007AFF',
        marginRight: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },
    content: {
        flex: 1,
        padding: 20,
    },
    introText: {
        fontSize: 16,
        color: '#666',
        lineHeight: 22,
        marginBottom: 20,
        fontStyle: 'italic',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        marginTop: 20,
        marginBottom: 8,
    },
    text: {
        fontSize: 14,
        color: '#555',
        lineHeight: 20,
        marginBottom: 12,
    },
    listItem: {
        fontSize: 14,
        color: '#555',
        lineHeight: 20,
        marginBottom: 4,
        marginLeft: 8,
    },
    bold: {
        fontWeight: '600',
    },
    lastUpdated: {
        fontSize: 12,
        color: '#888',
        textAlign: 'center',
        marginTop: 30,
        fontStyle: 'italic',
    },
});

export default styles;