import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Sobre() {
  const router = useRouter();

  const nome = "Bruno Biletsky";

  return (
    <View style={styles.container}>
      
      {/* Foto simulada */}
      <View style={styles.foto}>
        <Text style={styles.inicial}>BB</Text>
      </View>

      {/* Nome em destaque */}
      <Text style={styles.nome}>{nome}</Text>

      {/* Botão para navegar */}
      <TouchableOpacity 
        style={styles.botao}
        onPress={() => router.push('/perfil')}
      >
        <Text style={styles.textoBotao}>Ver meu perfil</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: '#fff' 
  },

  foto: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#192c4f',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16
  },

  inicial: {
    fontSize: 40,
    color: '#fff',
    fontWeight: 'bold'
  },

  nome: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24
  },

  botao: {
    backgroundColor: '#192c4f',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8
  },

  textoBotao: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600'
  }
});