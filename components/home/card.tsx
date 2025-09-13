import { Pressable, View } from "react-native";
import { BlurView } from "expo-blur"
import Text from "../text";
import Image from "../image";
import Ionicons from "@expo/vector-icons/Ionicons";
import Carouselitem from "./carousel-item";
import { useToggleFavorite } from "~/core/hooks/use-toggle-favorite";
import { router } from "expo-router";

type CardProps = {
    property: Property;
};

const Card = ({ property }: CardProps) => {
    const toggleFavorite = useToggleFavorite();

    const onToggleHandler = () => {
        toggleFavorite.mutate({
            propertyId: property.id,
            currentFavoriteStatus: property.is_favorite,
        });
    };
    return <View className="bg-pink border-b border-gray-200 px-4 py-4">
        <View className="relative">
            <Pressable
                onPress={() => {
                    router.push({
                        pathname: '/properties/[id]',
                        params: {
                            id: property.id,
                        },
                    });
                }}>
                <Carouselitem property={property} />
            </Pressable>
            <View className="">
                <BlurView className="absolute bottom-8 left-8 flex flex-row items-center rounded-2xl p-2 overflow-hidden">
                    <Ionicons name="star" size={24} color={'#facc15'} />
                    <Text variant="body" className="mx-2 text-white">
                        6
                    </Text>
                </BlurView>
                <Pressable className="absolute bottom-8 right-8" onPress={onToggleHandler}>
                    <BlurView className="overflow-hidden rounded-2xl p-2">
                        <Ionicons name={property.is_favorite ? 'heart' : 'heart-outline'} size={24} color={'white'} />
                    </BlurView>
                </Pressable>
            </View>
            <View className="px-2">
                <View className="flex flex-row items-center justify-between py-2">
                    <View>
                        <Text variant="subtitle">
                            {property.name}
                        </Text>
                        <Text variant="caption"
                            className="text-gray-500">
                            {property.amenities}
                        </Text>
                    </View>
                    <View>
                        <Text variant="caption">
                            {property.country + " "} starts at ${property.price_per_night}
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    </View>
}

export default Card;
