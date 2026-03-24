import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';

export default function Sobre() {
  const router = useRouter(); 

  const nome = "Bruno Biletsky";
  const curso = "Engenharia de Software - 2026";

  return (
    <View style={styles.container}>
      
      <Text style={styles.nome}>{nome}</Text>
      <Text style={styles.curso}>{curso}</Text>

      <View style={styles.cardsContainer}>

        <View style={styles.card}>
          <Image 
            source={require('../assets/python-logo.png')} 
            style={styles.imagem}
          />
          <Text style={styles.cardTexto}>Python</Text>
        </View>

        <View style={styles.card}>
          <Image 
            source={require('../assets/sql-icon.png')} 
            style={styles.imagem}
          />
          <Text style={styles.cardTexto}>SQL</Text>
        </View>

        <View style={styles.card}>
          <Image 
            source={require('../assets/pbi-icon.png')} 
            style={styles.imagem}
          />
          <Text style={styles.cardTexto}>PowerBI</Text>
        </View>

      </View>

      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.voltar}>Voltar</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: '#fff',
    paddingHorizontal: 20
  },

  nome: {
    fontSize: 28,
    fontWeight: 'bold'
  },

  curso: {
    fontSize: 16,
    color: '#ff0000',
    marginBottom: 20
  },

  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
    width: '100%'
  },

  card: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    padding: 15,
    marginHorizontal: 4,
    borderRadius: 8,
    alignItems: 'center'
  },

  imagem: {
    width: 50,
    height: 50,
    marginBottom: 5
  },

  cardTexto: {
    fontSize: 14,
    fontWeight: '600'
  },

  voltar: {
    fontSize: 16,
    color: '#192c4f',
    fontWeight: '600'
  }
});