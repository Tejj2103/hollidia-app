import { View, TextInput, FlatList } from 'react-native'
import { Container } from '~/components/Container'
import { useDebounce } from '@uidotdev/usehooks';
import Header from '~/components/header'
import Ionicons from '@expo/vector-icons/Ionicons'
import { useState } from 'react'
import Card from '~/components/search/card'
import { useQuery } from '@tanstack/react-query';
import { client } from '~/core/api/client';
import LoadingIndicator from '~/components/loading-indicator';

const Search = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const debouncedSearchQuery = useDebounce(searchQuery, 300);
    const { data: properties, isLoading } = useQuery({
        queryKey: ['properties-search', debouncedSearchQuery],
        queryFn: async () => {
            if (debouncedSearchQuery) {
                const { data } = await client.get(`/properties/search?city=${debouncedSearchQuery}`);
                return data.properties;
            } else {
                return [];
            }
        },
        staleTime: 1000 * 60,
    });

    console.log(properties);
    return (
        <Container>
            <Header title='Search' />
            <View className="mx-4 flex flex-row items-center justify-center rounded-xl bg-gray-100 px-4 py-2">
                <View className="flex flex-row items-center justify-center py-3">
                    <Ionicons name="search" size={20} color="gray" />
                    <TextInput
                        className="ml-2 flex-1"
                        placeholder="Search by city..."
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        returnKeyType="search"
                    />
                </View>
            </View>
            <FlatList
                data={properties}
                renderItem={({ item }) => <Card property={item} />}
                showsVerticalScrollIndicator={false}
                ListFooterComponent={isLoading ? <LoadingIndicator /> : null}
            />
        </Container>
    )
}

export default Search
