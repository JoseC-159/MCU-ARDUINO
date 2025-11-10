import React from 'react';
import { View, ScrollView, Text, TouchableOpacity, Linking, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';

const Help: React.FC = () => {
    const handleEmailPress = () => {
        const email = 'andradejosemanuel159@gmail.com';
        const subject = 'Soporte MCU App';
        const body = 'Hola, necesito ayuda con:';

        const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        Linking.openURL(mailto).catch(() => {
            Alert.alert('Error', 'No se pudo abrir la aplicación de correo');
        });
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <ScrollView contentContainerStyle={styles.content}>
                    <View style={styles.header}>
                        <Text style={styles.title}>Centro de Ayuda</Text>
                        <Text style={styles.subtitle}>
                            Encuentra respuestas a tus preguntas más frecuentes
                        </Text>
                    </View>

                    {/* Sección de Preguntas Frecuentes */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>❓ Preguntas Frecuentes</Text>

                        <View style={styles.faqItem}>
                            <Text style={styles.faqQuestion}>¿Cómo conecto mi Arduino?</Text>
                            <Text style={styles.faqAnswer}>
                                1. Asegúrate de que tu Arduino esté encendido{'\n'}
                                2. Ve a la pantalla principal y toca &#34;Conectar&#34;{'\n'}
                                3. Selecciona tu dispositivo de la lista{'\n'}
                                4. Si no aparece, revisa la configuración avanzada
                            </Text>
                        </View>

                        <View style={styles.faqItem}>
                            <Text style={styles.faqQuestion}>¿La app es compatible con mi vehículo?</Text>
                            <Text style={styles.faqAnswer}>
                                La app funciona con cualquier vehículo que tenga instalado nuestro módulo Arduino compatible. Consulta la lista de modelos soportados con nosotros.
                            </Text>
                        </View>

                        <View style={styles.faqItem}>
                            <Text style={styles.faqQuestion}>¿Cómo restablezco los contadores de mantenimiento?</Text>
                            <Text style={styles.faqAnswer}>
                                Ve a la pantalla de Estado, selecciona el componente y usa la opción &#34;Reiniciar mantenimiento&#34; después de realizar el servicio.
                            </Text>
                        </View>
                    </View>

                    {/* Sección de Conexión Bluetooth */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>🔗 Solución de Problemas de Conexión</Text>

                        <View style={styles.troubleshootingItem}>
                            <Text style={styles.troubleshootingTitle}>El dispositivo no aparece en la lista</Text>
                            <Text style={styles.troubleshootingText}>
                                • Verifica que el Arduino esté encendido{'\n'}
                                • Asegúrate de que el Bluetooth esté activado{'\n'}
                                • Reinicia la aplicación{'\n'}
                                • Revisa los permisos de ubicación
                            </Text>
                        </View>

                        <View style={styles.troubleshootingItem}>
                            <Text style={styles.troubleshootingTitle}>Error al conectar</Text>
                            <Text style={styles.troubleshootingText}>
                                • Verifica la configuración avanzada de UUIDs{'\n'}
                                • Reinicia el módulo Arduino{'\n'}
                                • Actualiza el firmware si es necesario
                            </Text>
                        </View>
                    </View>

                    {/* Sección de Contacto */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>📞 Contacto de Soporte</Text>
                        <Text style={styles.contactText}>
                            ¿No encuentras solución a tu problema? Nuestro equipo de soporte está aquí para ayudarte.
                        </Text>

                        <TouchableOpacity style={styles.contactButton} onPress={handleEmailPress}>
                            <Text style={styles.contactButtonText}>📧 Contactar por Email</Text>
                        </TouchableOpacity>

                        <View style={styles.contactInfo}>
                            <Text style={styles.contactInfoTitle}>Información de Contacto</Text>
                            <Text style={styles.contactInfoText}>Email: andradejosemanuel159@gmail.com</Text>
                        </View>
                    </View>
                </ScrollView>
            </View>
        </SafeAreaView>
    );
};

export default Help;