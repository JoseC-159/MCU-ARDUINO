import React from 'react';
import {View, ScrollView, Text, Image, TouchableOpacity} from 'react-native';
import { styles } from './styles';
import { useNavigation } from 'expo-router';

const AboutScreen: React.FC = () => {
    const navigation = useNavigation();

    const handleHelpPress = () =>{
        navigation.navigate('Help' as never);
    }

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <View style={styles.header}>
                <Image
                    source={require('@/assets/icons/mcu-icon.png')}
                    style={styles.logo}
                />
                <Text style={styles.title}>MCU - Mobile Control Unit</Text>
                <Text style={styles.version}>Versión 0.5.0</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>¿Qué es MCU?</Text>
                <Text style={styles.sectionText}>
                    MCU es una aplicación móvil diseñada para el control y monitoreo de dispositivos
                    Arduino integrados en vehículos. Permite gestionar sistemas como iluminación,
                    climatización, entretenimiento y más, todo desde tu smartphone.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Características Principales</Text>
                <View style={styles.featureList}>
                    <Text style={styles.featureItem}>🎮 <Text style={styles.featureBold}>Control Remoto</Text> - Gestiona tu vehículo via Bluetooth/WiFi</Text>
                    <Text style={styles.featureItem}>📊 <Text style={styles.featureBold}>Monitoreo en Tiempo Real</Text> - Datos actualizados al instante</Text>
                    <Text style={styles.featureItem}>🔧 <Text style={styles.featureBold}>Gestión de Mantenimiento</Text> - Seguimiento inteligente del vehículo</Text>
                    <Text style={styles.featureItem}>🎯 <Text style={styles.featureBold}>Interfaz Intuitiva</Text> - Diseño moderno y fácil de usar</Text>
                    <Text style={styles.featureItem}>🔗 <Text style={styles.featureBold}>Múltiples Dispositivos</Text> - Soporte para varios Arduinos</Text>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>📈 StatusMenu - Monitoreo Inteligente</Text>
                <Text style={styles.sectionText}>
                    El <Text style={styles.highlight}>StatusMenu</Text> es tu centro de control para el mantenimiento preventivo del vehículo.
                    Esta función te ayuda a mantener tu auto en óptimas condiciones mediante:
                </Text>

                <View style={styles.statusFeatures}>
                    <Text style={styles.statusFeatureItem}>
                        <Text style={styles.featureBold}>• Seguimiento de Kilometraje:</Text> Señala automáticamente la distancia recorrida
                    </Text>
                    <Text style={styles.statusFeatureItem}>
                        <Text style={styles.featureBold}>• Alertas de Mantenimiento:</Text> Notificaciones proactivas para cambios de aceite, filtros, bujías, etc.
                    </Text>
                    <Text style={styles.statusFeatureItem}>
                        <Text style={styles.featureBold}>• Barras de Progreso Visuales:</Text> Representación gráfica del desgaste de componentes
                    </Text>
                    <Text style={styles.statusFeatureItem}>
                        <Text style={styles.featureBold}>• Recomendaciones del Fabricante:</Text> Intervalos basados en especificaciones oficiales
                    </Text>
                    <Text style={styles.statusFeatureItem}>
                        <Text style={styles.featureBold}>• Estimación de Tiempo:</Text> Calcula días restantes basado en tu uso promedio
                    </Text>
                </View>

                <Text style={styles.sectionSubtitle}>¿Cómo funciona?</Text>
                <Text style={styles.sectionText}>
                    El sistema recibe datos del sensor de kilometraje integrado en tu Arduino y
                    actualiza automáticamente los contadores. Las barras de progreso cambian de color
                    (verde → amarillo → rojo) según se aproximen los mantenimientos programados.
                </Text>

                <View style={styles.maintenanceExamples}>
                    <Text style={styles.exampleTitle}>Mantenimientos que monitoreamos:</Text>
                    <Text style={styles.exampleItem}>🛢️ Cambio de aceite</Text>
                    <Text style={styles.exampleItem}>🌬️ Filtro de aire</Text>
                    <Text style={styles.exampleItem}>⚡ Bujías</Text>
                    <Text style={styles.exampleItem}>⛽ Filtro de combustible</Text>
                    <Text style={styles.exampleItem}>🛑 Líquido de frenos</Text>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>🔌 Funciones de Control</Text>
                <Text style={styles.sectionText}>
                    En el <Text style={styles.highlight}>MainMenu</Text> puedes controlar en tiempo real:
                </Text>
                <View style={styles.controlFeatures}>
                    <Text style={styles.controlItem}>📻 Sistema de audio y radio</Text>
                    <Text style={styles.controlItem}>💡 Sistema de iluminación</Text>
                    <Text style={styles.controlItem}>❄️ Aire acondicionado y climatización</Text>
                    <Text style={styles.controlItem}>🔒 Sistema de seguros y ventanas</Text>
                    <Text style={styles.controlItem}>🚗 Funciones del motor y tracción</Text>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>🛠️ Tecnologías Utilizadas</Text>
                <View style={styles.techGrid}>
                    <View style={styles.techItem}>
                        <Text style={styles.techIcon}>⚛️</Text>
                        <Text style={styles.techName}>React Native</Text>
                        <Text style={styles.techDesc}>App móvil multiplataforma</Text>
                    </View>
                    <View style={styles.techItem}>
                        <Text style={styles.techIcon}>🔷</Text>
                        <Text style={styles.techName}>TypeScript</Text>
                        <Text style={styles.techDesc}>Tipado seguro y escalable</Text>
                    </View>
                    <View style={styles.techItem}>
                        <Text style={styles.techIcon}>🚀</Text>
                        <Text style={styles.techName}>Expo</Text>
                        <Text style={styles.techDesc}>Desarrollo ágil y rápido</Text>
                    </View>
                    <View style={styles.techItem}>
                        <Text style={styles.techIcon}>🔌</Text>
                        <Text style={styles.techName}>Arduino</Text>
                        <Text style={styles.techDesc}>Control hardware del vehículo</Text>
                    </View>
                    <View style={styles.techItem}>
                        <Text style={styles.techIcon}>📡</Text>
                        <Text style={styles.techName}>Bluetooth/WiFi</Text>
                        <Text style={styles.techDesc}>Comunicación inalámbrica</Text>
                    </View>
                    <View style={styles.techItem}>
                        <Text style={styles.techIcon}>☁️</Text>
                        <Text style={styles.techName}>Firebase</Text>
                        <Text style={styles.techDesc}>Base de datos y autenticación</Text>
                    </View>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>📞 Soporte y Contacto</Text>
                <Text style={styles.sectionText}>
                    ¿Necesitas ayuda con la configuración? ¿Tienes sugerencias para mejorar la app?
                </Text>
                <TouchableOpacity style={styles.contactButton} onPress={handleHelpPress}>
                    <Text style={styles.contactButtonText}>Presiona aquí</Text>
                </TouchableOpacity>
                </View>

            <View style={styles.footer}>
                <Text style={styles.footerText}>
                    © 2025 MCU App. Todos los derechos reservados.
                </Text>
            </View>
        </ScrollView>
    );
};

export default AboutScreen;