import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  getAllPosts,
  getLocationById,
  PostData,
} from '../../api/supabase/queries/query';
import Post from '../components/Post';

type DisplayPost = {
  id: number;
  username: string;
  npo: string;
  city: string;
  state: string;
  text: string;
  image: string | null;
  likeCount: number;
};

export default function App() {
  const [posts, setPosts] = useState<DisplayPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPosts() {
      try {
        const postData: PostData[] = await getAllPosts();

        const formattedPosts: DisplayPost[] = await Promise.all(
          postData.map(async post => {
            const location = await getLocationById(post.location_id);

            return {
              id: post.id,
              username: post.user_name,
              npo: post.npo_name,
              city: location.city_name,
              state: location.state_abbr,
              text: post.post_text,
              image: post.image_link,
              likeCount: post.num_likes,
            };
          }),
        );

        setPosts(formattedPosts);
      } catch (error) {
        console.log(error);
      }

      setLoading(false);
    }

    loadPosts();
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {posts.map((post, index) => (
            <View key={post.id}>
              <Post
                username={post.username}
                npo={post.npo}
                city={post.city}
                state={post.state}
                text={post.text}
                image={post.image}
                likeCount={post.likeCount}
              />
              {index < posts.length - 1 ? (
                <View style={styles.divider} />
              ) : null}
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 0,
    padding: 0,
  },
  content: {
    width: '100%',
    height: '100%',
    backgroundColor: '#ffffff',
    position: 'relative',
    borderWidth: 1,
    borderColor: 'black',
  },
  scrollContent: {
    paddingTop: 16,
    paddingBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#e6e6e6',
    marginVertical: 16,
  },
});
