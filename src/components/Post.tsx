import { Image, StyleSheet, Text, View } from 'react-native';
import CommentsIcon from '../../assets/comments-icon.svg';
import HeartIcon from '../../assets/heart-icon.svg';
import ShareIcon from '../../assets/messenger-icon.svg';
import ProfilePlaceholder from '../../assets/profile-placeholder-icon.svg';
import { typography } from '../styles/typography';

type PostProps = {
  username: string;
  npo: string;
  city: string;
  state: string;
  text: string;
  image: string | null;
  likeCount: number;
};

export default function Post({
  username,
  npo,
  city,
  state,
  text,
  image,
  likeCount,
}: PostProps) {
  return (
    <View style={styles.postContent}>
      <View style={styles.profileRow}>
        <ProfilePlaceholder width={40} height={40} />

        <View style={styles.profileTextContainer}>
          <Text style={typography.p1}>
            <Text style={styles.boldText}>{username}</Text> at{' '}
            <Text style={styles.boldText}>{npo}</Text>
          </Text>

          <Text style={[typography.p2, styles.locationText]}>
            {city}, {state}
          </Text>
        </View>
      </View>

      {image ? (
        <Image source={{ uri: image }} style={styles.postImage} />
      ) : null}

      <Text>{text}</Text>

      <View>
        <View style={styles.likesRow}>
          <Text style={styles.smallText}>{likeCount} likes</Text>
          <Text style={styles.smallText}>View comments</Text>
        </View>

        <View style={styles.iconRow}>
          <View style={styles.leftIcons}>
            <HeartIcon width={24} height={24} />
            <View style={styles.iconSpacer} />
            <CommentsIcon width={24} height={24} />
          </View>

          <ShareIcon width={24} height={24} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  postContent: {
    paddingHorizontal: 16,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileTextContainer: {
    marginLeft: 12,
  },
  boldText: {
    fontWeight: '600',
  },
  locationText: {
    color: 'gray',
  },
  postImage: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderRadius: 12,
    marginVertical: 12,
    overflow: 'hidden',
  },
  likesRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  smallText: {
    fontSize: 12,
    color: 'black',
    marginRight: 16,
  },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  leftIcons: {
    flexDirection: 'row',
  },
  iconSpacer: {
    width: 16,
  },
});
