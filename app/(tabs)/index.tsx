import { Text, View, FlatList,  StyleSheet} from "react-native";
import {useQuery} from "@tanstack/react-query";

const fetchPosts = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");

  return response.json ();

};


export default function HomeScreen() {
  const { data, isLoading, error } = useQuery ({
    queryKey: ["posts"],
    queryFn: fetchPosts,

  });

  if (isLoading) {

    return (
      <Text>Loading...</Text>
    )
  }

  if (error) {

return <Text>Error Loading Posts</Text>

  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Posts</Text>

      <FlatList 
      data={data}
      keyExtractor={(item) => 
        item.id.toString()

      } 
      renderItem={({ item }) => (
        
        <View style={styles.card}> 
        <Text style={styles.title}>{item.title}</Text>
        <Text>{item.body}</Text>

        </View>
     
      )}
      />
    
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 20,
    marginBottom: 100,
    backgroundColor: "#f2f2f2",
    width: 1000,
  },

  heading: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",

  },

  card: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,

  },

  title: {
 fontSize: 16,
 fontWeight: "bold",
 marginBottom: 8,

  }

});