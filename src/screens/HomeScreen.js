import { useState } from 'react';
import {
  Alert,
  Dimensions,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

// Datos del equipo
const teamInfo = {
  nombre: 'Selección Ecuatoriana de Fútbol',
  apodo: 'La Tri',
  fundacion: '1925',
  confederacion: 'CONMEBOL',
  entrenador: 'Sebastián Beccacece',
  estadio: 'Estadio Rodrigo Paz Delgado',
  ciudad: 'Quito, Ecuador',
  mundiales: ['Corea/Japón 2002', 'Alemania 2006', 'Brasil 2014', 'Qatar 2022'],
};

// Fotos desde Wikipedia Commons (dominio público / licencia libre)
const jugadoresDest = [
  {
    nombre: 'Enner Valencia',
    posicion: 'Delantero',
    dorsal: '13',
    capitan: true,
    club: 'CF Pachuca',
    foto: 'https://i.ibb.co/9mt6989R/enner-valencia-image.webp',
    info: 'Máximo goleador histórico de Ecuador con 49 goles. Capitán de La Tri.',
  },
  {
    nombre: 'Moisés Caicedo',
    posicion: 'Mediocampista',
    dorsal: '10',
    capitan: false,
    club: 'Chelsea FC',
    foto: 'https://i.ibb.co/d03gXqZy/FUi-Cc-Bd-WQAEZi-HW-scaled.jpg',
    info: 'Mediocampista destacado por su recuperación de balón, resistencia y visión de juego. Apodado "Niño Moi".',
  },
  {
    nombre: 'Piero Hincapié',
    posicion: 'Defensa Central',
    dorsal: '3',
    capitan: false,
    club: 'Arsenal FC',
    foto: 'https://i.ibb.co/TxDRkWd2/6652cdcef2437.jpg',
    info: 'Campeón de la Bundesliga con Bayer Leverkusen. Defensa central joven, fuerte en los duelos y con buena salida desde el fondo.',
  },
  {
    nombre: 'Willian Pacho',
    posicion: 'Defensa Central',
    dorsal: '6',
    capitan: false,
    club: 'PSG',
    foto: 'https://i.ibb.co/35w0ZLB7/68af398e4583e.jpg',
    info: 'Defensa sólido y seguro, reconocido por su capacidad de anticipación y liderazgo defensivo.',
  },
  {
    nombre: 'Alexander Domínguez',
    posicion: 'Portero',
    dorsal: '1',
    capitan: false,
    club: 'LDU Quito',
    foto: 'https://i.ibb.co/7xS9PqYX/r1067254-1296x729-16-9.jpg',
    info: 'Portero histórico de La Tri con más de 80 partidos internacionales.',
  },
];

function PlayerCard({ jugador }) {
  const [imgError, setImgError] = useState(false);

  return (
    <TouchableOpacity
      style={styles.playerCard}
      activeOpacity={0.85}
      onPress={() =>
        Alert.alert(
          `${jugador.nombre} #${jugador.dorsal}`,
          `📍 ${jugador.posicion}\n🏟️ ${jugador.club}\n\n${jugador.info}`
        )
      }
    >
      {/* Foto del jugador */}
      <View style={styles.playerPhotoContainer}>
        {!imgError ? (
          <Image
            source={{ uri: jugador.foto }}
            style={styles.playerPhoto}
            onError={() => setImgError(true)}
            resizeMode="cover"
          />
        ) : (
          // Fallback si la imagen no carga
          <View style={styles.playerPhotoFallback}>
            <Text style={styles.playerPhotoFallbackText}>
              {jugador.nombre.charAt(0)}
            </Text>
          </View>
        )}
        {jugador.capitan && (
          <View style={styles.captainOverlay}>
            <Text style={styles.captainC}>C</Text>
          </View>
        )}
      </View>

      {/* Info del jugador */}
      <View style={styles.playerInfo}>
        <Text style={styles.playerName}>{jugador.nombre}</Text>
        <Text style={styles.playerPos}>{jugador.posicion}</Text>
        <Text style={styles.playerClub}>🏟️ {jugador.club}</Text>
      </View>

      {/* Dorsal */}
      <View style={styles.playerDorsal}>
        <Text style={styles.playerDorsalText}>#{jugador.dorsal}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function HomeScreen() {
  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" backgroundColor="#003580" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.headerFlag}>🇪🇨</Text>
          <View>
            <Text style={styles.headerTitle}>LA TRI</Text>
            <Text style={styles.headerSubtitle}>Selección Ecuatoriana</Text>
          </View>
          <Text style={styles.headerBall}>⚽</Text>
        </View>
        <View style={styles.headerStripe} />
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Tarjeta principal del equipo */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🏟️ Información del Equipo</Text>
          {[
            ['Apodo', teamInfo.apodo],
            ['Fundación', teamInfo.fundacion],
            ['Confederación', teamInfo.confederacion],
            ['Entrenador', teamInfo.entrenador],
            ['Estadio', teamInfo.estadio],
            ['Ciudad base', teamInfo.ciudad],
          ].map(([label, value]) => (
            <View key={label} style={styles.infoRow}>
              <Text style={styles.infoLabel}>{label}</Text>
              <Text style={styles.infoValue}>{value}</Text>
            </View>
          ))}
        </View>

        {/* Mundiales */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🏆 Participaciones en Mundiales</Text>
          {teamInfo.mundiales.map((mundial, i) => (
            <View key={mundial} style={styles.mundialRow}>
              <View style={styles.mundialBadge}>
                <Text style={styles.mundialNum}>{i + 1}</Text>
              </View>
              <Text style={styles.mundialText}>{mundial}</Text>
              <Text style={styles.mundialStar}>⭐</Text>
            </View>
          ))}
        </View>

        {/* Jugadores destacados */}
        <Text style={styles.sectionTitle}>👕 Jugadores Destacados</Text>
        <Text style={styles.sectionHint}>Toca una tarjeta para ver más info</Text>
        {jugadoresDest.map((j) => (
          <PlayerCard key={j.nombre} jugador={j} />
        ))}

        {/* Colores del equipo */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🎨 Colores Oficiales</Text>
          <View style={styles.colorsRow}>
            {[
              { color: '#FFD100', nombre: 'Amarillo' },
              { color: '#003580', nombre: 'Azul' },
              { color: '#E30613', nombre: 'Rojo' },
            ].map((c) => (
              <View key={c.nombre} style={styles.colorItem}>
                <View style={[styles.colorCircle, { backgroundColor: c.color }]} />
                <Text style={styles.colorName}>{c.nombre}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Botón grito */}
        <TouchableOpacity
          style={styles.gritoBtn}
          activeOpacity={0.8}
          onPress={() => Alert.alert('🇪🇨 ¡VAMOS ECUADOR!', '¡Arriba La Tri! 🌟⚽')}
        >
          <Text style={styles.gritoBtnText}>¡Vamos Ecuador! 🇪🇨</Text>
        </TouchableOpacity>

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },

  // Header
  header: {
    backgroundColor: '#003580',
    paddingTop: 48,
    paddingBottom: 0,
    paddingHorizontal: 20,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 16,
  },
  headerFlag: { fontSize: 32 },
  headerBall: { fontSize: 28 },
  headerTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFD100',
    letterSpacing: 6,
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 11,
    color: '#ffffffcc',
    textAlign: 'center',
    letterSpacing: 1,
  },
  headerStripe: {
    height: 6,
    backgroundColor: '#FFD100',
    marginHorizontal: -20,
  },

  scroll: { flex: 1 },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#003580',
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  sectionHint: {
    fontSize: 12,
    color: '#999',
    marginHorizontal: 16,
    marginBottom: 10,
  },

  // Tarjeta genérica
  card: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#003580',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#003580',
    marginBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: '#FFD100',
    paddingBottom: 8,
  },

  // Filas de info
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: { fontSize: 13, color: '#666', fontWeight: '600' },
  infoValue: {
    fontSize: 13,
    color: '#003580',
    fontWeight: '700',
    maxWidth: '60%',
    textAlign: 'right',
  },

  // Mundiales
  mundialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  mundialBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#003580',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  mundialNum: { color: '#FFD100', fontWeight: '900', fontSize: 13 },
  mundialText: { flex: 1, fontSize: 14, color: '#333', fontWeight: '600' },
  mundialStar: { fontSize: 16 },

  // ── Tarjetas de Jugadores ──
  playerCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginBottom: 10,
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
    borderLeftWidth: 4,
    borderLeftColor: '#003580',
  },

  // Foto
  playerPhotoContainer: {
    width: 68,
    height: 68,
    borderRadius: 34,
    overflow: 'hidden',
    borderWidth: 2.5,
    borderColor: '#FFD100',
    marginRight: 14,
    backgroundColor: '#e8eef5',
    position: 'relative',
  },
  playerPhoto: {
    width: '100%',
    height: '100%',
  },
  playerPhotoFallback: {
    width: '100%',
    height: '100%',
    backgroundColor: '#003580',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playerPhotoFallbackText: {
    color: '#FFD100',
    fontSize: 26,
    fontWeight: '900',
  },
  captainOverlay: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#E30613',
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#fff',
  },
  captainC: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '900',
  },

  // Info texto
  playerInfo: { flex: 1 },
  playerName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1a1a1a',
    marginBottom: 2,
  },
  playerPos: {
    fontSize: 12,
    color: '#E30613',
    fontWeight: '700',
    marginBottom: 2,
  },
  playerClub: {
    fontSize: 11,
    color: '#888',
  },

  // Dorsal
  playerDorsal: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#003580',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  playerDorsalText: {
    color: '#FFD100',
    fontWeight: '900',
    fontSize: 12,
  },

  // Colores
  colorsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 8,
  },
  colorItem: { alignItems: 'center', gap: 8 },
  colorCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  colorName: { fontSize: 12, fontWeight: '700', color: '#555' },

  // Botón grito
  gritoBtn: {
    backgroundColor: '#E30613',
    marginHorizontal: 16,
    marginTop: 24,
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    shadowColor: '#E30613',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  gritoBtnText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 2,
  },
});
