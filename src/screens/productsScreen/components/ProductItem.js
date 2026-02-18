import React from 'react';
import { View, Image, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from '../style';

import { Star } from 'lucide-react-native';

const StarRating = ({ rating }) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
        stars.push(
            <Star
                key={i}
                size={12}
                color={i <= Math.round(rating) ? '#FBBF24' : '#E2E8F0'}
                fill={i <= Math.round(rating) ? '#FBBF24' : 'none'}
            />
        );
    }
    return <View style={{ flexDirection: 'row', gap: 2 }}>{stars}</View>;
};

export const ProductItem = ({ item }) => {
    const navigation = useNavigation();
    const discountedPrice = (item.price * (1 - item.discountPercentage / 100)).toFixed(2);

    return (
        <TouchableOpacity
            style={styles.container6}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('ProductDetails', { product: item })}
        >
            <View style={styles.container7}>
                <Image source={{ uri: item.thumbnail }} style={styles.img1} />
            </View>
            <View style={styles.container8}>
                <View>
                    <Text numberOfLines={1} style={styles.title4}>{item.title}</Text>
                    <Text numberOfLines={2} style={styles.title5}>{item.description}</Text>
                    <View style={{ marginTop: 4 }}>
                        <StarRating rating={item.rating} />
                    </View>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
                    <Text style={[styles.title4, { color: '#059669', marginBottom: 0 }]}>${discountedPrice}</Text>
                    {item.discountPercentage > 0 && (
                        <Text style={[styles.title5, { textDecorationLine: 'line-through', marginLeft: 8, marginBottom: 0 }]}>
                            ${item.price}
                        </Text>
                    )}
                </View>
            </View>
        </TouchableOpacity>
    );
};
