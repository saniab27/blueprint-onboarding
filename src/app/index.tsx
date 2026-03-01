import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import CommentsIcon from '../../assets/comments-icon.svg';
import HeartIcon from '../../assets/heart-icon.svg';
import ShareIcon from '../../assets/messenger-icon.svg';
import ProfilePlaceholder from '../../assets/profile-placeholder-icon.svg';
import { typography } from '../styles/typography'
import { colors } from '../styles/colors'

//function for profile 
function ProfileRow({
  username,
  org,
  location,
}: {
  username: string;
  org: string;
  location: string;
}) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <ProfilePlaceholder width={40} height={40} />

      <View style={{ marginLeft: 12 }}>
        <Text style={typography.p1}>
          <Text style={{ fontWeight: '600' }}>{username}</Text>
          {' '}at{' '}
          <Text style={{ fontWeight: '600' }}>{org}</Text>
        </Text>

        <Text style={[typography.p2, { color: '#999' }]}>
          {location}
        </Text>
      </View>
    </View>
  );
}

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <ScrollView style={styles.scrollContent}>
          <ProfileRow username="etam3" org="Mission Bit" location="San Francisco, CA"/>
          <Image
            source={{
              uri: 'https://cdn.britannica.com/51/178051-050-3B786A55/San-Francisco.jpg',
            }}
            style={styles.postImage}
          />

          <Text>
            This past weekend, I taught at Mission Bit. I was working with a
            group of high school students who were building their first web
            pages. I really enjoyed being able to help guide 10 students on
            learning CS fundamentals through a project! They were all really
            eager to learn, and I'm glad I signed up. Highly recommend to any
            other software engineers interested in volunteering! Sign-up here:
            https://missionbit.org/get-involved/volunteer-with-us/
          </Text>

          <Text>3 Likes</Text>
          <Text>View 2 Comments</Text>
          <HeartIcon width={24} height={24} />
          <CommentsIcon width={24} height={24} />
          <ShareIcon width={24} height={24} />

          <Text>February 1</Text>

          <ProfileRow username="carolyn123" org="Boys and Girls Club" location="Oakland, CA"/>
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

  postImage: {
    width: '100%',
    aspectRatio: 4 / 3, //better than fixed height
    borderRadius: 12, //cuts off corners
    marginVertical: 12, //space above/below image
    overflow: 'hidden', //ensures image is clipped to rounded shape
  },

  scrollContent: {
    paddingHorizontal: 16, //adds padding left/right
    paddingTop: 16,
    paddingBottom: 16,
  },
});
