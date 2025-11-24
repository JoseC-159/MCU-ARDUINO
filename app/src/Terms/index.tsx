import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { styles } from './styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Terms: React.FC = () => {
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
                <Text style={styles.title}>Términos de Servicio</Text>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <Text style={styles.introText}>
                    Por favor, lee atentamente estos términos de servicio antes de utilizar MCU.
                </Text>

                <Text style={styles.sectionTitle}>1. Aceptación de los Términos</Text>
                <Text style={styles.text}>
                    Al acceder y utilizar MCU, aceptas cumplir con estos términos de servicio
                    y nuestra Política de Privacidad. Si no estás de acuerdo con alguna parte de estos
                    términos, no podrás utilizar nuestro servicio.
                </Text>

                <Text style={styles.sectionTitle}>2. Descripción del Servicio</Text>
                <Text style={styles.text}>
                    MCU es una aplicación móvil que permite el control y monitoreo de sistemas
                    vehiculares mediante dispositivos Arduino. El servicio incluye funcionalidades de
                    control remoto, monitoreo en tiempo real y mantenimiento predictivo.
                </Text>

                <Text style={styles.sectionTitle}>3. Registro de Cuenta</Text>
                <Text style={styles.text}>
                    Para utilizar ciertas funcionalidades, deberás registrarte proporcionando
                    información veraz y actualizada. Eres responsable de mantener la confidencialidad
                    de tus credenciales y de toda la actividad que ocurra bajo tu cuenta.
                </Text>

                <Text style={styles.sectionTitle}>4. Uso Aceptable</Text>
                <Text style={styles.text}>
                    Te comprometes a utilizar el servicio de manera responsable y legal.
                    Específicamente, aceptas que no utilizarás MCU para:
                </Text>
                <Text style={styles.listItem}>• Violar leyes o regulaciones locales</Text>
                <Text style={styles.listItem}>• Comprometer la seguridad de sistemas vehiculares</Text>
                <Text style={styles.listItem}>• Interferir con el funcionamiento del servicio</Text>
                <Text style={styles.listItem}>• Acceder a cuentas de otros usuarios</Text>

                <Text style={styles.sectionTitle}>5. Control Vehicular</Text>
                <Text style={styles.text}>
                    Reconoces que el control de sistemas vehiculares mediante la aplicación conlleva
                    riesgos inherentes. Te comprometes a:
                </Text>
                <Text style={styles.listItem}>• Utilizar los controles de manera segura y responsable</Text>
                <Text style={styles.listItem}>• No operar sistemas críticos durante la conducción</Text>
                <Text style={styles.listItem}>• Verificar el estado del vehículo antes de su uso</Text>
                <Text style={styles.listItem}>• Mantener los sistemas de seguridad activos</Text>

                <Text style={styles.sectionTitle}>6. Propiedad Intelectual</Text>
                <Text style={styles.text}>
                    Todo el contenido, características y funcionalidades de MCU son propiedad
                    exclusiva de nuestros desarrolladores y están protegidos por derechos de autor
                    y otras leyes de propiedad intelectual.
                </Text>

                <Text style={styles.sectionTitle}>7. Limitación de Responsabilidad</Text>
                <Text style={styles.text}>
                    MCU se proporciona &#34;tal cual&#34;, sin garantías de ningún tipo. No nos hacemos
                    responsables por daños directos, indirectos, incidentales o consecuentes derivados
                    del uso o la imposibilidad de usar el servicio para control vehicular.
                </Text>

                <Text style={styles.sectionTitle}>8. Modificaciones del Servicio</Text>
                <Text style={styles.text}>
                    Nos reservamos el derecho de modificar o discontinuar el servicio con o sin
                    previo aviso. No seremos responsables ante ti ni ante terceros por cualquier
                    modificación, suspensión o discontinuación del servicio.
                </Text>

                <Text style={styles.sectionTitle}>9. Terminación</Text>
                <Text style={styles.text}>
                    Podemos terminar o suspender tu acceso al servicio inmediatamente, sin previo
                    aviso, si incumples estos términos de servicio.
                </Text>

                <Text style={styles.sectionTitle}>10. Ley Aplicable</Text>
                <Text style={styles.text}>
                    Estos términos se regirán e interpretarán de acuerdo con las leyes del país
                    donde opera el servicio, sin tener en cuenta sus conflictos de disposiciones legales.
                </Text>

                <Text style={styles.contactTitle}>Contacto</Text>
                <Text style={styles.text}>
                    Si tienes alguna pregunta sobre estos Términos de Servicio, por favor contáctanos
                    a través de la sección de ayuda en la aplicación.
                </Text>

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

export default Terms;