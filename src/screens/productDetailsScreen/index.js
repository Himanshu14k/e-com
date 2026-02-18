import React from 'react';
import {
    View,
    Text,
    SafeAreaView,
    ScrollView,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import styles from './style';
import { useProductDetails } from './hooks/useProductDetails';
import ImageCarousel from './components/ImageCarousel';
import ReviewItem from './components/ReviewItem';
import { colors } from '../../constants/colors';
import { ChevronLeft, ShoppingCart, Heart } from 'lucide-react-native';

const ProductDetailsScreen = () => {
    const {
        product,
        isDescriptionExpanded,
        cartCount,
        itemInCart,
        isFavourite,
        favCount,
        toggleDescription,
        addToCart,
        updateQuantity,
        toggleFavourite,
        goBack,
        goToCart,
        goToFavourites,
    } = useProductDetails();

    if (!product) return null;

    const discountedPrice = (product.price * (1 - product.discountPercentage / 100)).toFixed(2);

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />

            <View style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 }}>
                <TouchableOpacity style={styles.header} onPress={goBack}>
                    <ChevronLeft size={24} color={colors.textPrimary} />
                </TouchableOpacity>

                <View style={styles.headerActions}>
                    <TouchableOpacity style={styles.headerBtn} onPress={goToFavourites} activeOpacity={0.8}>
                        <Heart size={20} color="#EF4444" fill="#EF4444" />
                        {favCount > 0 && (
                            <View style={[styles.badge, styles.badgeRed]}>
                                <Text style={styles.badgeText}>{favCount}</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.headerBtn} onPress={goToCart}>
                        <ShoppingCart size={24} color={colors.textPrimary} />
                        {cartCount > 0 && (
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>{cartCount}</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                <ImageCarousel images={product.images} />

                <View style={styles.content}>
                    <View style={styles.infoContainer}>
                        {product.brand && <Text style={styles.brand}>{product.brand}</Text>}
                        <Text style={styles.title}>{product.title}</Text>

                        <View style={styles.priceContainer}>
                            <Text style={styles.price}>${discountedPrice}</Text>
                            {product.discountPercentage > 0 && (
                                <Text style={styles.oldPrice}>${product.price}</Text>
                            )}
                        </View>

                        <View style={styles.ratingContainer}>
                            <Text style={{ color: '#FBBF24', fontSize: 18 }}>★</Text>
                            <Text style={styles.ratingText}>{product.rating} ({product.reviews?.length} Reviews)</Text>
                        </View>

                        <Text style={styles.sectionTitle}>Description</Text>
                        <Text
                            style={styles.description}
                            numberOfLines={isDescriptionExpanded ? undefined : 3}
                        >
                            {product.description}
                        </Text>
                        <TouchableOpacity onPress={toggleDescription}>
                            <Text style={styles.readMore}>
                                {isDescriptionExpanded ? 'Read Less' : 'Read More'}
                            </Text>
                        </TouchableOpacity>

                        <Text style={styles.sectionTitle}>Product Details</Text>
                        <View style={styles.detailsGrid}>
                            <View style={styles.detailBox}>
                                <Text style={styles.detailLabel}>Warranty</Text>
                                <Text style={styles.detailValue}>{product.warrantyInformation || 'N/A'}</Text>
                            </View>
                            <View style={styles.detailBox}>
                                <Text style={styles.detailLabel}>Return Policy</Text>
                                <Text style={styles.detailValue}>{product.returnPolicy || 'N/A'}</Text>
                            </View>
                            <View style={styles.detailBox}>
                                <Text style={styles.detailLabel}>Stock Info</Text>
                                <Text style={[styles.detailValue, { color: product.stock < 10 ? colors.error : colors.success }]}>
                                    {product.availabilityStatus} ({product.stock})
                                </Text>
                            </View>
                            <View style={styles.detailBox}>
                                <Text style={styles.detailLabel}>Min. Order</Text>
                                <Text style={styles.detailValue}>{product.minimumOrderQuantity || 1} Units</Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.priceSplitContainer}>
                        <Text style={styles.sectionTitle}>Price Details</Text>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Price</Text>
                            <Text style={styles.summaryValue}>${product.price}</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Discount ({product.discountPercentage}%)</Text>
                            <Text style={[styles.summaryValue, { color: colors.success }]}>
                                -${(product.price * product.discountPercentage / 100).toFixed(2)}
                            </Text>
                        </View>
                        <View style={styles.summaryDivider} />
                        <View style={styles.summaryRow}>
                            <Text style={styles.totalLabel}>Total Price</Text>
                            <Text style={styles.totalValue}>${discountedPrice}</Text>
                        </View>
                        <View style={styles.savingsContainer}>
                            <Text style={styles.savingsText}>
                                You will save ${(product.price * product.discountPercentage / 100).toFixed(2)} on this item
                            </Text>
                        </View>
                    </View>

                    <View style={styles.reviewsContainer}>
                        <Text style={styles.sectionTitle}>Customer Reviews</Text>
                        {product.reviews?.map((review, index) => (
                            <ReviewItem key={index} review={review} />
                        ))}
                    </View>
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity style={styles.favButton} onPress={toggleFavourite}>
                    <Heart
                        size={28}
                        color={isFavourite ? '#EF4444' : '#D1D5DB'}
                        fill={isFavourite ? '#EF4444' : 'none'}
                    />
                </TouchableOpacity>

                {itemInCart ? (
                    <View style={styles.qtyContainer}>
                        <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQuantity(-1)}>
                            <Text style={styles.qtyBtnText}>-</Text>
                        </TouchableOpacity>
                        <Text style={styles.qtyText}>{itemInCart.quantity}</Text>
                        <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQuantity(1)}>
                            <Text style={styles.qtyBtnText}>+</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <TouchableOpacity style={styles.cartButton} onPress={addToCart}>
                        <Text style={styles.cartButtonText}>Add to Cart</Text>
                    </TouchableOpacity>
                )}
            </View>
        </SafeAreaView>
    );
};

export default ProductDetailsScreen;
