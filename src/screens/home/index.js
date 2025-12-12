import { StyleSheet, Text, View, Image, TouchableOpacity, FlatList } from "react-native";

// importando imagens
import PrimeVideoLogo from "../../assets/prime_video.png";
import AmazonLogo from "../../assets/amazon_logo.png";
import MovieTheWhell from "../../assets/movies/the_wheel_of_time.png";

//importando um arquivo
import { MOVIESWATCHING } from "../../utils/moviesWatching";
import { MoviesCard } from "../../components/MoviesCard/index";
import { MOVIESCRIME } from "../../utils/moviesCrimes";

export const Home = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image style={styles.PrimeVideoLogoImg} source={PrimeVideoLogo} />
        <Image style={styles.AmazonLogoImg} source={AmazonLogo} />
      </View>

      <View style={styles.category}>
        <TouchableOpacity>
          <Text style={styles.categoryText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.categoryText}>TV Shows</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.categoryText}>Kids</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.categoryText}>Movies</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.TheWhellButton}>
        <Image style={styles.MovieTheWell} source={MovieTheWhell} />
      </TouchableOpacity>
      <Text style={styles.separaText}>
        Continue Watching 
      </Text>
      <FlatList
        data={MOVIESWATCHING}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MoviesCard movieURL={item.moviesURL} />}
        horizontal
        contentContainerStyle={styles.contentList}
        showsHorizontalScrollIndicator={false}
      />
         <Text style={styles.separaText}>
        Crime Movies
      </Text>
      <FlatList
        data={MOVIESCRIME}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MoviesCard movieURL={item.moviesURL} />}
        horizontal
        contentContainerStyle={styles.contentList}
        showsHorizontalScrollIndicator={false}
      />
    </View>
    
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#232F3E",
    alignItems: "flex-start",
  },
  header: {
    width: "100%",
    padding: 80,
    alignItems: "center",
    justifyContent: "center",
  },
  PrimeVideoLogoImg: {},
  AmazonLogoImg: {
    marginTop: -32,
    marginLeft: 30,
  },
  category: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginTop: -20,
    marginBottom: 15,
  },
  categoryText: {
    fontSize: 14,
    color: "white",
    fontWeight: "700",
    marginBottom: -10,
  },
  TheWhellButton: {
    width: "100%",
    alignItems: "center",
    marginTop: 10,
  },
  MovieTheWell: {
    width: "100%",
    height: 200,    
    resizeMode: "cover",
  },
  contentList: {
    paddingLeft: 18,
    paddingRight: 30,
  },
  separaText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
    padding: 15
  },
});
