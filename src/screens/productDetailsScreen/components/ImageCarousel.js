import React from 'react';
import { View, FlatList, Image, Dimensions } from 'react-native';
import styles from '../style';

const { width } = Dimensions.get('window');

const ImageCarousel = ({ images }) => {
    return (
        <View style={styles.carouselContainer}>
            <FlatList
                data={images}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                    <Image source={{ uri: item }} style={styles.carouselImage} />
                )}
            />
        </View>
    );
};

export default ImageCarousel;
