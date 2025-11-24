import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { styles } from './styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Privacy: React.FC = () => {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();

    return (
        <View style={[
            styles.container,
            { paddingTop: insets.top }
        ]}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.backButton}>←</Text>
                </TouchableOpacity>
                <Text style={styles.title}>Política de Privacidad</Text>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <Text style={styles.introText}>
                    En MCU, valoramos y protegemos tu privacidad. Esta política explica
                    cómo recopilamos, usamos y protegemos tu información.
                </Text>

                <Text style={styles.sectionTitle}>1. Información que Recopilamos</Text>
                <Text style={styles.text}>
                    Recopilamos la siguiente información para proporcionar y mejorar nuestro servicio:
                </Text>
                <Text style={styles.listItem}>• <Text style={styles.bold}>Información de registro:</Text> Nombre, email y contraseña</Text>
                <Text style={styles.listItem}>• <Text style={styles.bold}>Datos del vehículo:</Text> Información de vehículos asociados y módulos Arduino</Text>
                <Text style={styles.listItem}>• <Text style={styles.bold}>Datos de uso:</Text> Comandos enviados, patrones de conexión y preferencias</Text>
                <Text style={styles.listItem}>• <Text style={styles.bold}>Datos técnicos:</Text> Dirección IP, tipo de dispositivo y sistema operativo</Text>

                <Text style={styles.sectionTitle}>2. Uso de la Información</Text>
                <Text style={styles.text}>
                    Utilizamos tu información para:
                </Text>
                <Text style={styles.listItem}>• Proporcionar y mantener el servicio</Text>
                <Text style={styles.listItem}>• Gestionar tu cuenta y vehículos</Text>
                <Text style={styles.listItem}>• Procesar comandos de control vehicular</Text>
                <Text style={styles.listItem}>• Enviar notificaciones importantes</Text>
                <Text style={styles.listItem}>• Mejorar la seguridad y funcionalidad</Text>

                <Text style={styles.sectionTitle}>3. Protección de Datos</Text>
                <Text style={styles.text}>
                    Implementamos medidas de seguridad técnicas y organizativas para proteger
                    tu información personal contra accesos no autorizados, alteración, divulgación
                    o destrucción.
                </Text>

                <Text style={styles.sectionTitle}>4. Compartir Información</Text>
                <Text style={styles.text}>
                    No vendemos ni alquilamos tu información personal a terceros. Podemos compartir
                    información en los siguientes casos:
                </Text>
                <Text style={styles.listItem}>• <Text style={styles.bold}>Proveedores de servicios:</Text> Con servicios como Firebase para autenticación y almacenamiento</Text>
                <Text style={styles.listItem}>• <Text style={styles.bold}>Cumplimiento legal:</Text> Cuando sea requerido por ley o proceso legal</Text>
                <Text style={styles.listItem}>• <Text style={styles.bold}>Seguridad:</Text> Para proteger nuestros derechos, propiedad o seguridad</Text>

                <Text style={styles.sectionTitle}>5. Datos de Sistemas Vehiculares</Text>
                <Text style={styles.text}>
                    Los datos relacionados con el control y monitoreo de tu vehículo se procesan
                    localmente cuando es posible y se almacenan de forma segura en nuestros servidores
                    solo para proporcionar las funcionalidades del servicio.
                </Text>

                <Text style={styles.sectionTitle}>6. Tus Derechos</Text>
                <Text style={styles.text}>
                    Tienes derecho a:
                </Text>
                <Text style={styles.listItem}>• Acceder a tu información personal</Text>
                <Text style={styles.listItem}>• Corregir información inexacta</Text>
                <Text style={styles.listItem}>• Solicitar la eliminación de tus datos</Text>
                <Text style={styles.listItem}>• Exportar tus datos en formato legible</Text>
                <Text style={styles.listItem}>• Oponerte al procesamiento de tus datos</Text>

                <Text style={styles.sectionTitle}>7. Retención de Datos</Text>
                <Text style={styles.text}>
                    Conservamos tu información personal durante el tiempo necesario para cumplir
                    con los fines descritos en esta política, a menos que la ley requiera o permita
                    un período de retención más largo.
                </Text>

                <Text style={styles.sectionTitle}>8. Cookies y Tecnologías Similares</Text>
                <Text style={styles.text}>
                    Utilizamos cookies y tecnologías similares para mantener sesiones de usuario,
                    recordar preferencias y analizar el uso del servicio.
                </Text>

                <Text style={styles.sectionTitle}>9. Cambios en esta Política</Text>
                <Text style={styles.text}>
                    Podemos actualizar nuestra Política de Privacidad periódicamente. Te notificaremos
                    sobre cualquier cambio publicando la nueva política en esta página y actualizando
                    la fecha de &#34;Última actualización&#34;.
                </Text>

                <Text style={styles.sectionTitle}>10. Contacto</Text>
                <Text style={styles.text}>
                    Si tienes preguntas sobre esta Política de Privacidad o sobre el tratamiento
                    de tus datos personales, contáctanos a través de:
                </Text>
                <Text style={styles.listItem}>• La sección de ayuda en la aplicación</Text>
                <Text style={styles.listItem}>• Email: andradejosemanuel159@gmail.com</Text>

                <Text style={styles.lastUpdated}>
                    Última actualización: {new Date().toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                })}
                </Text>
            </ScrollView>
        </View>
    );
};

export default Privacy;