import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../../../constants/colors';
import { adjustedFontSize, heightToDp, widthToDp } from '../../../helper/responsiveDesign';
import { Heart } from 'lucide-react-native';

const FavouriteItem = ({ item, onRemove, onAddToCart, onPress }) => {
    return (
        <TouchableOpacity style={styles.container} activeOpacity={0.9} onPress={onPress}>
            <Image source={{ uri: item.thumbnail }} style={styles.image} />

            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.brand}>{item.brand}</Text>
                    <TouchableOpacity onPress={() => onRemove(item)}>
                        <Heart size={20} color="#EF4444" fill="#EF4444" />
                    </TouchableOpacity>
                </View>

                <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.price}>${item.price}</Text>

                <TouchableOpacity style={styles.addToCartBtn} onPress={() => onAddToCart(item)}>
                    <Text style={styles.addToCartText}>Add to Cart</Text>
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: colors.white,
        borderRadius: 15,
        padding: 10,
        marginBottom: 15,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    image: {
        width: widthToDp(25),
        height: widthToDp(25),
        borderRadius: 10,
        backgroundColor: '#F9FAFB',
    },
    content: {
        flex: 1,
        marginLeft: 15,
        justifyContent: 'space-between',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    brand: {
        fontSize: adjustedFontSize(12),
        color: colors.textSecondary,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    removeIcon: {
        fontSize: 18,
    },
    title: {
        fontSize: adjustedFontSize(16),
        fontWeight: '600',
        color: colors.textPrimary,
        marginVertical: 2,
    },
    price: {
        fontSize: adjustedFontSize(16),
        fontWeight: '700',
        color: colors.primary,
    },
    addToCartBtn: {
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 8,
        alignSelf: 'flex-start',
        marginTop: 5,
    },
    addToCartText: {
        color: colors.primary,
        fontSize: adjustedFontSize(12),
        fontWeight: '700',
    },
});

export default FavouriteItem;
