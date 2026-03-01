import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import CommentsIcon from '../../assets/comments-icon.svg';
import HeartIcon from '../../assets/heart-icon.svg';
import ShareIcon from '../../assets/messenger-icon.svg';
import ProfilePlaceholder from '../../assets/profile-placeholder-icon.svg';
import { typography } from '../styles/typography';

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
          <Text style={{ fontWeight: '600' }}>{username}</Text> at{' '}
          <Text style={{ fontWeight: '600' }}>{org}</Text>
        </Text>

        <Text style={[typography.p2, { color: 'gray' }]}>{location}</Text>
      </View>
    </View>
  );
}

//engagement func
function EngagementRow({
  likes,
  commentsText,
  date,
}: {
  likes: number;
  commentsText: string;
  date: string;
}) {
  return (
    <View>
      <View style={{ flexDirection: 'row', marginTop: 8 }}>
        <Text style={{ fontSize: 12, color: 'black', marginRight: 16 }}>
          {likes} likes
        </Text>
        <Text style={{ fontSize: 12, color: 'black' }}>{commentsText}</Text>
      </View>

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 10,
        }}
      >
        <View style={{ flexDirection: 'row' }}>
          <HeartIcon width={24} height={24} />
          <View style={{ width: 16 }} />
          <CommentsIcon width={24} height={24} />
        </View>

        <ShareIcon width={24} height={24} />
      </View>

      <Text style={{ marginTop: 8, fontSize: 12, color: 'gray' }}>{date}</Text>
    </View>
  );
}

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <ScrollView style={styles.scrollContent}>
          <ProfileRow
            username="etam3"
            org="Mission Bit"
            location="San Francisco, CA"
          />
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
          <EngagementRow
            likes={3}
            commentsText="View 2 comments"
            date="February 1"
          />

          <View style={styles.divider} />
          <ProfileRow
            username="carolyn123"
            org="Boys and Girls Club"
            location="Oakland, CA"
          />
          <Text>I recently volunteered at my local Boys and Girls club!</Text>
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

  divider: {
    height: 1,
    backgroundColor: '#e6e6e6',
    marginVertical: 16,
    marginHorizontal: -16, //removes the scroll view margin
  },
});
