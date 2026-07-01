import { View, Button } from 'react-native';
import React from 'react';
import { useRouter } from 'expo-router';

const Explore = () => {
  const router = useRouter();

  return (
    <View>
      <Button
        title="File-based routing"
        onPress={() => router.push('/file-based-routing')}
      />
    </View>
  );
};

export default Explore;