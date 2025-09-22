import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View, FlatList, ImageBackground, Image, TouchableOpacity, Alert, Linking } from 'react-native';

export default function App() {
  const lista = [
    {
      id: 1,
      nome: "Vira Lata", 
      pelagem: "Caramelo",
      peso: "de 5kg até 30kg",
      imagem: require('./assets/vira_lata.jpg'),
      descricao: "Os vira-latas são cães sem raça definida. São conhecidos por sua inteligência, lealdade e resistência.",
      link: "https://www.petz.com.br/blog/bem-estar/vira-lata/"
    },
    {
      id: 2,
      nome: "Shih-tzu",
      pelagem: "Variada",
      peso: "de 5kg até 10kg",
      imagem: require('./assets/shi_tzu.jpg'),
      descricao: "O Shih-tzu é uma raça dócil, afetuosa e muito apegada aos donos. Ideal para apartamentos.",
      link: "https://www.purina.com.br/caes/racas-de-caes/shih-tzu"
    },
    {
      id: 3,
      nome: "Beagle",
      pelagem: "Tricolor",
      peso: "de 10kg até 12kg",
      imagem: require('./assets/beagle.jpg'),
      descricao: "O Beagle é enérgico, curioso e tem um faro aguçado. Precisa de bastante exercício.",
      link: "https://www.akc.org/dog-breeds/beagle/"
    },
    {
      id: 4,
      nome: "Labrador",
      pelagem: "Caramelo, Marrom, Preto e Cinza",
      peso: "de 15kg até 30kg",
      imagem: require('./assets/labrador.jpg'),
      descricao: "O Labrador é um cão amigável, muito sociável e excelente com crianças.",
      link: "https://www.purina.com.br/caes/racas-de-caes/labrador-retriever"
    },
    {
      id: 5,
      nome: "Poodle",
      pelagem: "Crespa, branca ou bege",
      peso: "de 4kg até 10kg",
      imagem: require('./assets/poodle.jpg'),
      descricao: "O Poodle é muito inteligente, obediente e ideal para companhia. Existe em tamanhos variados.",
      link: "https://www.akc.org/dog-breeds/poodle/"
    },
    {
      id: 6,
      nome: "Bulldog Francês",
      pelagem: "Curta, branca, preta ou rajada",
      peso: "de 8kg até 14kg",
      imagem: require('./assets/bulldog.jpg'),
      descricao: "Pequeno, musculoso e muito companheiro, o Bulldog Francês é ideal para ambientes internos.",
      link: "https://www.purina.com.br/caes/racas-de-caes/bulldog-frances"
    },
    {
      id: 7,
      nome: "Golden Retriever",
      pelagem: "Dourada, longa e lisa",
      peso: "de 25kg até 34kg",
      imagem: require('./assets/golden.jpg'),
      descricao: "Extremamente dócil e inteligente, o Golden Retriever é um excelente cão de família.",
      link: "https://www.purina.com.br/caes/racas-de-caes/golden-retriever"
    },
    {
      id: 8,
      nome: "Husky Siberiano",
      pelagem: "Espessa, cinza ou preta com branco",
      peso: "de 16kg até 27kg",
      imagem: require('./assets/husky.jpg'),
      descricao: "O Husky Siberiano é enérgico, independente e gosta de climas frios. Precisa de espaço.",
      link: "https://www.akc.org/dog-breeds/siberian-husky/"
    },
    {
      id: 9,
      nome: "Chihuahua",
      pelagem: "Curta ou longa, diversas cores",
      peso: "de 1kg até 3kg",
      imagem: require('./assets/chihuahua.jpg'),
      descricao: "Apesar do tamanho pequeno, o Chihuahua é alerta, corajoso e muito leal ao dono.",
      link: "https://www.purina.com.br/caes/racas-de-caes/chihuahua"
    },
    {
      id: 10,
      nome: "Pastor Alemão",
      pelagem: "Média, preta com marrom",
      peso: "de 22kg até 40kg",
      imagem: require('./assets/pastor_alemao.jpg'),
      descricao: "O Pastor Alemão é versátil, obediente e amplamente usado em trabalhos policiais e de resgate.",
      link: "https://www.akc.org/dog-breeds/german-shepherd-dog/"
    }
  ];

  const mostrarDescricao = (item) => {
    Alert.alert(
      item.nome,
      item.descricao,
      [
        {
          text: "Saiba mais",
          onPress: () => Linking.openURL(item.link)
        },
        {
          text: "Fechar",
          style: "cancel"
        }
      ],
      { cancelable: true }
    );
  };

  return (
    <ImageBackground
      source={require('./assets/fundo2.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <Text style={styles.title}>LISTA DE CACHORROS</Text>

        <FlatList 
          data={lista}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => mostrarDescricao(item)}>
              <View style={styles.viewItem}>
                <Text style={styles.texto}> Código: {item.id} </Text>
                <Text style={styles.texto}> Raça: {item.nome} </Text>
                <Text style={styles.texto}> Pelagem: {item.pelagem} </Text>
                <Text style={styles.texto}> Peso: {item.peso} </Text>
                <Image source={item.imagem} style={styles.imagem} />
              </View>
            </TouchableOpacity>
          )}
        />

        <StatusBar style="auto" />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', 
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 20,
  },
  viewItem: {
    backgroundColor: 'rgba(105, 105, 105, 0.3)',  
    borderWidth: 2,
    borderColor: 'yellow', 
    padding: 10,
    marginBottom: 15,
    width: 300,
    borderRadius: 5,
    alignItems: 'center',
  },
  texto: {
    color: 'white',
    marginBottom: 4,
  },
  imagem: {
    width: 200,
    height: 150,
    marginTop: 10,
    borderRadius: 8,
  },
});
