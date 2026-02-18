import React from 'react';
import { View, Text, TouchableOpacity, FlatList, SafeAreaView, StatusBar } from 'react-native';
import styles from './style';
import { useCart } from './hooks/useCart';
import CartItem from './components/CartItem';
import { colors } from '../../constants/colors';
import { ChevronLeft, ShoppingBag } from 'lucide-react-native';

const CartScreen = () => {
    const {
        cartList,
        favouritesList,
        updateQuantity,
        removeFromCart,
        moveToFavourites,
        priceSummary,
        goBack,
    } = useCart();

    const renderPriceSummary = () => (
        <View style={styles.summaryContainer}>
            <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Subtotal</Text>
                <Text style={styles.summaryValue}>${priceSummary.subtotal}</Text>
            </View>
            <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Discount</Text>
                <Text style={[styles.summaryValue, { color: colors.success }]}>-${priceSummary.discount}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.summaryRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>${priceSummary.total}</Text>
            </View>

            <TouchableOpacity style={styles.checkoutButton} activeOpacity={0.8}>
                <Text style={styles.checkoutText}>Proceed to Checkout</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />

            <View style={styles.header}>
                <TouchableOpacity onPress={goBack} style={styles.backButton}>
                    <ChevronLeft size={24} color={colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Shopping Cart</Text>
                <View style={{ width: 24 }} />
            </View>

            <View style={{ paddingHorizontal: 20, paddingVertical: 10, flexDirection: 'row', gap: 15 }}>
                <View style={{ backgroundColor: colors.white, padding: 8, borderRadius: 10, borderWidth: 1, borderColor: colors.border }}>
                    <Text style={{ fontSize: 12, color: colors.textSecondary }}>Items: <Text style={{ fontWeight: 'bold', color: colors.primary }}>{cartList.length}</Text></Text>
                </View>
                <View style={{ backgroundColor: colors.white, padding: 8, borderRadius: 10, borderWidth: 1, borderColor: colors.border }}>
                    <Text style={{ fontSize: 12, color: colors.textSecondary }}>Favourites: <Text style={{ fontWeight: 'bold', color: '#EF4444' }}>{favouritesList.length}</Text></Text>
                </View>
            </View>

            {cartList.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <ShoppingBag size={64} color={colors.textSecondary} style={{ marginBottom: 10 }} />
                    <Text style={styles.emptyText}>Your cart is empty</Text>
                    <TouchableOpacity onPress={goBack} style={{ marginTop: 20 }}>
                        <Text style={{ color: colors.primary, fontWeight: 'bold' }}>Continue Shopping</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <FlatList
                    data={cartList}
                    keyExtractor={item => item.id.toString()}
                    contentContainerStyle={styles.listContent}
                    renderItem={({ item }) => (
                        <CartItem
                            item={item}
                            onUpdateQty={updateQuantity}
                            onRemove={removeFromCart}
                            onMoveToFav={moveToFavourites}
                        />
                    )}
                    showsVerticalScrollIndicator={false}
                />
            )}

            {cartList.length > 0 && renderPriceSummary()}
        </SafeAreaView>
    );
};

export default CartScreen;
