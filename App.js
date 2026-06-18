import { useEffect, useState } from "react"

import { View, Text, FlatList, Image, StyleSheet } from "react-native"

import axios from "axios"

export default function App() {
  const [characters, setCharacters] = useState([])
  const [animeTitle, setAnimeTitle] = useState("")

  async function fetchAnimeAndCharacters() {
    try {
      const animeResponse = await axios.get( "https://api.jikan.moe/v4/anime?q=Go%20For%20It,%20Nakamura-kun!!" )

      const anime = animeResponse.data.data.find((item) =>
        item.title.toLowerCase().includes("nakamura")
      )

      setAnimeTitle(anime.title)

      const charactersResponse = await axios.get(
        `https://api.jikan.moe/v4/anime/${anime.mal_id}/characters`
      )

      setCharacters(charactersResponse.data.data)

    } catch (error) {
      console.log("Erro:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAnimeAndCharacters()
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{animeTitle}</Text>

      <FlatList
        data={characters}
        keyExtractor={(item) => String(item.character.mal_id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{
                uri: item.character.images.jpg.image_url,
              }}
              style={styles.image}
            />

            <Text style={styles.name}>
              {item.character.name}
            </Text>

            <Text style={styles.role}>
              Papel: {item.role}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 50,
    paddingHorizontal: 15,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#88c3edff",
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 10,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
  },

  role: {
    fontSize: 14,
    marginTop: 5,
  },
});