import React from 'react';
import {
    View,
    Text,
    SafeAreaView,
    FlatList,
    TextInput,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import styles from './style';
import { useFavourites } from './hooks/useFavourites';
import FavouriteItem from './components/FavouriteItem';
import { colors } from '../../constants/colors';
import { ChevronLeft, Search, X, Play, Square, Heart } from 'lucide-react-native';

const FavouritesScreen = () => {
    const {
        favouritesList,
        search,
        setSearch,
        sortBy,
        handleSortChange,
        sortOptions,
        isAutoScrolling,
        toggleAutoScroll,
        flatListRef,
        removeFromFavourites,
        addToCart,
        goBack,
        goToProductDetails,
    } = useFavourites();

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />

            <View style={styles.header}>
                <TouchableOpacity onPress={goBack} style={styles.backButton}>
                    <ChevronLeft size={24} color={colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Favourites</Text>
                <View style={{ width: 24 }} />
            </View>

            <View style={styles.filterContainer}>
                <View style={styles.searchBar}>
                    <Search size={20} color={colors.textSecondary} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search favourites..."
                        value={search}
                        onChangeText={setSearch}
                        placeholderTextColor={colors.textSecondary}
                    />
                    {search.length > 0 && (
                        <TouchableOpacity onPress={() => setSearch('')}>
                            <X size={20} color={colors.textSecondary} />
                        </TouchableOpacity>
                    )}
                </View>

                <View style={styles.row}>
                    <Dropdown
                        style={styles.dropdown}
                        placeholderStyle={{ fontSize: 14, color: colors.textSecondary }}
                        selectedTextStyle={{ fontSize: 14, color: colors.textPrimary }}
                        data={sortOptions}
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder="Sort by"
                        value={sortBy}
                        onChange={handleSortChange}
                    />

                    <TouchableOpacity
                        style={[styles.autoScrollBtn, isAutoScrolling && styles.autoScrollActive]}
                        onPress={toggleAutoScroll}
                        activeOpacity={0.8}
                    >
                        {isAutoScrolling ? (
                            <Square size={16} color={colors.white} fill={colors.white} />
                        ) : (
                            <Play size={16} color={colors.primary} fill={colors.primary} />
                        )}
                        <Text style={[styles.autoScrollText, isAutoScrolling && styles.autoScrollTextActive]}>
                            Auto Scroll
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>

            {favouritesList.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Heart size={64} color={colors.textSecondary} style={{ marginBottom: 10 }} />
                    <Text style={styles.emptyText}>No favourites found</Text>
                    <TouchableOpacity onPress={goBack} style={{ marginTop: 20 }}>
                        <Text style={{ color: colors.primary, fontWeight: 'bold' }}>Browse products</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <FlatList
                    ref={flatListRef}
                    data={favouritesList}
                    keyExtractor={item => item.id.toString()}
                    renderItem={({ item }) => (
                        <FavouriteItem
                            item={item}
                            onRemove={removeFromFavourites}
                            onAddToCart={addToCart}
                            onPress={() => goToProductDetails(item)}
                        />
                    )}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                />
            )}
        </SafeAreaView>
    );
};

export default FavouritesScreen;
