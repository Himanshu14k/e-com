import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../../../constants/colors';
import { adjustedFontSize, widthToDp, heightToDp } from '../../../helper/responsiveDesign';
import { Trash2 } from 'lucide-react-native';

const CartItem = ({ item, onUpdateQty, onRemove, onMoveToFav }) => {
    const discountedPrice = (item.price * (1 - item.discountPercentage / 100)).toFixed(2);

    return (
        <View style={styles.container}>
            <Image source={{ uri: item.thumbnail }} style={styles.image} />

            <View style={styles.content}>
                <View style={styles.header}>
                    <Text numberOfLines={1} style={styles.title}>{item.title}</Text>
                    <TouchableOpacity onPress={() => onRemove(item.id)}>
                        <Trash2 size={20} color="#EF4444" />
                    </TouchableOpacity>
                </View>

                <Text style={styles.brand}>{item.brand}</Text>

                <View style={styles.footer}>
                    <View style={styles.priceContainer}>
                        <Text style={styles.price}>${discountedPrice}</Text>
                        <Text style={styles.qtyLabel}>x {item.quantity}</Text>
                    </View>

                    <View style={styles.qtyContainer}>
                        <TouchableOpacity
                            style={styles.qtyBtn}
                            onPress={() => onUpdateQty(item.id, -1)}
                        >
                            <Text style={styles.qtyBtnText}>-</Text>
                        </TouchableOpacity>

                        <Text style={styles.qtyText}>{item.quantity}</Text>

                        <TouchableOpacity
                            style={styles.qtyBtn}
                            onPress={() => onUpdateQty(item.id, 1)}
                        >
                            <Text style={styles.qtyBtnText}>+</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <TouchableOpacity style={styles.moveBtn} onPress={() => onMoveToFav(item.id)}>
                    <Text style={styles.moveBtnText}>Move to Favourites</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: colors.white,
        borderRadius: 20,
        padding: 12,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    image: {
        width: widthToDp(24),
        height: widthToDp(24),
        borderRadius: 12,
        backgroundColor: colors.background,
    },
    content: {
        flex: 1,
        marginLeft: 12,
        justifyContent: 'space-between',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    title: {
        fontSize: adjustedFontSize(15),
        fontWeight: '700',
        color: colors.textPrimary,
        flex: 1,
        marginRight: 8,
    },
    removeIcon: {
        fontSize: 18,
        color: colors.textSecondary,
        padding: 4,
    },
    brand: {
        fontSize: adjustedFontSize(12),
        color: colors.textSecondary,
        marginTop: 2,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 8,
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    price: {
        fontSize: adjustedFontSize(16),
        fontWeight: 'bold',
        color: colors.primary,
    },
    qtyLabel: {
        fontSize: adjustedFontSize(12),
        color: colors.textSecondary,
        marginLeft: 6,
    },
    qtyContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.background,
        borderRadius: 10,
        padding: 4,
    },
    qtyBtn: {
        width: 28,
        height: 28,
        backgroundColor: colors.white,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border,
    },
    qtyBtnText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.textPrimary,
    },
    qtyText: {
        marginHorizontal: 12,
        fontSize: adjustedFontSize(14),
        fontWeight: '700',
        color: colors.textPrimary,
    },
    moveBtn: {
        marginTop: 8,
        alignSelf: 'flex-start',
    },
    moveBtnText: {
        fontSize: adjustedFontSize(12),
        color: colors.primary,
        fontWeight: '600',
    },
});

export default CartItem;
