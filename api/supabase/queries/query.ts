import supabase from '../client';

export type PostData = {
  id: number;
  created_at: string;
  user_name: string;
  npo_name: string;
  post_text: string;
  location_id: number;
  image_link: string | null;
  num_likes: number;
};

export async function getAllPosts(): Promise<PostData[]> {
  const { data, error } = await supabase
    .from('Posts')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(`Error fetching posts: ${error.message}`);
  }

  return data || [];
}

export async function getLocationById(locationId: number) {
  const { data, error } = await supabase
    .from('Locations')
    .select('city_name, state_abbr')
    .eq('id', locationId)
    .single();

  if (error) {
    throw new Error(`Error fetching location: ${error.message}`);
  }

  return data;
}
