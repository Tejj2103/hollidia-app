import { Container } from '~/components/Container';
import { FlatList } from 'react-native';
import { PROPERTIES } from '~/core/constants/data';
import Card from '~/components/home/card';
import Discovery from '~/components/home/discovery';
import MainHeader from '~/components/home/main-header';
import { useQuery } from '@tanstack/react-query';
import { client } from '~/core/api/client';
import LoadingIndicator from '~/components/loading-indicator';

export default function Home() {
  const { data, isLoading } = useQuery({
    queryKey: ['properties'],
    queryFn: async () => {
      const response = await client.get('/properties');
      return response.data.properties;
    },
  });
  if (isLoading) {
    return <LoadingIndicator />
  }
  return (
    <Container>
      <MainHeader />
      <FlatList
        data={data}
        ListHeaderComponent={<Discovery properties={PROPERTIES} />}
        renderItem={({ item }) => <Card property={item} />}
        keyExtractor={(item) => item.id}
      />
    </Container>
  );
}

