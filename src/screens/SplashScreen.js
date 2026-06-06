import { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const { width, height } = Dimensions.get('window');

export default function SplashScreen({ onFinish }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    // Animación de entrada del logo
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1900,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        tension: 80,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1800,
        useNativeDriver: true,
      }),
    ]).start();

    // Ir al Home después de 3 segundos
    const timer = setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 1500,
        useNativeDriver: true,
      }).start(() => onFinish());
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#003580" />

      {/* Fondo con franjas de la camiseta */}
      <View style={styles.stripeYellow} />
      <View style={styles.stripeBlue} />

      {/* Logo central */}
      <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }, { translateY: slideAnim }],
          },
        ]}
      >
        {/* Escudo SVG simulado con componentes */}
        <View style={styles.shield}>
          <View style={styles.shieldTop}>
            <View style={styles.shieldHalfLeft} />
            <View style={styles.shieldHalfRight} />
          </View>
          <View style={styles.shieldBottom} />

          {/* FEF texto dentro del escudo */}
          <View style={styles.shieldContent}>
            <Text style={styles.fefText}>FEF</Text>
            <Text style={styles.starRow}>★ ★ ★</Text>
          </View>
        </View>

        <Animated.Text
          style={[styles.title, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}
        >
          LA TRI
        </Animated.Text>
        <Text style={styles.subtitle}>Selección Ecuatoriana de Fútbol</Text>
        <Text style={styles.flag}>🇪🇨</Text>
      </Animated.View>

      {/* Pie de pantalla */}
      <Animated.Text style={[styles.footer, { opacity: fadeAnim }]}>
        ¡Vamos Ecuador!
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#003580', // Azul Ecuador
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  // Franjas decorativas
  stripeYellow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: height * 0.08,
    backgroundColor: '#FFD100', // Amarillo Ecuador
  },
  stripeBlue: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.08,
    backgroundColor: '#E30613', // Rojo Ecuador
  },

  // Logo / Escudo
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  shield: {
    width: 120,
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    position: 'relative',
  },
  shieldTop: {
    flexDirection: 'row',
    width: 120,
    height: 80,
    overflow: 'hidden',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  shieldHalfLeft: {
    flex: 1,
    backgroundColor: '#FFD100',
  },
  shieldHalfRight: {
    flex: 1,
    backgroundColor: '#003580',
    borderLeftWidth: 2,
    borderLeftColor: '#fff',
  },
  shieldBottom: {
    width: 120,
    height: 60,
    backgroundColor: '#E30613',
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
  },
  shieldContent: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  fefText: {
    fontSize: 28,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: 4,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  starRow: {
    fontSize: 10,
    color: '#FFD100',
    marginTop: 2,
    letterSpacing: 3,
  },

  // Textos
  title: {
    fontSize: 48,
    fontWeight: '900',
    color: '#FFD100',
    letterSpacing: 10,
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#ffffff',
    letterSpacing: 2,
    marginTop: 4,
    opacity: 0.85,
  },
  flag: {
    fontSize: 40,
    marginTop: 16,
  },
  footer: {
    position: 'absolute',
    bottom: height * 0.12,
    fontSize: 16,
    color: '#FFD100',
    fontWeight: '700',
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
});
