import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#dfe0e1',
    },
    container: {
        flex: 1,
    },
    content: {
        flexGrow: 1,
        padding: 16,
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
        padding: 20,
        backgroundColor: '#fff',
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#7f8c8d',
        textAlign: 'center',
    },
    section: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 16,
    },
    faqItem: {
        marginBottom: 20,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#a5a1a1',
    },
    faqQuestion: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 8,
    },
    faqAnswer: {
        fontSize: 14,
        color: '#7f8c8d',
        lineHeight: 20,
    },
    troubleshootingItem: {
        marginBottom: 16,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#a5a1a1',
    },
    troubleshootingTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 6,
    },
    troubleshootingText: {
        fontSize: 13,
        color: '#7f8c8d',
        lineHeight: 18,
    },
    contactText: {
        fontSize: 14,
        color: '#7f8c8d',
        marginBottom: 16,
        lineHeight: 20,
    },
    contactButton: {
        backgroundColor: '#2c3e50',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 16,
    },
    contactButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    contactInfo: {
        backgroundColor: '#dfe0e1',
        padding: 12,
        borderRadius: 8,
    },
    contactInfoTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 8,
    },
    contactInfoText: {
        fontSize: 13,
        color: '#7f8c8d',
        marginBottom: 4,
    },
    resourceButton: {
        backgroundColor: '#ecf0f1',
        padding: 14,
        borderRadius: 8,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    resourceButtonText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#2c3e50',
    },
});

export default styles;